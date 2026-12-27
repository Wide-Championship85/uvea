#!/usr/bin/env python3
"""Link collected questions to concepts (tools/ultimate/inbox/*.json -> tools/ultimate/bank/<chapter>.json).

  python3 tools/ultimate/link.py                 link everything in the inbox, all chapters
  python3 tools/ultimate/link.py --chapter amn   only look at concepts of one chapter

Matching = TF-IDF cosine between the question text (stem + options + solution) and each concept's text (title x3,
point titles, key terms, already-linked questions) taken from site/data/ultimate/v2/search.json.
Confident matches go to the bank with "auto": true and a score; weak or ambiguous ones go to
tools/ultimate/bank/review.json so a person decides. Nothing is published here: the build only ships questions
whose status is "verified" and whose source has publish_ok true.
Run `python3 -I tools/build_ultimate_v2.py` first so search.json is current. Standard library only."""
import argparse, json, math, pathlib, re, time
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[2]
HERE = ROOT / "tools/ultimate"
STOP = set("the of and a an in on to is are was for with by as at from that this which what following these those be it its or not no into than then their there has have had can will would one two three four all any each given correct statement statements following value option options number compound compounds reaction mixture which".split())
MIN_SCORE, MIN_MARGIN = 0.10, 0.015


def toks(text):
    out = []
    for w in re.findall(r"[a-z][a-z0-9]{2,}|\d+[a-z]*", re.sub(r"<[^>]+>", " ", text).lower()):
        if w in STOP: continue
        if w.endswith("ies") and len(w) > 5: w = w[:-3] + "y"
        elif w.endswith("s") and not w.endswith("ss") and len(w) > 4: w = w[:-1]
        out.append(w)
    return out


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--chapter")
    a = ap.parse_args()
    search = json.loads((ROOT / "site/data/ultimate/v2/search.json").read_text(encoding="utf-8"))
    docs = []
    for c in search:
        if a.chapter and c["c"] != a.chapter: continue
        bag = Counter(toks(c["t"])) ; bag = Counter({k: v * 3 for k, v in bag.items()})
        bag.update(toks(c.get("k", ""))); bag.update(toks(c.get("x", ""))); bag.update(toks(c.get("z", "")))
        docs.append((c["c"], c["i"], c["t"], bag))
    if not docs: raise SystemExit("no concepts found (run tools/build_ultimate_v2.py first)")
    df = Counter(t for _, _, _, b in docs for t in b)
    N = len(docs)
    idf = {t: math.log((N + 1) / (n + 0.5)) for t, n in df.items()}
    def vec(bag):
        v = {t: (1 + math.log(f)) * idf.get(t, 0) for t, f in bag.items() if t in idf}
        norm = math.sqrt(sum(x * x for x in v.values())) or 1
        return {t: x / norm for t, x in v.items()}
    dv = [(c, i, t, vec(b)) for c, i, t, b in docs]
    bank_dir = HERE / "bank"; bank_dir.mkdir(exist_ok=True)
    review, linked, seen = [], {}, set()
    for f in sorted((HERE / "inbox").glob("*.json")):
        for q in json.loads(f.read_text(encoding="utf-8")).get("candidates", []):
            text = q["q"] + " " + q["q"] + " " + " ".join(q["o"]) + " " + q.get("s", "")
            qv = vec(Counter(toks(text)))
            scored = sorted(((sum(w * d[3].get(t, 0) for t, w in qv.items()), d) for d in dv), key=lambda x: -x[0])
            (s1, d1), (s2, _) = scored[0], scored[1] if len(scored) > 1 else (0, None)
            q = dict(q); q["score"] = round(s1, 3); q["file"] = f.name
            if q["id"] in seen: continue
            seen.add(q["id"])
            if s1 >= MIN_SCORE and s1 - s2 >= MIN_MARGIN:
                q.update({"chapter": d1[0], "concept": d1[1], "concept_title": d1[2], "auto": True})
                linked.setdefault(d1[0], []).append(q)
            else:
                q["best"] = [{"chapter": d[0], "concept": d[1], "title": d[2], "score": round(s, 3)} for s, d in scored[:3]]
                review.append(q)
    for ch, rows in linked.items():
        bf = bank_dir / f"{ch}.json"
        old = json.loads(bf.read_text(encoding="utf-8")) if bf.exists() else []
        have = {r["id"]: r for r in old}
        for r in rows:
            if r["id"] in have:
                for k in ("status", "a", "s", "answer_verified_by", "concept"):  # keep human decisions
                    if k in have[r["id"]] and have[r["id"]].get("status") == "verified": r[k] = have[r["id"]][k]
            have[r["id"]] = r
        bf.write_text(json.dumps(list(have.values()), indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    (bank_dir / "review.json").write_text(json.dumps(review, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"linked {sum(len(v) for v in linked.values())} questions into {len(linked)} chapters; {len(review)} need a human (bank/review.json)")


if __name__ == "__main__":
    main()
