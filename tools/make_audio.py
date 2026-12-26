#!/usr/bin/env python3
"""UVEA voice-over generator (Gemini).  Run on YOUR computer, never on the website.

For every chapter card it makes (1) a short spoken script and (2) a small Opus audio file.
Everything is cached, so Gemini is called ONLY for cards that are new or whose text changed.

  site/assets/audio/<chapter>/<card id>.webm      the voice-over (mono Opus, ~20 kbps)
  site/assets/audio/scripts/<chapter>.json        the spoken wording per card (editable; "locked": true keeps your edit)
  site/assets/audio/manifest.json                 fingerprint of every finished audio file

Usage (from the repo root):
  python3 tools/make_audio.py sa --dry-run                 show what would be sent, no network, no key
  python3 tools/make_audio.py sa --card sa6-0              ONE card, script + audio (first test!)
  python3 tools/make_audio.py sa --stage script --limit 10 only write wording, to review it before paying for audio
  python3 tools/make_audio.py sa                           whole chapter (skips cards already done)
  python3 tools/make_audio.py --list-models                see which Gemini model names your key can use

The key is asked in the terminal (hidden) or read from GEMINI_API_KEY. It is never written to disk or printed.
"""
import argparse, base64, getpass, hashlib, html, json, os, re, subprocess, sys, tempfile, time
import http.client, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, "site")
DATA = os.path.join(SITE, "data")
AUDIO = os.path.join(SITE, "assets", "audio")
PROMPT_VERSION = "v1"
DEFAULT_TTS_MODEL = "gemini-3.8-flash-tts"
DEFAULT_TEXT_MODEL = "gemini-3.8-flash"
DEFAULT_VOICE = "Sulafat"
BASE = os.environ.get("GEMINI_BASE_URL", "https://generativelanguage.googleapis.com")
PCM_RATE = 24000  # Gemini TTS returns 16-bit mono PCM at 24 kHz

# ---------------------------------------------------------------- tight prompts
TTS_DIRECTION = (
    "Say the following the way a warm, patient young Indian woman teacher would, in clear Indian English, "
    "calm and conversational, at a steady medium pace with short pauses, slowing slightly after the words 'Remember this'"
)

WORDING_RULES = """You turn ONE revision-notes card into the exact words a teacher says aloud to one student.
Follow every rule.
1. FAITHFUL. Every fact, number, unit, colour, reagent, formula and observation in SOURCE must be spoken. Add NO new facts, examples, mnemonics, exam tips or claims. Never contradict SOURCE.
2. VOICE. One friendly teacher talking to one student. Contractions are fine. Plain words. Sentences of 20 words or fewer. No filler. At most one short question per card.
3. MARKERS. [[MUST]]...[[/MUST]] marks something to remember: put one short cue ("Remember this one." or "Note this.") just before the sentence that contains it. [[CAREFUL]]...[[/CAREFUL]] marks an exception or trap: put one short cue ("Careful here." or "Watch out.") just before its sentence. Use each cue at most once per card. Never say the marker words out loud and never output the markers.
4. PRONUNCIATION. SOURCE is already written the way it should be spoken. Keep formulas and ion names exactly as written, for example H-two-S-O-four. Output no symbols, arrows, brackets, parentheses, markdown, emoji or digits glued to letters. Keep ordinary numbers and units as digits, for example 0.1 g and 10 minutes.
5. CONTEXT. PREVIOUS (if given) was just spoken. Continue from it naturally. Do not repeat it and do not re-introduce its topic. If IS_FIRST_IN_SECTION is true you may open with at most one short sentence that links to the section topic. Never greet. Never say "card", "slide", "next card" or "in this section".
6. EQUATIONS AND TABLES. Speak an equation as "A, plus B, gives C, plus D." Speak a table row by row, one sentence per row, keeping each row's cells in order.
7. LENGTH. Between {lo} and {hi} words.
8. OUTPUT. JSON only: {{"spoken": "..."}}"""

