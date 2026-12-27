#!/usr/bin/env python3
"""Builds site/data/ultimate/v2/ (nav.json, search.json, <chapter>.json) for UVEA Ultimate.
Concept = a group of NCERT sections. Curated groups live in tools/ultimate/curated/<chapter>.json
(with exam questions and Beyond NCERT); other chapters use automatic grouping until curated."""
import json, re, html, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
OUT = R / "site/data/ultimate/v2"; OUT.mkdir(parents=True, exist_ok=True)
CH = json.loads((R / "site/data/seed-chapters.json").read_text(encoding="utf-8"))
BRANCH = {"cp": "inorganic", "p11": "inorganic", "p12": "inorganic", "df": "inorganic", "cc": "inorganic"}
CLS = {"cp": "Class 11", "p11": "Class 11", "orm": "Class 12"}
MERGE = re.compile(r"^(table\s|example|intext|exercise|fig\.|summary|added table|master)|intext|\(added table\)|^\W*examples?\b", re.I)
DROP = re.compile(r"assertion|reason practice", re.I)
SUB = str.maketrans("0123456789+-", "₀₁₂₃₄₅₆₇₈₉₊₋"); SUP = str.maketrans("0123456789+-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻")
def plain(s):
    s = re.sub(r"<sub>([0-9+\-]+)</sub>", lambda m: m.group(1).translate(SUB), s or "")
    s = re.sub(r"<sup>([0-9+\-]+)</sup>", lambda m: m.group(1).translate(SUP), s)
    s = re.sub(r"</?(sub|sup|b|i|em|strong|mark|span)[^>]*>", "", s)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]*>", " ", s))).strip()
def clean_title(t):
    t = plain(t); t = re.sub(r"^\d+(\.\d+)*[\.\)]?\s+", "", t); return t
def hook(sec_idx, ch):
    for i in sec_idx:
        for p in ch["secs"][i]["p"]:
            if DROP.search(p["t"]) or "<table" in p["h"]: continue
            body = re.sub(r"(?i)must-know|important term|name\s*/\s*reagent|exception\s*/\s*“not”|key number\s*/\s*order|key point|names\s*/\s*reagents|key numbers\s*&\s*orders", "", plain(p["h"]))
            body = body.strip(" -")
            if len(body) > 40:
                ss = [x for x in re.split(r"(?<=[.!?])\s", body) if len(x) >= 30]
                s = ss[0] if ss else body
                return (s[:150] + "…") if len(s) > 150 else s
    return ""
def auto_groups(ch):
    groups = []
    for i, s in enumerate(ch["secs"]):
        if DROP.search(s["t"]): continue
        if groups and (MERGE.search(plain(s["t"])) or len(s["p"]) == 0):
            groups[-1]["sections"].append(i); continue
        groups.append({"title": clean_title(s["t"]), "sections": [i]})
    merged = []
    for g in groups:
        n = sum(len(ch["secs"][i]["p"]) for i in g["sections"])
        if merged and n < 3: merged[-1]["sections"] += g["sections"]
        else: merged.append(g)
    for k, g in enumerate(merged): g["id"] = f"c{k+1}"
    return merged
BANK = {f.stem: json.loads(f.read_text(encoding="utf-8")) for f in (R / "tools/ultimate/bank").glob("*.json") if f.stem != "review"} if (R / "tools/ultimate/bank").exists() else {}
PUB = {x["id"]: x.get("publish_ok", False) for x in json.loads((R / "tools/ultimate/sources.json").read_text(encoding="utf-8"))["sources"]}
nav = {"physical": [], "organic": [], "inorganic": []}; search = []
for ch in CH:
    cur = R / f"tools/ultimate/curated/{ch['id']}.json"
    curated = cur.exists()
    groups = json.loads(cur.read_text(encoding="utf-8"))["concepts"] if curated else auto_groups(ch)
    out = []
    for g in groups:
        pts = [p["id"] for i in g["sections"] for p in ch["secs"][i]["p"] if not DROP.search(p["t"])]
        c = {"id": g["id"], "title": g["title"], "sections": g["sections"], "points": len(pts), "hook": hook(g["sections"], ch)}
        pq0 = {"main": list((g.get("pyq") or {}).get("main", [])), "adv": list((g.get("pyq") or {}).get("adv", []))}
        for b in BANK.get(ch["id"], []):
            if b.get("concept") != g["id"] or b.get("status") != "verified" or not PUB.get(b.get("source_id"), False): continue
            if any(re.sub(r"\W+", "", plain(x["q"]).lower()) == re.sub(r"\W+", "", plain(b["q"]).lower()) for x in pq0["main"] + pq0["adv"]): continue
            pq0["adv" if b.get("exam") == "JEE Advanced" else "main"].append({"t": b.get("t") or b.get("exam", ""), "hint": b.get("hint", ""), "type": b["type"], "q": b["q"], "o": b["o"], "a": b["a"], "s": b.get("s") or "Answer checked: " + b.get("answer_verified_by", ""), "src": b["src"]})
        if pq0["main"] or pq0["adv"]: c["pyq"] = pq0; g = dict(g, pyq=pq0)
        if g.get("beyond"): c["beyond"] = g["beyond"]
        out.append(c)
        kw = " ".join(plain(p["t"]) for i in g["sections"] for p in ch["secs"][i]["p"])[:600]
        terms = []
        for i in g["sections"]:
            for p in ch["secs"][i]["p"]:
                if DROP.search(p["t"]): continue
                for m in re.finditer(r'<(?:mark|b)[^>]*class="[^"]*(?:m1|m2|nm|hn)[^"]*"[^>]*>(.*?)</(?:mark|b)>|<span class="hn">(.*?)</span>', p["h"], re.S):
                    t = plain(m.group(1) or m.group(2))
                    if 2 < len(t) < 60 and t not in terms: terms.append(t)
        pq = g.get("pyq") or {}
        qs = " ".join(plain(q["q"]) for q in pq.get("main", []) + pq.get("adv", []))
        search.append({"c": ch["id"], "i": c["id"], "t": c["title"], "n": ch["name"], "k": kw, "x": " ".join(terms)[:900], "z": qs[:900], "q": len(pq.get("main", [])) + len(pq.get("adv", []))})
    br = BRANCH.get(ch["id"]) or ch.get("branch") or "organic"
    npyq = sum(len((c.get("pyq") or {}).get("main", [])) + len((c.get("pyq") or {}).get("adv", [])) for c in out)
    nav[br].append({"id": ch["id"], "name": plain(ch["name"]), "cls": CLS.get(ch["id"], ch.get("cls") or ""), "concepts": len(out), "pyq": npyq, "curated": curated})
    (OUT / f"{ch['id']}.json").write_text(json.dumps({"id": ch["id"], "name": plain(ch["name"]), "branch": br, "concepts": out}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
(OUT / "nav.json").write_text(json.dumps(nav, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
(OUT / "search.json").write_text(json.dumps(search, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print({b: (len(v), sum(c["concepts"] for c in v)) for b, v in nav.items()}, "search", len(search))
