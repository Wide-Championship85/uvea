#!/usr/bin/env python3
"""One command that checks (and with --fix, rebuilds) everything derived from the chapter notes, so new or changed
content shows up in EVERY UVEA feature. See docs/sop/10-content-mapping.md.

  python3 tools/sync_content.py            # check only, exit 1 when something is out of step
  python3 tools/sync_content.py --fix      # rebuild the derived data (Ultimate v2, stale audio entries), then re-check

Source of truth for notes: site/data/seed-chapters.json (+ seed-images.json). It must equal the chapter blocks inside
site/pages/highlights.html (the page works offline from them). Everything else is derived or reads those files live:
  Ultimate (site/data/ultimate/chapters, images.json, v2/*) -> rebuilt by tools/build_ultimate.py + build_ultimate_v2.py
  Interactive-mode voice                  -> site/assets/audio/manifest.json; entries whose card text changed are dropped
  Concept Search, Memory Book, Overview   -> read the chapter data live (nothing to rebuild; checked for consistency)
Standard library + node (for the JS chapter blocks)."""
import hashlib, json, os, re, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
SEED, IMGS, HTML = R + "site/data/seed-chapters.json", R + "site/data/seed-images.json", R + "site/pages/highlights.html"
MAN = R + "site/assets/audio/manifest.json"
problems, notes = [], []


def load(p): return json.load(open(p, encoding="utf-8"))


def flat(x):
    if isinstance(x, str): return [x]
    if isinstance(x, dict): x = list(x.values())
    return [y for i in x for y in flat(i)] if isinstance(x, list) else []


def words(h): return len(re.sub(r"<[^>]+>", " ", h).split())


def block_end(s, i):
    d, q, k = 0, None, i
    while k < len(s):
        c = s[k]
        if q:
            if c == "\\": k += 1
            elif c == q: q = None
        elif c in "\"'`": q = c
        elif c == "{": d += 1
        elif c == "}":
            d -= 1
            if d == 0: return k + 1
        k += 1
    return -1


def html_chapters(html, ids):
    blocks = {}
    for cid in ids:
        m = re.search(r'\{\s*"?id"?: "%s",\s*"?name"?:' % cid, html)
        if not m: blocks[cid] = None; continue
        e = block_end(html, m.start())
        blocks[cid] = html[m.start():e] if e > 0 else None
    js = "const b=JSON.parse(require('fs').readFileSync(0,'utf8'));const o={};for(const k in b){try{o[k]=b[k]?(new Function('return '+b[k]))():null}catch(e){o[k]=null}}console.log(JSON.stringify(o))"
    r = subprocess.run(["node", "-e", js], input=json.dumps(blocks), capture_output=True, text=True)
    return json.loads(r.stdout) if r.returncode == 0 and r.stdout.strip() else {}


def check_html_vs_seed(seed):
    html = open(HTML, encoding="utf-8").read()
    got = html_chapters(html, [c["id"] for c in seed])
    if not got: problems.append("could not read chapter blocks from highlights.html (is node installed?)"); return
    for c in seed:
        o = got.get(c["id"])
        if o is None: problems.append(f"{c['id']}: chapter block missing or unreadable in highlights.html"); continue
        a = {p["id"]: p for s in c["secs"] for p in s["p"]}; b = {p["id"]: p for s in o["secs"] for p in s["p"]}
        if a.keys() != b.keys(): problems.append(f"{c['id']}: highlights.html has different points than seed-chapters.json"); continue
        diff = [i for i in a if a[i].get("h") != b[i].get("h") or a[i].get("t") != b[i].get("t")]
        if diff: problems.append(f"{c['id']}: {len(diff)} cards differ between seed-chapters.json and highlights.html (first {diff[0]}) - use tools/apply_chapter.py")
    i0 = html.index("const IMG = {"); i1 = html.index("};", i0)
    html_imgs = set(re.findall(r'["\s,{]"?([A-Za-z0-9_\-]+)"?\s*:', html[i0 + 12:i1]))
    imgs = load(IMGS)
    used = {k for c in seed for s in c["secs"] for p in s["p"] for k in (p.get("img") or [])}
    for k in sorted(used):
        if k not in imgs: problems.append(f"image key {k} is used by a card but missing in seed-images.json")
        elif k not in html_imgs: problems.append(f"image key {k} is missing in the IMG map of highlights.html")
        else:
            for v in flat(imgs[k]):
                if v.startswith("http") or v.startswith("data:"): continue          # old images live in Supabase Storage
                if not os.path.exists(os.path.normpath(R + "site/pages/" + v)): problems.append(f"image file for {k} not found: {v}")


SNAP = R + "site/data/audio-text-snapshot.json"


def digest(h): return hashlib.sha1(h.encode("utf-8")).hexdigest()[:12]


