#!/usr/bin/env python3
"""Manual voice route (no API key): make scripts to paste into Google AI Studio, then cut the audio you get back.

  python3 tools/audio_pack.py export bc [--per 8]        -> site/assets/audio/pack/bc/STYLE.txt, chunk-01.txt, ... and index.json
  python3 tools/audio_pack.py import bc 1 chunk-01.wav   -> cuts the chunk into one clip per card, saves site/assets/audio/bc/<card>.webm
                                                           and marks the cards "manual" so make_audio.py never overwrites them

Cutting uses the pauses between cards (ffmpeg silencedetect) and checks every clip against the words of its card.
If the pauses do not match the number of cards, nothing is saved and you are told which chunk to redo.
Needs ffmpeg with libopus. See docs/VOICE.md."""
import argparse, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SITE = os.path.join(ROOT, "site")
DATA = os.path.join(SITE, "data")
AUDIO = os.path.join(SITE, "assets", "audio")
sys.path.insert(0, HERE)
import make_audio as M  # reuse the card reader and the pronunciation layer

STYLE = ("Say the following the way a warm, patient young Indian woman teacher would: clear Indian English, calm and "
         "conversational, steady medium pace, like a real person explaining to a Class 12 student beside her. "
         "Leave a clear pause of about two seconds between paragraphs. Slow down a little after the words 'Remember this'.")


def jload(p, d):
    return M.load_json(p, d)


def spoken_for(card, scripts):
    sc = scripts.get(card["id"])
    if sc and sc.get("spoken"):
        return sc["spoken"]
    marked, _ = M.prepare(card["html"])
    t = re.sub(r"\[\[MUST\]\](.*?)\[\[/MUST\]\]", lambda m: m.group(1), marked, count=0)
    # one gentle cue for the first highlighted idea, one for the first exception
    mm = re.search(r"\[\[MUST\]\]", marked)
    if mm:
        t = re.sub(r"\[\[MUST\]\](.*?)\[\[/MUST\]\]", r"Remember this. \1", marked, count=1)
        t = re.sub(r"\[\[MUST\]\](.*?)\[\[/MUST\]\]", r"\1", t)
    else:
        t = marked
    t = re.sub(r"\[\[CAREFUL\]\](.*?)\[\[/CAREFUL\]\]", r"Careful here. \1", t, count=1)
    t = re.sub(r"\[\[/?(?:MUST|CAREFUL)\]\]", "", t)
    t = re.sub(r"\[\[CAREFUL\]\](.*?)\[\[/CAREFUL\]\]", r"\1", t)
    return re.sub(r"\s+", " ", t).strip()


def export(a):
    cards = M.cards_of(a.chapter, a.source)
    scripts = jload(os.path.join(AUDIO, "scripts", a.chapter + ".json"), {})
    manifest = jload(os.path.join(AUDIO, "manifest.json"), {"cards": {}})
    todo = cards if a.all else [c for c in cards if c["id"] not in manifest.get("cards", {})]
    out = os.path.join(AUDIO, "pack", a.chapter)
    idxp = os.path.join(out, "index.json")
    if os.path.exists(idxp) and not a.force:
        raise SystemExit(f"{idxp} exists. Use --force to rebuild the chunks (chunk numbers will change).")
    os.makedirs(out, exist_ok=True)
    for old in os.listdir(out):
        if re.fullmatch(r"chunk-\d+\.txt", old):
            os.remove(os.path.join(out, old))
    chunks = []
    for n in range(0, len(todo), a.per):
        part = todo[n:n + a.per]
        items = [{"id": c["id"], "title": c["title"], "text": spoken_for(c, scripts)} for c in part]
        chunks.append(items)
        name = f"chunk-{len(chunks):02d}.txt"
        with open(os.path.join(out, name), "w", encoding="utf-8") as f:
            f.write(("\n\n" + a.sep + "\n\n" if a.sep else "\n\n").join(i["text"] for i in items) + "\n")
    with open(os.path.join(out, "STYLE.txt"), "w", encoding="utf-8") as f:
        f.write(STYLE + "\n")
    M.save_json(idxp, {"chapter": a.chapter, "chunks": [[{"id": i["id"], "title": i["title"], "words": len(i["text"].split()), "text": i["text"]} for i in c] for c in chunks]})
    print(f"{len(todo)} cards -> {len(chunks)} chunks in {os.path.relpath(out, ROOT)}")
    print("STYLE.txt goes into AI Studio's style/director box; each chunk-NN.txt goes into the text box (one card per paragraph).")


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def duration(path):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path])
    return float(r.stdout.strip())


