#!/usr/bin/env python3
"""UVEA lecture voice generator (Gemini).  Runs by itself in GitHub (see .github/workflows/lecture-audio.yml), or on your computer.

For every video lecture it:
  1. reads the narration cues of the lecture file (or, if a lecture has none, the cue captions + the words written on the board),
  2. writes the spoken Hinglish (Roman script) for each cue  ->  site/data/lectures/hinglish/<chapter>/lecture-N.json   (you can edit it; "locked": true keeps your edit),
  3. makes one voice clip per cue                              ->  site/assets/lectures/<chapter>/clips/<key>.mp3
  4. joins the clips into ONE small file per lecture           ->  site/assets/lectures/<chapter>/lecture-N.<id>.mp3
  5. writes `audio` and `cueDur` (length of every cue) into site/data/lectures/manifest.json.  The player uses these to redraw the board
     in step with the voice, so nothing has to be timed by hand.

Everything is cached by fingerprint: only cues that are new or whose wording changed are sent to Gemini.  A lecture with only some cues
done plays up to the last finished cue; the next run continues from there.  Stops cleanly at Gemini's daily limit (exit code 3).

  python3 tools/make_lecture_audio.py --dry-run             what would be done, no key, no network
  python3 tools/make_lecture_audio.py pur --lecture 1       one lecture
  python3 tools/make_lecture_audio.py all                   everything (default)
  python3 tools/make_lecture_audio.py all --offline         only (re)build files from what is already cached (no key needed)

The key(s) are read from GitHub secrets GEMINI_API_KEY / GEMINI_API_KEYS (several keys separated by commas or new lines) / GEMINI_API_KEY_2 ... and used in turn.  Never written anywhere.  Settings: site/data/lectures/audio-settings.json
"""
import argparse, glob, hashlib, html, json, os, re, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import make_audio as M  # reuse the tested Gemini helpers (retries, daily-limit handling, TTS call)

ROOT = os.path.dirname(HERE)
SITE = os.path.join(ROOT, "site")
MANIFEST = os.path.join(SITE, "data", "lectures", "manifest.json")
SETTINGS = os.path.join(SITE, "data", "lectures", "audio-settings.json")
HING = os.path.join(SITE, "data", "lectures", "hinglish")
ASSETS = os.path.join(SITE, "assets", "lectures")
RATE = M.PCM_RATE
GAP = 0.3  # seconds of silence after every cue
DEFAULT_SETTINGS = {"enabled": True, "voice": "Kore", "lang": "", "ttsModel": M.DEFAULT_TTS_MODEL, "textModel": M.DEFAULT_TEXT_MODEL,
                    "skipChapters": [], "delay": 3.0}

HINGLISH_RULES = """You write what a friendly, clear Indian chemistry teacher SAYS ALOUD in a video lecture for Class 11-12 / JEE-NEET students, in natural Hinglish (Hindi and English mixed the way teachers in India really speak) written in ROMAN script.
You get a JSON list of cues. For each cue return the spoken text for that cue.
Rules:
1. FAITHFUL. Keep every fact, number, name, reagent, formula, condition and exception of the cue. Add NO new facts, examples, tips or claims.
2. HINGLISH. Keep chemistry terms, names and formulas in English (for example "haloalkane", "sp3 carbon", "Markovnikov rule"). Use simple Hindi for the connecting words ("ab dekhte hain", "yaad rakhiye", "isliye"). Do not write Devanagari.
3. SPOKEN. Short sentences. No bullet points, no markdown, no emojis, no symbols like arrows or subscripts: write formulas the way they are spoken (keep spaced-out letters such as "H Cl" or "N a O H" exactly if the cue already has them).
4. MODE "translate": the cue text is already the full narration - translate it completely, keeping about the same length.
   MODE "expand": the cue only has a short caption and the words written on the board - speak it as a 3 to 5 sentence explanation using ONLY those facts, 35 to 70 words.
5. OUTPUT: JSON array of strings, exactly one string per input cue, in the same order."""


# ------------------------------------------------------------------ several free keys, used in turn
def read_keys():
    """Every GEMINI_API_KEY* variable (GEMINI_API_KEY, GEMINI_API_KEYS, GEMINI_API_KEY_2 ...). A variable may hold several keys separated by commas, spaces or new lines."""
    out = []
    for name in sorted(os.environ):
        if name.startswith("GEMINI_API_KEY"):
            for k in re.split(r"[\s,;]+", os.environ[name]):
                if k and k not in out:
                    out.append(k)
    return out


