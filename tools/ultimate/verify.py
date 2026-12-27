#!/usr/bin/env python3
"""Mark collected questions as checked (only checked questions are published).

  python3 tools/ultimate/verify.py list [--chapter amn]            show unverified questions with the source's answer
  python3 tools/ultimate/verify.py ok <id> --by "chemistry: reason"  [--answer B]   mark verified (optionally correcting the answer letter)
  python3 tools/ultimate/verify.py drop <id>                        remove a question
  python3 tools/ultimate/verify.py move <id> <chapter> <concept>    link a question from review.json by hand
Rule: the answer must be checked against chemistry or a second source before `ok`. Questions with no answer stay unverified."""
import argparse, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent / "bank"
LET = "ABCD"

def load(): return {f.stem: json.loads(f.read_text(encoding="utf-8")) for f in HERE.glob("*.json")}
def save(ch, rows): (HERE / f"{ch}.json").write_text(json.dumps(rows, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")

ap = argparse.ArgumentParser(); ap.add_argument("cmd"); ap.add_argument("id", nargs="?"); ap.add_argument("rest", nargs="*")
ap.add_argument("--chapter"); ap.add_argument("--by"); ap.add_argument("--answer")
a = ap.parse_args(); data = load()
if a.cmd == "list":
    for ch, rows in data.items():
        if ch == "review" or (a.chapter and ch != a.chapter): continue
        for r in rows:
            if r.get("status") != "verified":
                ans = ",".join(LET[i] for i in r["a"]) if r.get("a") else "NO ANSWER"
                print(f"[{ch}/{r.get('concept')}] {r['id']} {r.get('t','')} source answer: {ans}\n  {r['q'][:200]}")
elif a.cmd == "ok":
    for ch, rows in data.items():
        for r in rows:
            if r["id"] == a.id:
                if not a.by: raise SystemExit("--by is required: say how the answer was checked")
                if a.answer: r["a"] = [LET.index(x) for x in a.answer.upper() if x in LET]
                if not r.get("a"): raise SystemExit("no answer on this question; give --answer")
                r["type"] = "multi" if len(r["a"]) > 1 else "single"
                r["status"] = "verified"; r["answer_verified_by"] = a.by; save(ch, rows); print("verified", a.id); raise SystemExit
    raise SystemExit("id not found")
elif a.cmd == "drop":
    for ch, rows in data.items():
        if any(r["id"] == a.id for r in rows): save(ch, [r for r in rows if r["id"] != a.id]); print("dropped"); raise SystemExit
    raise SystemExit("id not found")
elif a.cmd == "move":
    rev = data.get("review", []); q = next((r for r in rev if r["id"] == a.id), None)
    if not q or len(a.rest) != 2: raise SystemExit("usage: move <id> <chapter> <concept>")
    ch, cid = a.rest; q.update({"chapter": ch, "concept": cid, "auto": False}); save("review", [r for r in rev if r["id"] != a.id]); save(ch, data.get(ch, []) + [q]); print("moved")
