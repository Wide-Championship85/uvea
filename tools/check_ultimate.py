#!/usr/bin/env python3
"""Checks every UVEA Ultimate concept book in site/data/ultimate/. Prints RESULT: PASS or FAIL.
Rules: index lists each book; each book has left/beyond/problems; every problem has an answer that exists;
real exam problems carry a label and a source link; Beyond NCERT text carries a credit with a licence."""
import json, sys, pathlib
D = pathlib.Path(__file__).resolve().parent.parent / "site" / "data" / "ultimate"
bad = []
def fail(m): bad.append(m)
idx = json.loads((D / "index.json").read_text(encoding="utf-8"))
ids = [b["id"] for b in idx["books"]]
for f in sorted(D.glob("*.json")):
    if f.name == "index.json": continue
    if f.stem not in ids: fail(f"{f.name}: not listed in index.json")
for i in ids:
    p = D / f"{i}.json"
    if not p.exists(): fail(f"{i}: file missing"); continue
    b = json.loads(p.read_text(encoding="utf-8"))
    for k in ("title", "left", "beyond", "problems"):
        if not b.get(k): fail(f"{i}: missing {k}")
    if "Licence" not in b.get("beyond", "") and "License" not in b.get("beyond", ""):
        fail(f"{i}: Beyond NCERT has no licence credit")
    for kind, lst in b.get("problems", {}).items():
        for n, q in enumerate(lst, 1):
            w = f"{i} {kind} {n}"
            for k in ("t", "type", "q", "a", "s"):
                if k not in q: fail(f"{w}: missing {k}")
            t = q.get("type")
            if t in ("single", "multi"):
                o = q.get("o", [])
                if len(o) < 2 or any(not (0 <= x < len(o)) for x in q["a"]): fail(f"{w}: answer index outside options")
                if t == "single" and len(q["a"]) != 1: fail(f"{w}: single needs one answer")
            elif t == "int":
                if not isinstance(q.get("a"), int): fail(f"{w}: integer answer needed")
            else: fail(f"{w}: unknown type {t}")
            if kind == "main" and not (q.get("src") and q["src"][1].startswith("https://")): fail(f"{w}: real exam problem needs a source link")
            if kind == "adv" and "UVEA practice" not in q.get("t", "") and not q.get("src"): fail(f"{w}: Advanced problem needs a source or the label 'UVEA practice'")
print("books:", len(ids))
for m in bad: print("FAIL:", m)
print("RESULT:", "PASS" if not bad else "FAIL"); sys.exit(1 if bad else 0)