class KeyRing:
    """Spreads calls over all keys (each free key has its own per-minute and per-day limit). A key that hits its daily limit is dropped for the rest of the run."""
    def __init__(self, keys):
        self.alive, self.i, self.orig = list(keys), 0, M.api

    def call(self, path, body, key, method="POST", timeout=180):
        while self.alive:
            k = self.alive[self.i % len(self.alive)]
            try:
                r = self.orig(path, body, k, method=method, timeout=timeout)
                self.i += 1  # next call uses the next key
                return r
            except M.Quota as e:
                print(f"   (one key is used up for now: {str(e)[:60]}; {len(self.alive) - 1} left)")
                self.alive.remove(k)
        raise M.Quota("All the Gemini keys have reached their limit for now. Everything finished is saved; the next run continues.")


# ------------------------------------------------------------------ small helpers
def sha(*parts):
    return hashlib.sha256(json.dumps(parts, ensure_ascii=False).encode()).hexdigest()[:16]


def load_json(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def save_json(path, data, indent=2):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path + ".tmp", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=indent)
        f.write("\n")
    os.replace(path + ".tmp", path)


def rel(p):
    return os.path.relpath(p, SITE).replace(os.sep, "/")


# ------------------------------------------------------------------ reading a lecture file
def narration_cues(src):
    """Cue texts from the top comment. Handles '[Cue 1 | 0s - 40s | Title]' and 'Cue 1 (t = 0 to 40 s):' headings."""
    m = re.match(r"\s*/\*(.*?)\*/", src, flags=re.S)
    if not m:
        return []
    head = re.compile(r"^\s*(?:\[Cue\s+(\d+)[^\]\n]*\]|Cue\s+(\d+)\s*\([^)\n]*\)\s*:?)\s*(.*)$")
    stop = re.compile(r"^\s*(COVERAGE|SELF-CHECK|CHECK\s+\d+)\b", re.I)
    cues, cur = [], None
    for line in m.group(1).split("\n"):
        h = head.match(line)
        if h:
            cur = [h.group(3).strip()]
            cues.append(cur)
        elif stop.match(line):
            cur = None
        elif cur is not None and line.strip():
            cur.append(line.strip())
    return [re.sub(r"\s+", " ", " ".join(c)).strip() for c in cues]


def cam_cues(src):
    """[(t, caption)] for every camera cue."""
    body = src.split("build(", 1)[0]
    out = []
    for mm in re.finditer(r"\{\s*t:\s*([\d.]+)\s*,.*?caption:\s*(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*')", body, flags=re.S):
        try:
            cap = json.loads(mm.group(2)) if mm.group(2)[0] == '"' else mm.group(2)[1:-1]
        except ValueError:
            cap = mm.group(2)[1:-1]
        out.append((float(mm.group(1)), cap))
    return out


def board_text(src, t0, t1):
    """Words written on the board while a cue is shown."""
    items = []
    for mm in re.finditer(r"handText\(\s*[-\d.]+\s*,\s*[-\d.]+\s*,\s*(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*')\s*,\s*([\d.]+)", src):
        st = float(mm.group(2))
        if t0 <= st < t1:
            s = mm.group(1)[1:-1]
            s = re.sub(r"<[^>]+>", "", s.replace("\\n", " "))
            s = html.unescape(s).strip()
            if s:
                items.append(s)
    return "; ".join(items)[:900]


def lecture_sources(entry):
    """[{'mode','text','board'}] one per camera cue that has something to say."""
    path = os.path.normpath(os.path.join(SITE, "pages", entry["file"]))
    src = open(path, encoding="utf-8").read()
    cams = cam_cues(src)
    narr = narration_cues(src)
    out = []
    for i, (t, cap) in enumerate(cams):
        end = cams[i + 1][0] if i + 1 < len(cams) else 1e9
        if narr:
            if i >= len(narr):
                break  # narration ends before the cues do: voice only the narrated part
            out.append({"mode": "translate", "text": narr[i], "board": ""})
        else:
            out.append({"mode": "expand", "text": cap, "board": board_text(src, t, end)})
    return out