BANNED = ["as an ai", "certainly", "let's dive", "delve", "in conclusion", "great question", "welcome", "hello", "hi there",
          "fascinating", "you are a", "class 12", "medium pace", "indian english", "next card", "this card", "in this section", "markdown", "[[", "]]"]

# ---------------------------------------------------------------- pronunciation layer
NUM = {"0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten", "12": "twelve"}
NAMES = {
    "H2O": "water", "CO2": "carbon dioxide", "CO": "carbon monoxide", "SO2": "sulphur dioxide", "SO3": "sulphur trioxide", "NO": "nitric oxide",
    "NO2": "nitrogen dioxide", "H2S": "hydrogen sulphide", "NH3": "ammonia", "HCl": "hydrochloric acid", "HNO3": "nitric acid", "H2SO4": "sulphuric acid",
    "HNO2": "nitrous acid", "CH3COOH": "acetic acid", "NaOH": "sodium hydroxide", "NH4OH": "ammonium hydroxide", "NaCl": "sodium chloride",
    "Na2CO3": "sodium carbonate", "Na2SO4": "sodium sulphate", "Na2S": "sodium sulphide", "Na2SO3": "sodium sulphite", "NaNO2": "sodium nitrite",
    "NaNO3": "sodium nitrate", "CH3COONa": "sodium acetate", "BaCl2": "barium chloride", "BaSO4": "barium sulphate", "BaSO3": "barium sulphite",
    "CaCO3": "calcium carbonate", "Ca(OH)2": "calcium hydroxide", "Ca(HCO3)2": "calcium hydrogen carbonate", "CaCl2": "calcium chloride",
    "AgNO3": "silver nitrate", "AgCl": "silver chloride", "AgBr": "silver bromide", "AgI": "silver iodide", "KMnO4": "potassium permanganate",
    "K2Cr2O7": "potassium dichromate", "K2CrO4": "potassium chromate", "KI": "potassium iodide", "KNO2": "potassium nitrite", "KSCN": "potassium thiocyanate",
    "K4[Fe(CN)6]": "potassium ferrocyanide", "FeSO4": "ferrous sulphate", "FeCl3": "ferric chloride", "CuSO4": "copper sulphate", "MnO2": "manganese dioxide",
    "PbS": "lead sulphide", "PbI2": "lead iodide", "PbCl2": "lead chloride", "PbSO4": "lead sulphate", "PbCrO4": "lead chromate", "CrO2Cl2": "chromyl chloride",
    "NH4Cl": "ammonium chloride", "(NH4)2CO3": "ammonium carbonate", "(NH4)2SO4": "ammonium sulphate", "CCl4": "carbon tetrachloride", "CHCl3": "chloroform",
    "Br2": "bromine", "I2": "iodine", "Cl2": "chlorine", "O2": "oxygen", "H2": "hydrogen", "Al(OH)3": "aluminium hydroxide", "Fe(OH)3": "ferric hydroxide",
    "Zn(OH)2": "zinc hydroxide", "Mn(OH)2": "manganese hydroxide", "ZnS": "zinc sulphide", "NiS": "nickel sulphide", "CoS": "cobalt sulphide",
    "Na2HPO4": "disodium hydrogen phosphate", "Mg(NH4)PO4": "magnesium ammonium phosphate", "B2O3": "boric oxide", "Na2B4O7": "borax",
}
IONS = {
    "Pb2+": "lead two-plus", "Cu2+": "copper two-plus", "Fe2+": "iron two-plus", "Fe3+": "iron three-plus", "Al3+": "aluminium three-plus",
    "Zn2+": "zinc two-plus", "Mn2+": "manganese two-plus", "Ni2+": "nickel two-plus", "Co2+": "cobalt two-plus", "Ca2+": "calcium two-plus",
    "Sr2+": "strontium two-plus", "Ba2+": "barium two-plus", "Mg2+": "magnesium two-plus", "As3+": "arsenic three-plus", "Cd2+": "cadmium two-plus",
    "NH4+": "ammonium", "Na+": "sodium", "K+": "potassium", "H+": "H-plus", "Ag+": "silver", "Cl-": "chloride ion", "Br-": "bromide ion", "I-": "iodide ion",
    "S2-": "sulphide ion", "CO32-": "carbonate ion", "SO32-": "sulphite ion", "SO42-": "sulphate ion", "NO2-": "nitrite ion", "NO3-": "nitrate ion",
    "PO43-": "phosphate ion", "C2O42-": "oxalate ion", "CH3COO-": "acetate ion", "CrO42-": "chromate ion", "SCN-": "thiocyanate ion",
}
SPELL_NUM = {"2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten", "12": "twelve"}
FORMULA_RE = re.compile(r"(?:\(?\[?[A-Z][a-z]?\d*\]?\)?\d*){2,}|\bCO2\b|\bH2O\b")