def check_ultimate_payload(seed):
    """Concept pages and chapter books read data/ultimate/chapters/<id>.json and v2/<id>.json together."""
    D = R + "site/data/ultimate/"
    for c in seed:
        f, g = D + "chapters/%s.json" % c["id"], D + "v2/%s.json" % c["id"]
        if not os.path.exists(f) or not os.path.exists(g): problems.append(f"{c['id']}: Ultimate chapter data missing"); continue
        a, v2 = load(f), load(g)
        if a.get("secs") != c["secs"]: problems.append(f"{c['id']}: site/data/ultimate/chapters/{c['id']}.json differs from the notes - run with --fix")
        for k in v2.get("concepts", []):
            if any(i >= len(c["secs"]) for i in k.get("sections", [])): problems.append(f"{c['id']}: concept {k['id']} points at a section that no longer exists - run with --fix")
    imgs, uimgs = load(IMGS), load(D + "images.json")
    for k in {k for c in seed for sc in c["secs"] for p in sc["p"] for k in (p.get("img") or [])}:
        if k not in uimgs: problems.append(f"image {k} is missing in site/data/ultimate/images.json - run with --fix")


def audio_stale(seed):
    """A recording is stale when its card's text changed after the snapshot taken when the recording was accepted."""
    man = load(MAN); cards = man.get("cards", {}); cur = {p["id"]: p for c in seed for s in c["secs"] for p in s["p"]}
    snap = load(SNAP) if os.path.exists(SNAP) else {}
    out = []
    for k in cards:
        if k.startswith("bm-focus"): continue
        p = cur.get(k)
        if p is None: out.append((k, "card no longer exists"))
        elif k in snap and snap[k] != digest(p["h"]): out.append((k, "card text changed after it was recorded"))
    return man, out, snap, cur


def write_snapshot(man, cur, snap):
    new = {k: (snap.get(k) or digest(cur[k]["h"])) if False else digest(cur[k]["h"]) for k in man.get("cards", {}) if k in cur and not k.startswith("bm-focus")}
    json.dump(new, open(SNAP, "w", encoding="utf-8"), indent=0, sort_keys=True); open(SNAP, "a").write("\n")


def main():
    fix = "--fix" in sys.argv
    seed = load(SEED)
    check_html_vs_seed(seed)
    if not fix: check_ultimate_payload(seed)
    if fix:
        man, stale, snap, cur = audio_stale(seed)
        for k, _ in stale: del man["cards"][k]
        if stale:
            json.dump(man, open(MAN, "w", encoding="utf-8"), indent=1, ensure_ascii=False, sort_keys=True); open(MAN, "a").write("\n")
            notes.append(f"dropped {len(stale)} stale audio entries (cards play without voice until re-recorded): " + ", ".join(k for k, _ in stale[:8]) + (" ..." if len(stale) > 8 else ""))
        write_snapshot(man, cur, snap)
        subprocess.run([sys.executable, R + "tools/build_ultimate.py"], check=True, stdout=subprocess.DEVNULL)
        subprocess.run([sys.executable, R + "tools/build_ultimate_v2.py"], check=True, stdout=subprocess.DEVNULL)
        notes.append("rebuilt Ultimate chapter payloads, images and v2 data")
        check_ultimate_payload(seed)
    else:
        _, stale, _, _ = audio_stale(seed)
        for k, why in stale[:12]: problems.append(f"audio {k}: {why} - run with --fix (drops the entry) and re-record it")
        if len(stale) > 12: problems.append(f"... and {len(stale) - 12} more stale audio entries")
        r = subprocess.run([sys.executable, R + "tools/build_ultimate_v2.py"], capture_output=True, text=True)
        ch = subprocess.run(["git", "-C", R, "status", "--porcelain", "site/data/ultimate/v2"], capture_output=True, text=True).stdout.strip()
        if r.returncode != 0: problems.append("build_ultimate_v2.py failed: " + r.stderr[-300:])
        elif ch: problems.append("Ultimate v2 data is out of date with the notes (run with --fix and commit site/data/ultimate/v2)")
    r = subprocess.run([sys.executable, R + "tools/check_lectures.py"], capture_output=True, text=True)
    if "RESULT: PASS" not in r.stdout: problems.append("check_lectures.py fails: " + r.stdout[-300:].strip())
    r = subprocess.run([sys.executable, R + "tools/check_ultimate_v2.py"], capture_output=True, text=True)
    if "RESULT: PASS" not in r.stdout: problems.append("check_ultimate_v2.py fails: " + r.stdout[-300:].strip())
    for n in notes: print("note:", n)
    for p in problems: print("PROBLEM:", p)
    print("RESULT:", "FAIL (%d)" % len(problems) if problems else "PASS")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
