#!/usr/bin/env python3
"""Builds a UVEA video lecture (site/lectures/<ch>/lecture-N.js) AND the narration script for recording its voice from ONE spec,
so the writing on the board and the words in the voice are timed together. See docs/sop/11-video-lectures.md.

A spec (see tools/lectures/amn_1.py) is a list of scenes. A scene has a camera box (cx, cy, w, h, caption) and steps.
A step = one spoken sentence ("say") + the things drawn while it is spoken ("draw").
Draw items: ("T",x,y,html,opts) text | ("L",x1,y1,x2,y2,opts) line | ("A",x1,y1,x2,y2,opts) arrow | ("H",x,y,w,color) highlighter
            ("C",cx,cy,rx,ry,opts) circle | ("B",x,y,w,h,opts) box | ("BZ",cx,cy,r) benzene ring | ("DL",...) double line
Speech speed is 2.3 words a second plus a short pause per sentence; after recording the voice, re-time with the player's sync tool."""
import json, re, sys

WPS, PAUSE = 2.3, 0.55
FN = {"T": "handText", "L": "handLine", "A": "handArrow", "H": "handHighlight", "C": "handCircle", "B": "handBox", "BZ": "handBenzene", "DL": "handDoubleLine"}


def plain(h): return re.sub(r"<[^>]+>", "", h)


def say_time(s): return max(1.6, len(s.split()) / WPS + PAUSE)


def jsval(v):
    return json.dumps(v, ensure_ascii=False)


def opts_js(o):
    if not o: return ""
    parts = []
    for k, v in o.items():
        parts.append(f"{k}: {jsval(v)}")
    return ", { " + ", ".join(parts) + " }"


def dur_for(it):
    k = it[0]
    if k == "T": return min(4.2, max(0.7, len(plain(it[3])) / 15.0))
    if k in ("L",): return 0.5
    if k in ("A", "DL"): return 0.9
    if k == "H": return 0.8
    if k == "C": return 0.8
    if k == "B": return 1.2
    if k == "BZ": return 1.8
    return 1.0


def fmt_item(it, s, d):
    k = it[0]
    a = it[1:]
    if k == "T":
        x, y, html, o = a[0], a[1], a[2], (a[3] if len(a) > 3 else {})
        return f"handText({x}, {y}, {jsval(html)}, {s:.1f}, {d:.1f}{opts_js(o)});"
    if k in ("L", "A", "DL"):
        x1, y1, x2, y2 = a[:4]; o = a[4] if len(a) > 4 else {}
        return f"{FN[k]}({x1}, {y1}, {x2}, {y2}, {s:.1f}, {d:.1f}{opts_js(o)});"
    if k == "H":
        x, y, w = a[:3]; col = a[3] if len(a) > 3 else "#fde047"
        return f"handHighlight({x}, {y}, {w}, {s:.1f}, {d:.1f}, {jsval(col)});"
    if k == "C":
        cx, cy, rx, ry = a[:4]; o = a[4] if len(a) > 4 else {}
        return f"handCircle({cx}, {cy}, {rx}, {ry}, {s:.1f}, {d:.1f}{opts_js(o)});"
    if k == "B":
        x, y, w, h = a[:4]; o = a[4] if len(a) > 4 else {}
        return f"handBox({x}, {y}, {w}, {h}, {s:.1f}, {d:.1f}{opts_js(o)});"
    if k == "BZ":
        cx, cy, r = a[:3]
        return f"handBenzene({cx}, {cy}, {r}, {s:.1f}, {d:.1f});"
    raise ValueError(k)


def build(title, scenes, outjs, outmd):
    t = 0.0; cams = []; body = []; narr = []; used = set()
    for si, sc in enumerate(scenes):
        cx, cy, w, h = sc["cam"]
        cams.append(f'    {{ t: {t:.0f}, cx: {cx}, cy: {cy}, w: {w}, h: {h}, caption: {jsval(sc["caption"])} }}')
        body.append(f"    // === SCENE {si + 1}: {sc['name']} ===")
        narr.append(f"## Part {si + 1}: {sc['name']}  (starts at {int(t)//60}:{int(t)%60:02d})\n")
        cur = t + 0.3
        for st in sc["steps"]:
            T = say_time(st["say"]) if st.get("say") else 1.5
            items = st.get("draw", [])
            n = len(items)
            for i, it in enumerate(items):
                d = dur_for(it)
                s0 = cur + (i * (T * 0.7) / max(n, 1))
                body.append("    " + fmt_item(it, s0, d))
                used.add(FN[it[0]])
            if st.get("say"): narr.append(st["say"] + "\n")
            cur += T
        t = max(cur + 0.6, t + 20)
        narr.append("")
    total = int(t + 4)
    js = ["registerLecture({", f"  title: {jsval(title)},", '  audioSrc: "",', f"  totalDuration: {total},", "  camCues: [", ",\n".join(cams), "  ],",
          "  build({ handLine, handDoubleLine, handArrow, handBenzene, handCircle, handHighlight, handBox, handText }) {", *body, "  }", "});", ""]
    open(outjs, "w", encoding="utf-8").write("\n".join(js))
    open(outmd, "w", encoding="utf-8").write(f"# {title}: narration script\n\nRead each part at a calm speed. Speed assumed by the board timing: about 2.3 words a second. "
                                              f"After recording, open the lecture with `&sync=1`, play the voice and press M at the start of each part, then re-time the file.\n\n" + "\n".join(narr))
    return total


if __name__ == "__main__":
    print(__doc__)