def spell(f):
    out = []
    for el, n in re.findall(r"([A-Z][a-z]?)(\d*)", f):
        out.append("-".join(el) + ("-" + SPELL_NUM.get(n, n) if n else ""))
    return "-".join(out)


def formula(m):
    f = m.group(0)
    return NAMES.get(f) or spell(f)


def speakable(s):
    s = re.sub(r"<br\s*/?>", ". ", s)
    # ions: X<sup>charge</sup>
    def ion(m):
        base = re.sub(r"<[^>]+>", "", m.group(1)); ch = m.group(2).replace("–", "-").replace("−", "-")
        lead = ""
        while base.count("(") > base.count(")") and base.startswith("("):
            lead += "("; base = base[1:]
        key = base + ch
        if key in IONS:
            return lead + IONS[key]
        words = ch.replace("+", " plus").replace("-", " minus")
        words = re.sub(r"\d", lambda d: SPELL_NUM.get(d.group(0), d.group(0)), words)
        return lead + (NAMES.get(base) or spell(base)) + " " + words.strip()
    s = re.sub(r"((?:[A-Z][a-z]?(?:<sub>\d+</sub>|\d)?|[()\[\]])+(?:[a-z]*))<sup>([^<]*)</sup>", ion, s)
    s = re.sub(r"<sub>(\d+)</sub>", r"\1", s)
    s = s.replace("→", " gives ").replace("⇌", " is in equilibrium with ").replace(" + ", ", plus ").replace("·", " ")
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    s = s.replace("dil.", "dilute").replace("conc.", "concentrated").replace("Fig.", "Figure").replace("e.g.", "for example").replace("i.e.", "that is")
    s = FORMULA_RE.sub(formula, s)
    s = s.replace("%", " percent").replace("^", "")
    return s


def prepare(h):
    """card html -> (text with [[MUST]]/[[CAREFUL]] markers, plain text without markers). Pronunciation-ready."""
    h = re.sub(r"<p class=\"hl-leg\">.*?</p>", "", h, flags=re.S)
    h = re.sub(r"</tr>", " ¶ ", h)
    h = re.sub(r"</t[hd]>\s*<t[hd][^>]*>", "; ", h)
    h = re.sub(r"</li>\s*<li[^>]*>", " ¶ ", h)
    h = re.sub(r"</?(?:thead|tbody|ul|li|tr|th|td|table|div|p)[^>]*>", " ", h)
    parts, pos = [], 0
    for m in re.finditer(r'<mark(?: class="(m1|m2|ex)")?>(.*?)</mark>', h, flags=re.S):  # a bare <mark> is the yellow "important" highlight
        parts.append(("plain", h[pos:m.start()])); parts.append((m.group(1) or "m2", m.group(2))); pos = m.end()
    parts.append(("plain", h[pos:]))
    marked, plain = [], []
    for k, t in parts:
        t = speakable(t)
        if not t.strip():
            continue
        plain.append(t)
        if k in ("m1", "m2"):
            marked.append("[[MUST]]" + t.strip() + "[[/MUST]]")
        elif k == "ex":
            marked.append("[[CAREFUL]]" + t.strip() + "[[/CAREFUL]]")
        else:
            marked.append(t)

    def clean(x):
        x = re.sub(r"\s*¶\s*", ". ", x); x = re.sub(r"\s+", " ", x)
        x = re.sub(r"\.\s*\.", ".", x); x = re.sub(r"\s+([,.;:])", r"\1", x)
        x = re.sub(r"(?<=\. )([a-z])", lambda m: m.group(1).upper(), x); x = x[:1].upper() + x[1:]
        return x.strip(" ;")
    return clean(" ".join(marked)), clean(" ".join(plain))