# ------------------------------------------------------------------ Gemini steps
def hinglish_for(cues, key, st):
    """cues: [{'mode','text','board'}] -> list of Hinglish strings (one Gemini call, retried)."""
    payload = [{"mode": c["mode"], "cue": c["text"], **({"board": c["board"]} if c["board"] else {})} for c in cues]
    feedback = ""
    for _ in range(3):
        body = {"systemInstruction": {"parts": [{"text": HINGLISH_RULES}]},
                "contents": [{"role": "user", "parts": [{"text": json.dumps(payload, ensure_ascii=False) + feedback}]}],
                "generationConfig": {"temperature": 0.3, "responseMimeType": "application/json",
                                     "responseSchema": {"type": "ARRAY", "items": {"type": "STRING"}}}}
        r = M.api(f"/v1beta/models/{st['textModel']}:generateContent", body, key)
        try:
            arr = json.loads(r["candidates"][0]["content"]["parts"][0]["text"])
            if isinstance(arr, list) and len(arr) == len(cues) and all(isinstance(x, str) and x.strip() for x in arr):
                bad = [i for i, x in enumerate(arr) if re.search(r"[\u0900-\u097F<>*#\[\]{}]", x)]
                if not bad:
                    return [re.sub(r"\s+", " ", x).strip() for x in arr]
                feedback = f"\n\nRejected: cues {bad} contain Devanagari or markup. Use Roman script and plain text only."
                continue
        except Exception:
            pass
        feedback = f"\n\nReturn a JSON array with exactly {len(cues)} non-empty strings."
    raise SystemExit("Gemini did not return usable Hinglish text for this lecture. Nothing was saved for it; the next run tries again.")


def make_clip(text, key, st, path):
    pcm, rate, _ = M.make_audio_bytes(text, st["voice"], key, st["ttsModel"], direction="plain", lang=st["lang"] or None)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".part"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", "pipe:0",
                    "-ar", str(RATE), "-c:a", "libmp3lame", "-b:a", "64k", "-f", "mp3", tmp], input=pcm, check=True)
    os.replace(tmp, path)


def decode_pcm(path):
    return subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "s16le", "-ar", str(RATE), "-ac", "1", "pipe:1"],
                          capture_output=True, check=True).stdout


def build_lecture_file(ch, n, clip_paths, out_dir):
    """Join clips (with a short pause after each) into one mp3. Returns (relative path, [cue durations])."""
    pcm, durs = b"", []
    silence = b"\x00\x00" * int(RATE * GAP)
    for p in clip_paths:
        part = decode_pcm(p) + silence
        durs.append(round(len(part) / 2 / RATE, 3))
        pcm += part
    fid = sha(durs, [os.path.basename(p) for p in clip_paths])[:8]
    out = os.path.join(out_dir, f"lecture-{n}.{fid}.mp3")
    if not os.path.exists(out):
        tmp = out + ".part"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-i", "pipe:0",
                        "-c:a", "libmp3lame", "-b:a", "48k", "-f", "mp3", tmp], input=pcm, check=True)
        os.replace(tmp, out)
    for old in glob.glob(os.path.join(out_dir, f"lecture-{n}.*.mp3")) + glob.glob(os.path.join(out_dir, f"lecture-{n}.wav")):
        if os.path.abspath(old) != os.path.abspath(out):
            os.remove(old)
    return rel(out), durs


# ------------------------------------------------------------------ legacy import (cue WAVs made earlier in the browser)
def import_legacy(ch, entry, hing):
    done = 0
    for i, p in enumerate(entry.get("cueAudio") or []):
        src = os.path.join(SITE, p)
        if not p or not os.path.exists(src) or (i < len(hing["cues"]) and hing["cues"][i]):
            continue
        ckey = f"legacy-{ch}-{entry['n']}-{i + 1}"
        dst = os.path.join(ASSETS, ch, "clips", ckey + ".mp3")
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-ar", str(RATE), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k", dst], check=True)
        while len(hing["cues"]) <= i:
            hing["cues"].append(None)
        hing["cues"][i] = {"legacy": True, "clip": ckey, "text": "", "src": ""}
        done += 1
    return done


