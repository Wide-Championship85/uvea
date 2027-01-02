#!/usr/bin/env python3
"""Checks the UVEA video lectures (site/data/lectures/manifest.json + site/lectures/<chapter>/lecture-N.js).
Each lecture file is run in node against a stub of the whiteboard API: it must register, its camera cues must be in time order inside the
duration, every drawing call must use a function the player has, and nothing may be drawn after the end. Voice files named in the manifest must exist.
Prints RESULT: PASS or FAIL. See docs/sop/11-video-lectures.md."""
import json, os, subprocess, sys, tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
JS = r'''
const fs=require('fs');const file=process.argv[2];let lec=null;global.registerLecture=o=>{lec=o};
eval(fs.readFileSync(file,'utf8'));
const out={errors:[],warn:[]};
if(!lec){out.errors.push('registerLecture was not called');console.log(JSON.stringify(out));process.exit(0)}
const names=['handCurve','handLine','handDoubleLine','handArrow','handBenzene','handCyclohexane','handCyclohexene','handCircle','handHighlight','handBox','handText'];
let calls=0,late=0,last=0;const api={};
names.forEach(n=>api[n]=function(){calls++;const a=[...arguments];let s,d;
 if(n==='handText'){s=a[3];d=a[4]}else if(n==='handHighlight'){s=a[3];d=a[4]}else if(n==='handBenzene'||n==='handCyclohexane'){s=a[3];d=a[4]}else if(n==='handCyclohexene'){s=a[4];d=a[5]}else if(n==='handCircle'){s=a[4];d=a[5]}else if(n==='handCurve'){s=a[6];d=a[7]}else if(n==='handBox'){s=a[4];d=a[5]}else{s=a[4];d=a[5]}
 if(typeof s!=='number'||typeof d!=='number'||!(d>0))out.errors.push(n+' has a bad start or duration');else{last=Math.max(last,s+d);if(s+d>lec.totalDuration+1)late++}});
try{lec.build(api)}catch(e){out.errors.push('build() failed: '+e.message)}
const c=lec.camCues||[];
if(!c.length)out.errors.push('no camera cues');
for(let i=1;i<c.length;i++)if(!(c[i].t>c[i-1].t))out.errors.push('camera cues not in time order at '+i);
if(c.length&&c[0].t!==0)out.errors.push('first camera cue must start at 0');
if(c.length&&c[c.length-1].t>=lec.totalDuration)out.errors.push('last camera cue is after the end');
if(late)out.errors.push(late+' drawings finish after totalDuration');
if(!c.every(x=>x.caption&&x.w>0&&x.h>0))out.errors.push('a camera cue has no caption or size');
out.cues=c.map(x=>x.t);out.title=lec.title;out.total=lec.totalDuration;out.calls=calls;console.log(JSON.stringify(out));
'''
def main():
    bad = []
    mp = R + "site/data/lectures/manifest.json"
    if not os.path.exists(mp): print("no manifest"); print("RESULT: FAIL"); sys.exit(1)
    man = json.load(open(mp, encoding="utf-8"))
    seed = {c["id"] for c in json.load(open(R + "site/data/seed-chapters.json", encoding="utf-8"))}
    n_ok = 0
    tf = tempfile.NamedTemporaryFile("w", suffix=".js", delete=False); tf.write(JS); tf.close()
    for ch, m in man.items():
        if ch not in seed: bad.append(f"{ch}: not a chapter id")
        ns = [L["n"] for L in m["lectures"]]
        if ns != list(range(1, len(ns) + 1)): bad.append(f"{ch}: lecture numbers must be 1..N in order")
        for L in m["lectures"]:
            f = os.path.normpath(R + "site/pages/" + L["file"])
            if not os.path.exists(f): bad.append(f"{ch} lecture {L['n']}: file missing {L['file']}"); continue
            r = subprocess.run(["node", tf.name, f], capture_output=True, text=True)
            if r.returncode != 0: bad.append(f"{ch} lecture {L['n']}: script error {r.stderr.strip()[-160:]}"); continue
            o = json.loads(r.stdout)
            for e in o["errors"]: bad.append(f"{ch} lecture {L['n']}: {e}")
            if not o["errors"]:
                if f"Lecture {L['n']}:" not in o["title"]: bad.append(f"{ch} lecture {L['n']}: title in the file says '{o['title']}'")
                sec = L.get("sections")
                if not sec: bad.append(f"{ch} lecture {L['n']}: no sections in the manifest (run python3 tools/lecture_sections.py)")
                elif [x["t"] for x in sec] != o["cues"] or not all(x.get("title") for x in sec): bad.append(f"{ch} lecture {L['n']}: sections in the manifest do not match the camera cues (run python3 tools/lecture_sections.py)")
                if o["total"] != L["duration"]: bad.append(f"{ch} lecture {L['n']}: duration in manifest ({L['duration']}) differs from the file ({o['total']})")
                n_ok += 1
            if L.get("audio") and not os.path.exists(R + "site/" + L["audio"].lstrip("./")): bad.append(f"{ch} lecture {L['n']}: voice file missing {L['audio']}")
            for cue_i, cue_path in enumerate(L.get("cueAudio", []), 1):
                if cue_path and not os.path.exists(R + "site/" + cue_path.lstrip("./")): bad.append(f"{ch} lecture {L['n']}: cue {cue_i} voice file missing {cue_path}")
    os.unlink(tf.name)
    for b in bad: print("PROBLEM:", b)
    print(f"{n_ok} lectures checked")
    print("RESULT:", "FAIL (%d)" % len(bad) if bad else "PASS")
    sys.exit(1 if bad else 0)
if __name__ == "__main__": main()
