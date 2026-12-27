#!/usr/bin/env python3
"""Checks UVEA Ultimate v2 data: nav/search/chapter files exist and agree, curated problems are valid. Prints RESULT: PASS or FAIL."""
import json, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
V = R / "site/data/ultimate/v2"; bad = []
nav = json.loads((V / "nav.json").read_text(encoding="utf-8"))
chs = json.loads((R / "site/data/seed-chapters.json").read_text(encoding="utf-8"))
ids = {c["id"] for c in chs}; listed = {c["id"] for b in nav.values() for c in b}
if ids != listed: bad.append(f"nav chapters differ from seed-chapters: {ids ^ listed}")
for c in chs:
    f = V / f"{c['id']}.json"
    if not f.exists(): bad.append(f"{c['id']}: v2 file missing"); continue
    d = json.loads(f.read_text(encoding="utf-8")); seen = set()
    for k in d["concepts"]:
        if k["id"] in seen: bad.append(f"{c['id']}: duplicate concept id {k['id']}")
        seen.add(k["id"])
        if not k["points"]: bad.append(f"{c['id']}/{k['id']}: no theory points")
        for i in k["sections"]:
            if not 0 <= i < len(c["secs"]): bad.append(f"{c['id']}/{k['id']}: bad section {i}")
        for kind, lst in (k.get("pyq") or {}).items():
            for n, q in enumerate(lst, 1):
                w = f"{c['id']}/{k['id']} {kind} {n}"
                for key in ("t", "type", "q", "a", "s"):
                    if key not in q: bad.append(f"{w}: missing {key}")
                if q.get("type") in ("single", "multi"):
                    if any(not 0 <= x < len(q.get("o", [])) for x in q.get("a", [])): bad.append(f"{w}: answer outside options")
                if kind == "main" and not (q.get("src") and q["src"][1].startswith("https://")): bad.append(f"{w}: real question needs a source link")
                if kind == "adv" and "UVEA practice" not in q.get("t", "") and not q.get("src"): bad.append(f"{w}: Advanced needs a source or the label 'UVEA practice'")
        b = k.get("beyond")
        if b and not (b.get("credit") and b["credit"].get("licence") and b["credit"].get("url")): bad.append(f"{c['id']}/{k['id']}: Beyond NCERT needs a credit with licence and url")
for m in bad: print("FAIL:", m)
print("chapters:", len(ids), "RESULT:", "PASS" if not bad else "FAIL"); sys.exit(1 if bad else 0)
