#!/usr/bin/env python3
"""Apply one chapter to the three data files at once (STRICT_RULES section 6), so they never disagree.

  python3 tools/apply_chapter.py <id> <chapter.json> [<images.json>]

chapter.json : the whole chapter object {id,name,cls,unit,branch,grp?,secs:[{t,p:[{id,t,h,tags,img?,imgKind?,src}]}]}
images.json  : {"nc_xx_key": "../assets/images/ncert-images/<file>.png", ...}  (only the new/changed keys)
It replaces the chapter in site/data/seed-chapters.json and in the chapter block of site/pages/highlights.html, adds the image
keys to site/data/seed-images.json and to the IMG map of highlights.html, and removes image keys the OLD version of this
chapter used if no other chapter uses them. Standard library only."""
import json, os, re, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
SEED, IMGS, HTML = R + "site/data/seed-chapters.json", R + "site/data/seed-images.json", R + "site/pages/highlights.html"


def dump(o): return json.dumps(o, ensure_ascii=False, separators=(",", ":"))


def keys_of(ch):
    return {k for s in ch["secs"] for p in s["p"] for k in (p.get("img") or [])}


def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    cid, cfile = sys.argv[1], sys.argv[2]
    new_imgs = json.load(open(sys.argv[3], encoding="utf-8")) if len(sys.argv) > 3 else {}
    ch = json.load(open(cfile, encoding="utf-8"))
    assert ch["id"] == cid, "chapter.json id differs"
    for s in ch["secs"]:
        for p in s["p"]:
            p.setdefault("src", None)
            assert p["id"].startswith(cid) and re.fullmatch(cid + r"\d+-\d+", p["id"]), f"bad point id {p['id']}"
    seed = json.load(open(SEED, encoding="utf-8"))
    old = next((c for c in seed if c["id"] == cid), None)
    seed = [ch if c["id"] == cid else c for c in seed] if old else seed + [ch]
    others = set()
    for c in seed:
        if c["id"] != cid: others |= keys_of(c)
    gone = (keys_of(old) if old else set()) - keys_of(ch) - others
    missing = [k for k in keys_of(ch) if k not in new_imgs and k not in json.load(open(IMGS, encoding="utf-8"))]
    if missing: sys.exit(f"image keys with no file given: {missing}")
    open(SEED, "w", encoding="utf-8").write(dump(seed) + "\n")
    imgs = json.load(open(IMGS, encoding="utf-8"))
    for k in gone: imgs.pop(k, None)
    imgs.update(new_imgs)
    open(IMGS, "w", encoding="utf-8").write(dump(imgs) + "\n")
    html = open(HTML, encoding="utf-8").read()
    m = re.search(r'\{\s*"?id"?: "%s",\s*"?name"?:' % cid, html)
    if not m: sys.exit("chapter block not found in highlights.html")
    nxt = re.search(r'\{\s*"?id"?: "(?!%s")[a-z0-9]+",\s*"?name"?:' % cid, html[m.end():])
    end = m.end() + nxt.start()
    tail = html[m.start():end]
    sep = re.search(r"\}(\s*,\s*)$", tail).group(1)      # the "}," + indentation that followed the old block
    html = html[:m.start()] + json.dumps(ch, ensure_ascii=False, indent=2).replace("\n", "\n        ") + sep + html[end:]
    i0 = html.index("const IMG = {"); i1 = html.index("};", i0)
    body = html[i0:i1]
    for k in gone:
        body = re.sub(r'\n\s*"?%s"?\s*:\s*(?:"[^"\n]*"|\[[^\n]*\]),?' % re.escape(k), "", body)
    add = "".join(f'\n        "{k}": "{v}",' for k, v in new_imgs.items() if not re.search(r'["\s]%s"?\s*:' % re.escape(k), body))
    html = html[:i0] + body.rstrip() + add + "\n      " + html[i1:]
    open(HTML, "w", encoding="utf-8").write(html)
    print(f"applied {cid}: {len(ch['secs'])} sections, {sum(len(s['p']) for s in ch['secs'])} points, +{len(new_imgs)} image keys, -{len(gone)} old keys")


if __name__ == "__main__":
    main()
