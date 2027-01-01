#!/usr/bin/env python3
"""Writes the 'sections' list of every lecture into site/data/lectures/manifest.json.
A section = one camera cue of the lecture file. Its name is, in this order: `title` on the cue (optional), the first board heading
(handText with title:true) drawn inside that cue's time window, or the start of the cue's caption. The player shows these as the lecture
outline (progress bar, section label, and the lecture / section list). Run after adding or changing a lecture, then run check_lectures.py."""
import json, os, re, subprocess, sys, tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
JS = r'''
const fs=require('fs');let lec=null;global.registerLecture=o=>{lec=o};eval(fs.readFileSync(process.argv[2],'utf8'));
const heads=[];const api={};
['handLine','handDoubleLine','handArrow','handBenzene','handCyclohexane','handCyclohexene','handCircle','handHighlight','handBox'].forEach(n=>api[n]=()=>{});
api.handText=(x,y,html,s,d,o)=>{if(o&&o.title)heads.push([s,html])};
lec.build(api);
console.log(JSON.stringify({cues:lec.camCues,heads}));
'''
def clean(h):
    h = re.sub(r"<[^>]+>", "", h).replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
    return re.sub(r"\s+", " ", h).strip()
def short(c):
    c = re.sub(r"\s+", " ", c).strip()
    c = re.split(r"(?<!\d)\.(?!\d)|[;:]", c)[0].strip()
    return c if len(c) <= 60 else c[:57].rsplit(" ", 1)[0] + "…"
def sections_for(path):
    tf = tempfile.NamedTemporaryFile("w", suffix=".js", delete=False); tf.write(JS); tf.close()
    r = subprocess.run(["node", tf.name, path], capture_output=True, text=True); os.unlink(tf.name)
    if r.returncode: raise SystemExit(f"node failed on {path}: {r.stderr[-200:]}")
    o = json.loads(r.stdout); cues = o["cues"]; out = []
    for i, c in enumerate(cues):
        end = cues[i + 1]["t"] if i + 1 < len(cues) else 1e9
        h = [clean(x[1]) for x in o["heads"] if c["t"] <= x[0] < end + 0.01]
        title = c.get("title") or (h[0] if h else short(c["caption"]))
        out.append({"t": c["t"], "title": title, "src": "cue" if c.get("title") else ("heading" if h else "caption")})
    return out
# names for sections whose board has no heading and whose caption does not make a good name: (chapter, lecture, start second)
OVERRIDES = {
    ("hal", 1, 10): "Haloalkanes and haloarenes", ("hal", 1, 24): "Uses of halogen compounds", ("hal", 1, 52): "Trap: chloroquine vs chloramphenicol",
    ("hal", 1, 76): "Mono-, di- and trihalo compounds", ("hal", 2, 24): "Benzene derivatives", ("hal", 2, 106): "Table 6.1 (part 2): common vs IUPAC",
    ("hal", 3, 84): "Trap: why phenols cannot be used", ("hal", 5, 152): "SN2 reactivity: steric hindrance",
    ("bm", 2, 99): "Sucrose (α-1,2 link)", ("bm", 2, 114): "Maltose (α-1,4 link)", ("bm", 2, 126): "Lactose (β-1,4 link)",
    ("bm", 3, 144): "Amino acid and zwitter ion", ("bm", 5, 92): "Ribose and deoxyribose",
}
def main():
    mp = R + "site/data/lectures/manifest.json"
    man = json.load(open(mp, encoding="utf-8")); fallback = []
    for ch, m in man.items():
        for L in m["lectures"]:
            secs = sections_for(os.path.normpath(R + "site/pages/" + L["file"]))
            for s in secs:
                s["title"] = s["title"].rstrip(": ")
                if (ch, L["n"], s["t"]) in OVERRIDES: s["title"] = OVERRIDES[(ch, L["n"], s["t"])]; s["src"] = "cue"
                if s.pop("src") == "caption": fallback.append(f"{ch} lecture {L['n']} at {s['t']}s: {s['title']}")
            L["sections"] = secs
    json.dump(man, open(mp, "w", encoding="utf-8"), indent=2, ensure_ascii=False); open(mp, "a").write("\n")
    print("sections written for", sum(len(m["lectures"]) for m in man.values()), "lectures")
    for f in fallback: print("  name taken from caption (add title:'..' to the cue to rename):", f)
if __name__ == "__main__": main()