def gaps(path, noise="-38dB", mind=0.30):
    r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", f"silencedetect=noise={noise}:d={mind}", "-f", "null", "-"])
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    out = []
    for i, s in enumerate(starts):
        e = ends[i] if i < len(ends) else None
        if e is not None:
            out.append(((s + e) / 2, e - s))
    return out


def choose_cuts(gs, words, total):
    """Pick len(words)-1 pause midpoints, in order, so each clip's length fits its word count (DP).
    Pauses may differ in length (AI Studio often shortens them as a long file goes on), so lengths are
    measured in "speech time": the time left after the long pauses are removed."""
    n = len(words) - 1
    if n == 0:
        return [], 0.0
    if len(gs) < n:
        return None, None
    LONG = 0.9
    tw = float(sum(words))
    speech_total = total - sum(d for _, d in gs if d >= LONG)
    pos = [g[0] - sum(d for m_, d in gs if d >= LONG and m_ < g[0]) for g in gs]
    rate = speech_total / tw
    m = len(gs); INF = 1e18

    def seg(prev, j, k):  # clip k runs from cut prev (None = start) to cut j (None = end)
        a = 0.0 if prev is None else pos[prev]
        e = speech_total if j is None else pos[j]
        exp = words[k] * rate
        c = abs((e - a) - exp) / exp
        return c - (0 if j is None else min(gs[j][1], 1.5) * 0.4)

    dp = [[INF] * m for _ in range(n)]; bk = [[-1] * m for _ in range(n)]
    for j in range(m):
        dp[0][j] = seg(None, j, 0)
    for k in range(1, n):
        for j in range(m):
            for i in range(j):
                if dp[k - 1][i] < INF:
                    c = dp[k - 1][i] + seg(i, j, k)
                    if c < dp[k][j]:
                        dp[k][j] = c; bk[k][j] = i
    j = min(range(m), key=lambda x: dp[n - 1][x] + seg(x, None, n))
    if dp[n - 1][j] >= INF:
        return None, None
    cuts = [0] * n
    for k in range(n - 1, -1, -1):
        cuts[k] = j; j = bk[k][j]
    chosen = [gs[j] for j in cuts]
    return chosen, min(c[1] for c in chosen)