def plain_words(t):
    return re.findall(r"[A-Za-z0-9][A-Za-z0-9.\-']*", t)


def fallback_script(marked):
    """Deterministic spoken text if Gemini wording fails validation: uses only the card's own words."""
    out = marked
    out = re.sub(r"\[\[MUST\]\](.*?)\[\[/MUST\]\]", r"\1", out)
    out = re.sub(r"\[\[CAREFUL\]\](.*?)\[\[/CAREFUL\]\]", r"\1", out)
    return out


def validate(spoken, marked, plain, lo, hi):
    problems = []
    low = spoken.lower()
    n = len(plain_words(spoken))
    if n < lo or n > hi:
        problems.append(f"length {n} words is outside {lo}-{hi}")
    for b in BANNED:
        if b in low:
            problems.append(f"contains forbidden text '{b}'")
    if re.search(r"[→⇌<>{}\[\]*#_`]|[A-Za-z]\d", spoken):
        problems.append("contains symbols, markup or digits glued to letters")
    src_nums = set(re.findall(r"(?<![A-Za-z\-])\d+(?:\.\d+)?(?![A-Za-z\-])", plain))
    missing = [x for x in src_nums if not re.search(r"(?<![\d.])" + re.escape(x) + r"(?![\d])", spoken)]
    if missing:
        problems.append("missing numbers: " + ", ".join(sorted(missing)))
    for tag in ("MUST", "CAREFUL"):
        for seg in re.findall(rf"\[\[{tag}\]\](.*?)\[\[/{tag}\]\]", marked):
            words = [w.lower() for w in plain_words(seg) if len(w) >= 4]
            if words:
                hit = sum(1 for w in words if w in low)
                if hit < max(1, int(0.8 * len(words))):
                    problems.append(f"highlighted idea not spoken: '{seg[:50]}'")
    return problems


# ---------------------------------------------------------------- Gemini calls
class Quota(Exception):
    pass


def api(path, body, key, method="POST", timeout=180):
    req = urllib.request.Request(BASE + path, data=None if body is None else json.dumps(body).encode(), method=method,
                                 headers={"Content-Type": "application/json", "x-goog-api-key": key})
    last = None
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            txt = e.read().decode("utf-8", "replace")
            txt = txt.replace(key, "***")
            if e.code in (429, 503):
                if "PerDay" in txt or "per day" in txt.lower():
                    raise Quota("Daily Gemini limit reached. Everything finished so far is saved; run the same command tomorrow.")
                m = re.search(r"retry in ([\d.]+)s", txt)
                wait = min(90, float(m.group(1)) + 2) if m else min(90, 10 * 2 ** attempt)
                print(f"   (Gemini busy/limit, waiting {wait:.0f}s)")
                time.sleep(wait); last = txt; continue
            raise SystemExit(f"Gemini error {e.code}: {txt[:400]}")
        except (urllib.error.URLError, OSError, http.client.HTTPException) as e:  # includes read timeouts and dropped connections
            last = f"{type(e).__name__}: {e}"; print(f"   (network problem, retrying: {last[:80]})"); time.sleep(5 * (attempt + 1))
    raise Quota("Gemini kept refusing or timing out; saved work is safe, run again later. Last: " + str(last)[:200])