# ------------------------------------------------------------------ one lecture
def process(ch, entry, key, st, a):
    n = entry["n"]
    hpath = os.path.join(HING, ch, f"lecture-{n}.json")
    hing = load_json(hpath, {"cues": []})
    dirty = import_legacy(ch, entry, hing) > 0
    if a.offline:
        srcs = []
    else:
        try:
            srcs = lecture_sources(entry)
        except (OSError, KeyError) as e:
            print(f"  {ch} {n}: cannot read lecture file ({e})")
            srcs = []
    cues = hing["cues"]
    # ---- step 1: Hinglish wording for cues that are new or changed
    need = []
    for i, s in enumerate(srcs):
        h = sha(s["mode"], s["text"], s["board"])
        c = cues[i] if i < len(cues) else None
        if c and (c.get("legacy") or c.get("locked") or (c.get("text") and c.get("src") == h)):
            continue
        need.append((i, h))
    if need and not a.dry_run and key:
        for k in range(0, len(need), 8):
            chunk = need[k:k + 8]
            texts = hinglish_for([srcs[i] for i, _ in chunk], key, st)
            for (i, h), txt in zip(chunk, texts):
                while len(cues) <= i:
                    cues.append(None)
                cues[i] = {"src": h, "text": txt}
            dirty = True
            save_json(hpath, hing)
            time.sleep(st["delay"])
    elif need:
        print(f"  {ch} {n}: {len(need)} cue(s) need Hinglish wording")
    # ---- step 2: one voice clip per cue (a gap stops the chain: the lecture plays up to the last finished cue)
    clips, todo = [], 0
    for i, c in enumerate(cues):
        if not c:
            break
        if c.get("legacy"):
            ck = c["clip"]
        else:
            ck = sha(c["text"], st["voice"], st["ttsModel"], st["lang"])
        path = os.path.join(ASSETS, ch, "clips", ck + ".mp3")
        if not os.path.exists(path):
            if a.dry_run or a.offline or not key or (a.limit is not None and a.done >= a.limit):
                todo += 1
                break
            print(f"  {ch} {n}: voice for cue {i + 1}/{len(cues)} ...")
            make_clip(c["text"], key, st, path)
            a.done += 1
            time.sleep(st["delay"])
        c["clip"] = ck
        clips.append(path)
    if dirty:
        save_json(hpath, hing)
    # ---- step 3: one file per lecture + manifest
    if not clips:
        return todo
    out_dir = os.path.join(ASSETS, ch)
    audio, durs = build_lecture_file(ch, n, clips, out_dir)
    if entry.get("audio") != audio or entry.get("cueDur") != durs or "cueAudio" in entry:
        entry["audio"], entry["cueDur"] = audio, durs
        entry.pop("cueAudio", None)
        a.changed = True
    total = len(srcs) or len(cues)
    print(f"  {ch} {n}: {len(clips)}/{total} cues voiced, {sum(durs):.0f}s" + ("" if len(clips) >= total else "  (partial)"))
    return todo


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("chapter", nargs="?", default="all")
    ap.add_argument("--lecture", type=int)
    ap.add_argument("--limit", type=int, help="stop after this many new voice clips")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--offline", action="store_true", help="rebuild lecture files from cached clips only")
    a = ap.parse_args()
    a.done, a.changed = 0, False
    st = dict(DEFAULT_SETTINGS, **load_json(SETTINGS, {}))
    if not st["enabled"]:
        print("audio-settings.json has enabled=false: nothing to do")
        return 0
    man = load_json(MANIFEST, {})
    keys = read_keys()
    key = keys[0] if keys else None
    if keys:
        M.api = KeyRing(keys).call
        print(f"{len(keys)} Gemini key(s) found")
    if not key and not (a.dry_run or a.offline):
        print("No GEMINI_API_KEY: building only from what is already saved (add the secret to make new voice).")
        a.offline = True
    if not a.offline and not a.dry_run and subprocess.run(["which", "ffmpeg"], capture_output=True).returncode:
        raise SystemExit("ffmpeg is not installed")
    quota = False
    pending = 0
    for ch, data in man.items():
        if a.chapter not in ("all", ch) or ch in st["skipChapters"]:
            continue
        for entry in data["lectures"]:
            if a.lecture and entry["n"] != a.lecture:
                continue
            try:
                pending += process(ch, entry, key, st, a) or 0
            except M.Quota as e:
                print("Stopped:", e)
                quota = True
                break
        if quota:
            break
    if a.changed and not a.dry_run:
        man_now = load_json(MANIFEST, {})  # re-read: keep anything changed while we worked
        for ch, data in man.items():
            for e in data["lectures"]:
                tgt = next((x for x in man_now.get(ch, {}).get("lectures", []) if x["n"] == e["n"]), None)
                if tgt is not None and e.get("audio"):
                    tgt["audio"], tgt["cueDur"] = e["audio"], e["cueDur"]
                    tgt.pop("cueAudio", None)
        save_json(MANIFEST, man_now)
        print("manifest updated")
    if quota:
        return 3
    return 0


if __name__ == "__main__":
    sys.exit(main())