def do_import(a):
    idx = jload(os.path.join(AUDIO, "pack", a.chapter, "index.json"), None)
    if not idx:
        raise SystemExit("Run export first.")
    if not (1 <= a.chunk <= len(idx["chunks"])):
        raise SystemExit(f"Chunk must be 1..{len(idx['chunks'])}")
    items = idx["chunks"][a.chunk - 1]
    words = [max(1, i["words"]) for i in items]
    total = duration(a.audio)
    gs = gaps(a.audio)
    cuts, minpause = choose_cuts(gs, words, total)
    if cuts is None:
        raise SystemExit(f"Found {len(gs)} pauses but need {len(items) - 1} between {len(items)} cards. Nothing saved. "
                         "Redo this chunk in AI Studio with a longer pause between paragraphs (see STYLE.txt), or use fewer cards per chunk.")
    PAD_IN, PAD_OUT = 0.12, 0.20  # keep a little air around the speech
    cut_mid = [c[0] for c in cuts]
    bounds = [0.0] + cut_mid + [total]  # used only for the length checks below
    starts, ends = [], []
    for k in range(len(items)):
        if k == 0:
            first = gs[0] if gs and gs[0][0] - gs[0][1] / 2 < 0.05 else None  # silence at the very start
            st = max(0.0, first[0] + first[1] / 2 - PAD_IN) if first else 0.0
        else:
            st = cuts[k - 1][0] + cuts[k - 1][1] / 2 - PAD_IN
        if k == len(items) - 1:
            last = gs[-1] if gs and gs[-1][0] + gs[-1][1] / 2 > total - 0.05 else None  # silence at the very end
            en = min(total, last[0] - last[1] / 2 + PAD_OUT) if last else total
        else:
            en = cuts[k][0] - cuts[k][1] / 2 + PAD_OUT
        starts.append(st); ends.append(en)
    problems = []
    for k, it in enumerate(items):
        share = words[k] / sum(words); real = (bounds[k + 1] - bounds[k]) / total
        if not (0.5 <= real / share <= 2.0):
            problems.append(f"{it['id']}: expected about {share * total:.0f}s, got {bounds[k + 1] - bounds[k]:.0f}s")
    if problems and not a.accept:
        raise SystemExit("The cut points look wrong, so nothing was saved:\n  " + "\n  ".join(problems) +
                         "\nRedo the chunk with clearer pauses, or add --accept to save anyway.")
    manifest = jload(os.path.join(AUDIO, "manifest.json"), {"version": 1, "cards": {}})
    spath = os.path.join(AUDIO, "scripts", a.chapter + ".json")
    scripts = jload(spath, {})
    os.makedirs(os.path.join(AUDIO, a.chapter), exist_ok=True)
    for k, it in enumerate(items):
        out = os.path.join(AUDIO, a.chapter, it["id"] + ".webm")
        tmp = out + ".cut.wav"
        # step 1: exact cut (start/end AFTER -i; fast seek before -i is wrong on AI Studio WAVs), no filters
        r = run(["ffmpeg", "-y", "-loglevel", "error", "-i", a.audio, "-ss", f"{starts[k]:.3f}", "-to", f"{ends[k]:.3f}",
                 "-ac", "1", "-c:a", "pcm_s16le", tmp])
        if r.returncode:
            raise SystemExit("ffmpeg cut failed: " + r.stderr[-300:])
        # step 2: short fades (timeline starts at 0 here) and encode
        dur = duration(tmp)
        r = run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp,
                 "-af", f"afade=t=in:d=0.03,afade=t=out:st={max(0.0, dur - 0.06):.3f}:d=0.05",
                 "-c:a", "libopus", "-b:a", "20k", "-application", "voip", "-f", "webm", out])
        os.remove(tmp)
        if r.returncode:
            raise SystemExit("ffmpeg encode failed: " + r.stderr[-300:])
        secs = duration(out)
        span = ends[k] - starts[k]
        if secs < 0.85 * span - 2.5:  # the clip must hold nearly all of the audio between its two cuts
            os.remove(out)
            raise SystemExit(f"{it['id']}: clip is {secs:.1f}s but its cut span is {span:.1f}s, so the cut failed. Nothing more was saved for this chunk; run it again or tell me.")
        manifest["cards"][it["id"]] = {"hash": "manual", "manual": True, "file": f"../assets/audio/{a.chapter}/{it['id']}.webm",
                                       "seconds": round(secs, 1), "bytes": os.path.getsize(out), "words": it["words"],
                                       "voice": "AI Studio (manual)"}
        scripts[it["id"]] = {"title": it["title"], "src_hash": "manual", "spoken": it["text"], "fallback": False, "locked": True}
        print(f"  {it['id']}: {secs:.1f}s  ({os.path.getsize(out) // 1024} KB)")
    M.save_json(os.path.join(AUDIO, "manifest.json"), manifest)
    M.save_json(spath, scripts)
    print(f"Saved {len(items)} cards. Shortest pause used: {minpause:.2f}s.")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    e = sub.add_parser("export"); e.add_argument("chapter"); e.add_argument("--per", type=int, default=8)
    e.add_argument("--force", action="store_true"); e.add_argument("--all", action="store_true", help="include cards that already have audio (to redo a whole chapter in a new voice)"); e.add_argument("--sep", default="", help="text placed between cards, e.g. \"[long pause]\" (AI Studio tag)"); e.add_argument("--source", default=os.path.join(DATA, "seed-chapters.json"))
    i = sub.add_parser("import"); i.add_argument("chapter"); i.add_argument("chunk", type=int); i.add_argument("audio")
    i.add_argument("--accept", action="store_true")
    a = ap.parse_args()
    export(a) if a.cmd == "export" else do_import(a)


if __name__ == "__main__":
    main()