def write_script(card_ctx, marked, plain, key, text_model, lo, hi):
    prompt = (f"CHAPTER: {card_ctx['chapter']}\nSECTION: {card_ctx['section']}\nCARD TITLE: {card_ctx['title']}\n"
              f"IS_FIRST_IN_SECTION: {str(card_ctx['first']).lower()}\n"
              f"PREVIOUS: {card_ctx['prev'] or '(none)'}\nHAS_FIGURE: {str(card_ctx['has_img']).lower()}\n\nSOURCE:\n{marked}")
    feedback = ""
    for attempt in range(3):
        body = {"systemInstruction": {"parts": [{"text": WORDING_RULES.format(lo=lo, hi=hi)}]},
                "contents": [{"role": "user", "parts": [{"text": prompt + feedback}]}],
                "generationConfig": {"temperature": 0.5, "responseMimeType": "application/json",
                                     "responseSchema": {"type": "OBJECT", "properties": {"spoken": {"type": "STRING"}}, "required": ["spoken"]}}}
        r = api(f"/v1beta/models/{text_model}:generateContent", body, key)
        try:
            spoken = json.loads(r["candidates"][0]["content"]["parts"][0]["text"])["spoken"].strip()
        except Exception:
            feedback = "\n\nYour last reply was not valid JSON with a 'spoken' field. Try again."; continue
        spoken = re.sub(r"\s+", " ", spoken)
        probs = validate(spoken, marked, plain, lo, hi)
        if not probs:
            return spoken, False
        print("   wording rejected:", "; ".join(probs))
        feedback = "\n\nYour last attempt was rejected for: " + "; ".join(probs) + ". Fix exactly these and try again.\nLAST ATTEMPT: " + spoken
    return fallback_script(marked), True


def make_audio_bytes(spoken, voice, key, tts_model, direction="plain", lang="en-IN"):
    # plain  = send ONLY the card text (safe: nothing but the content can be spoken)
    # system = direction goes in systemInstruction, not in the text
    # prefix = direction written before the text (the model may read it aloud!)
    text = TTS_DIRECTION + ":\n\n" + spoken if direction == "prefix" else spoken
    body = {"contents": [{"parts": [{"text": text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    if lang:
        body["generationConfig"]["speechConfig"]["languageCode"] = lang
    if direction == "system":
        body["systemInstruction"] = {"parts": [{"text": TTS_DIRECTION}]}
    r = api(f"/v1beta/models/{tts_model}:generateContent", body, key, timeout=300)
    try:
        part = r["candidates"][0]["content"]["parts"][0]["inlineData"]
        m = re.search(r"rate=(\d+)", part.get("mimeType", "") or "")
        return base64.b64decode(part["data"]), int(m.group(1)) if m else PCM_RATE, part.get("mimeType", "")
    except Exception:
        raise SystemExit("Gemini returned no audio. Check the model name with --list-models. Reply: " + json.dumps(r)[:300])


def to_opus(pcm, out_path, rate=PCM_RATE):
    with tempfile.NamedTemporaryFile(suffix=".pcm", delete=False) as f:
        f.write(pcm); tmp = f.name
    tmp_out = out_path + ".part"
    try:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", tmp,
                        "-c:a", "libopus", "-b:a", "20k", "-application", "voip", "-f", "webm", tmp_out], check=True)
        os.replace(tmp_out, out_path)
    finally:
        os.path.exists(tmp) and os.remove(tmp)
        os.path.exists(tmp_out) and os.remove(tmp_out)


# ---------------------------------------------------------------- data + cache
def sha(*parts):
    return hashlib.sha256(json.dumps(parts, ensure_ascii=False).encode()).hexdigest()[:20]


def load_json(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path + ".tmp", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1, sort_keys=True)
    os.replace(path + ".tmp", path)


def cards_of(chapter, source):
    for ch in load_json(source, []):
        if ch["id"] == chapter:
            out, prev_title = [], None
            for si, sec in enumerate(ch["secs"]):
                for pi, p in enumerate(sec["p"]):
                    out.append({"id": p["id"], "title": re.sub(r"<[^>]+>", "", p["t"]), "section": re.sub(r"<[^>]+>", "", sec["t"]),
                                "first": pi == 0, "html": p["h"], "has_img": bool(p.get("img")), "chapter": ch["name"]})
            return out
    raise SystemExit(f"Chapter '{chapter}' not found in {source}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("chapter", nargs="?")
    ap.add_argument("--card", action="append", help="only this card id (repeatable)")
    ap.add_argument("--limit", type=int, help="stop after this many cards that need work")
    ap.add_argument("--stage", choices=["script", "audio", "both"], default="both")
    ap.add_argument("--dry-run", action="store_true", help="no network: show wording input and what would be called")
    ap.add_argument("--voice", default=DEFAULT_VOICE)
    ap.add_argument("--lang", default="en-IN", help="language/region code for the voice, e.g. en-IN (Indian English); '' to leave it out")
    ap.add_argument("--direction", choices=["plain", "system", "prefix"], default="plain",
                    help="how the voice style is sent (default plain = text only, nothing else can be read aloud)")
    ap.add_argument("--tts-model", default=DEFAULT_TTS_MODEL)
    ap.add_argument("--text-model", default=DEFAULT_TEXT_MODEL)
    ap.add_argument("--source", default=os.path.join(DATA, "seed-chapters.json"), help="chapter data file (default site/data/seed-chapters.json)")
    ap.add_argument("--delay", type=float, default=3.0, help="seconds between Gemini calls")
    ap.add_argument("--list-models", action="store_true")
    a = ap.parse_args()

    key = None
    if not a.dry_run:
        key = os.environ.get("GEMINI_API_KEY") or getpass.getpass("Paste your Gemini API key (hidden, never saved): ").strip()
        if not key:
            raise SystemExit("No key given.")
    if a.list_models:
        r = api("/v1beta/models?pageSize=200", None, key, method="GET")
        for m in r.get("models", []):
            if "generateContent" in m.get("supportedGenerationMethods", []):
                print(m["name"].replace("models/", ""))
        return
    if not a.chapter:
        ap.error("chapter id required, e.g. sa")
    if a.stage != "script" and not a.dry_run and not subprocess.run(["ffmpeg", "-version"], capture_output=True).returncode == 0:
        raise SystemExit("ffmpeg not found. Install it first, then check that 'ffmpeg -version' works.")

    if a.chapter == "all":
        # one chapter after another; stops at the daily limit, safe to run again (finished cards are skipped)
        os.environ["GEMINI_API_KEY"] = key or ""
        ids = [c["id"] for c in load_json(a.source, [])]
        rest = [x for x in sys.argv[1:] if x != "all"]
        for cid in ids:
            print(f"\n===== chapter {cid} =====", flush=True)
            rc = subprocess.run([sys.executable, os.path.abspath(__file__), cid] + rest).returncode
            if rc == 3:
                raise SystemExit("Stopped at the daily limit. Run it again later; it carries on where it stopped.")
            if rc not in (0,):
                raise SystemExit(f"Chapter {cid} failed (exit {rc}).")
        return
    cards = cards_of(a.chapter, a.source)
    if a.card:
        cards = [c for c in cards if c["id"] in a.card]
        if not cards:
            raise SystemExit("No such card id in this chapter.")
    spath = os.path.join(AUDIO, "scripts", a.chapter + ".json")
    mpath = os.path.join(AUDIO, "manifest.json")
    scripts = load_json(spath, {})
    manifest = load_json(mpath, {"version": 1, "cards": {}})
    manifest.setdefault("cards", {})
    # previous spoken tail comes from the previous card in the FULL chapter, even with --card
    full = cards_of(a.chapter, a.source)
    idx = {c["id"]: i for i, c in enumerate(full)}
    done = calls = 0
    quota_hit = False
    summary = {"script": 0, "audio": 0, "skipped": 0, "fallback": 0, "suspect": 0}
    try:
        for c in cards:
            marked, plain = prepare(c["html"])
            n_src = len(plain_words(plain))
            lo, hi = max(12, int(n_src * 0.7)), min(220, max(40, int(n_src * 1.45) + 15))
            i = idx[c["id"]]
            prev = ""
            if i > 0:
                pc = full[i - 1]
                ps = scripts.get(pc["id"], {}).get("spoken") or prepare(pc["html"])[1]
                prev = f"[{pc['title']}] ..." + " ".join(plain_words(ps)[-28:])
            ctx = dict(c, prev=prev)
            src_hash = sha(PROMPT_VERSION, a.text_model, c["title"], c["section"], marked, prev)
            sc = scripts.get(c["id"])
            need_script = not sc or (not sc.get("locked") and sc.get("src_hash") != src_hash)
            if a.dry_run:
                print(f"--- {c['id']}  [{c['title']}]  ({n_src} words, wording target {lo}-{hi})")
                print("SOURCE sent to Gemini:", marked)
                print("script:", "WOULD CALL Gemini" if need_script else "cached", "\n")
                continue
            if need_script:
                if a.limit and done >= a.limit:
                    break
                print(f"[{c['id']}] writing wording...")
                spoken, fb = write_script(ctx, marked, plain, key, a.text_model, lo, hi)
                scripts[c["id"]] = {"title": c["title"], "src_hash": src_hash, "spoken": spoken, "fallback": fb}
                save_json(spath, scripts)
                summary["script"] += 1; summary["fallback"] += fb; calls += 1
                time.sleep(a.delay)
                if fb:
                    print("   used plain fallback wording (check this card)")
                sc = scripts[c["id"]]
            if a.stage == "script":
                done += need_script
                continue
            spoken = sc["spoken"]
            ahash = sha(PROMPT_VERSION, TTS_DIRECTION if a.direction != "plain" else "", a.direction, a.lang, a.voice, a.tts_model, spoken)
            rec = manifest["cards"].get(c["id"])
            out = os.path.join(AUDIO, a.chapter, c["id"] + ".webm")
            if rec and rec.get("manual") and os.path.exists(out):  # made by hand via audio_pack.py: never overwrite
                summary["skipped"] += 1
                continue
            if rec and rec.get("hash") == ahash and os.path.exists(out):
                summary["skipped"] += 1
                continue
            if a.limit and done >= a.limit:
                break
            print(f"[{c['id']}] making audio ({len(plain_words(spoken))} words)...")
            words = len(plain_words(spoken))
            pcm = None
            for attempt in range(2):
                pcm, rate, mime = make_audio_bytes(spoken, a.voice, key, a.tts_model, a.direction, a.lang); calls += 1
                secs = len(pcm) / (rate * 2)
                if words / 4.4 <= secs <= words / 1.2:
                    break
                print(f"   odd length {secs:.1f}s for {words} words (format: {mime or 'unknown'}), retrying" if attempt == 0 else "   still odd length; NOT saved in site/assets/audio/sa")
                if attempt == 1:
                    sus = os.path.join(AUDIO, "_suspect", f"{c['id']}.webm")
                    os.makedirs(os.path.dirname(sus), exist_ok=True)
                    to_opus(pcm, sus, rate)
                    print(f"   kept a copy to listen to: site/assets/audio/_suspect/{c['id']}.webm")
                pcm = None
                time.sleep(a.delay)
            if pcm is None:
                summary["suspect"] += 1
                continue
            os.makedirs(os.path.dirname(out), exist_ok=True)
            to_opus(pcm, out, rate)
            manifest["cards"][c["id"]] = {"hash": ahash, "file": f"../assets/audio/{a.chapter}/{c['id']}.webm", "seconds": round(secs, 1),
                                          "bytes": os.path.getsize(out), "words": words, "fallback": bool(sc.get("fallback")),
                                          "voice": a.voice, "model": a.tts_model}
            manifest["voice"], manifest["tts_model"] = a.voice, a.tts_model
            save_json(mpath, manifest)
            summary["audio"] += 1; done += 1
            print(f"   saved {os.path.getsize(out)//1024} KB, {secs:.0f}s")
            time.sleep(a.delay)
    except Quota as e:
        print("\nSTOPPED:", e)
        quota_hit = True
    print("\nDone.", json.dumps(summary), f"Gemini calls this run: {calls}")
    if quota_hit:
        sys.exit(3)


if __name__ == "__main__":
    main()
