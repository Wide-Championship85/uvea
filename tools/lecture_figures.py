#!/usr/bin/env python3
"""Finds the NCERT figure for every part of every video lecture -> site/data/lectures/figures.json

The player shows that figure first (big for a few seconds, then as a small card you can tap) while the part is taught.
A figure is attached when
  1. the words of the part (narration, caption, text written on the board) mention "Fig. 6.1", "Figure 8.5", "Table 6.3",
     "Example 6.2" or "Problem 8.20" and a matching NCERT crop exists in site/assets/images/ncert-images/, or
  2. it is listed by hand in MANUAL below (for mechanisms and schemes that have no figure number).
Run after adding or changing lectures:  python3 tools/lecture_figures.py        (check only: --check)
"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import make_lecture_audio as L

IMG = os.path.join(L.SITE, "assets", "images", "ncert-images")
OUT = os.path.join(L.SITE, "data", "lectures", "figures.json")
HAVE = {f[:-4] for f in os.listdir(IMG) if f.endswith(".png")}

# (kind, a, b) -> candidate image names, per chapter prefix
def candidates(ch, kind, a, b):
    ab = f"{a}{b}"
    if ch == "p12":
        return [f"p12-f{b}"] if kind == "fig" and a == "7" and b.isdigit() and 1 <= int(b) <= 9 else []
    names = {"fig": [f"{ch}-fig{ab}", f"{ch}-fig{ab}a", f"{ch}-fig{ab}b"],
             "table": [f"{ch}-t{ab}", f"{ch}-table{ab}"],
             "example": [f"{ch}-ex{ab}"], "problem": [f"{ch}-ex{ab}"]}
    return names.get(kind, [])

REF = re.compile(r"\b(Fig(?:ure)?s?\.?|Table|Example|Problem)\s*(\d+)\.(\d+)", re.I)
KIND = {"fig": "fig", "table": "table", "example": "example", "problem": "problem"}

# by hand: chapter -> lecture -> part (1-based) -> [(image, label)]
MANUAL = {
 "hal": {
  1: {2: [("hal-hybrid", "sp³ vs sp² carbon")], 6: [("hal-class-num", "Mono, di, poly halo compounds")], 8: [("hal-class-sp3", "1°, 2°, 3° alkyl halides")],
      9: [("hal-allyl", "Allylic halide")], 10: [("hal-benzyl", "Benzylic halides")], 11: [("hal-vinyl", "Vinylic halide")], 12: [("hal-aryl", "Aryl halide")]},
  2: {1: [("hal-nomen-eg", "Naming examples")], 3: [("hal-gem-vic", "gem and vic dihalides")], 4: [("hal-t61", "NCERT Table 6.1")], 5: [("hal-t61", "NCERT Table 6.1")],
      7: [("hal-ex62", "NCERT Example 6.2")]},
  3: {1: [("hal-cx-polar", "Polar C–X bond"), ("hal-t62", "NCERT Table 6.2")], 2: [("hal-prep-alc", "From alcohols")],
      4: [("hal-radical", "Free radical halogenation"), ("hal-alkene-hx", "Alkene + HX"), ("hal-propene-hi", "Markovnikov addition"), ("hal-alkene-x2", "Alkene + X₂")],
      5: [("hal-finkelstein", "Finkelstein reaction"), ("hal-swarts", "Swarts reaction")],
      6: [("hal-ar-halogen", "Halogenation of arene"), ("hal-ar-iodo", "Iodoarene from diazonium"), ("hal-sandmeyer", "Sandmeyer reaction")],
      7: [("hal-ex64", "NCERT Example 6.4"), ("hal-iq65", "NCERT Intext 6.5")]},
  4: {3: [("hal-bp-isomers", "Branching and b.p."), ("hal-dihalo-bp", "Dihalobenzene b.p. and m.p.")], 4: [("hal-t63", "NCERT Table 6.3")]},
  5: {1: [("hal-nu", "Nucleophilic substitution"), ("hal-t64", "NCERT Table 6.4")], 3: [("hal-sn2-mech", "SN2 mechanism"), ("hal-fig62", "NCERT Fig. 6.2")],
      5: [("hal-sn1-mech", "SN1 mechanism"), ("hal-order", "SN1 and SN2 reactivity order")], 6: [("hal-ex66", "NCERT Example 6.6")]},
  6: {2: [("hal-fig64", "NCERT Fig. 6.4"), ("hal-fig67", "NCERT Fig. 6.7")], 3: [("hal-fig65", "NCERT Fig. 6.5"), ("hal-fig66", "NCERT Fig. 6.6")], 4: [("hal-retention", "Retention of configuration")],
      5: [("hal-sn2-octane", "SN2: inversion"), ("hal-sn1-race", "SN1: racemisation"), ("hal-three-outcomes", "Three possible outcomes")]},
  7: {1: [("hal-elim", "β-elimination")], 2: [("hal-zaitsev", "Zaitsev rule")], 3: [("hal-elim-vs-sub", "Elimination vs substitution")],
      4: [("hal-grignard", "Grignard reagent"), ("hal-grignard-bond", "Polarity of R–Mg–X"), ("hal-grignard-water", "Grignard + water")], 5: [("hal-wurtz", "Wurtz reaction")]},
  8: {1: [("hal-ar-es-res", "Resonance in chlorobenzene"), ("hal-ar-resonance", "Resonance structures")], 2: [("hal-dow", "Dow process"), ("hal-nitro-eg", "–NO₂ makes substitution easier"), ("hal-tnt-cl", "2,4,6-trinitrochlorobenzene"), ("hal-snar-mech", "Addition–elimination mechanism")],
      3: [("hal-ex69", "NCERT Example 6.9")], 4: [("hal-halogenation", "Halogenation"), ("hal-nitration", "Nitration"), ("hal-sulph", "Sulphonation"), ("hal-fc", "Friedel–Crafts")],
      5: [("hal-wf", "Wurtz–Fittig reaction"), ("hal-fittig", "Fittig reaction")]},
  9: {1: [("hal-chloroform-ox", "Chloroform + air and light → phosgene")], 3: [("hal-ddt", "DDT")]},
 },
 "pur": {
  3: {3: [("pur-rf", "Rf value")]},
  4: {1: [("pur-rxn_ch", "Tests for C and H")], 2: [("pur-rxn_fusion", "Sodium fusion")], 3: [("pur-rxn_n", "Prussian blue test")], 5: [("pur-rxn_p", "Phosphorus test")]},
 },
 "amn": {1: {1: [("amn-fig91", "NCERT Fig. 9.1")], 2: [("amn-classif", "1°, 2°, 3° amines")], 3: [("amn-table91", "NCERT Table 9.1")]}},
}

def label(kind, a, b):
    return {"fig": "NCERT Fig.", "table": "NCERT Table", "example": "NCERT Example", "problem": "NCERT Problem"}[kind] + f" {a}.{b}"

def main():
    man = json.load(open(L.MANIFEST, encoding="utf-8"))
    out, missing = {}, []
    for ch, d in man.items():
        for e in d["lectures"]:
            src = open(os.path.normpath(os.path.join(L.SITE, "pages", e["file"])), encoding="utf-8").read()
            cams = L.cam_cues(src)
            narr = L.narration_cues(src)
            parts = {}
            for i, (t, cap) in enumerate(cams):
                end = cams[i + 1][0] if i + 1 < len(cams) else 1e9
                text = " ".join([cap, narr[i] if i < len(narr) else "", L.board_text(src, t, end)])
                got = []
                for m in REF.finditer(text):
                    kind = KIND[re.sub(r"[^a-z]", "", m.group(1).lower())[:3] == "fig" and "fig" or re.sub(r"[^a-z]", "", m.group(1).lower())]
                    found = [c for c in candidates(ch, kind, m.group(2), m.group(3)) if c in HAVE]
                    if found:
                        for c in found:
                            if not any(g["img"] == c for g in got):
                                got.append({"img": c, "cap": label(kind, m.group(2), m.group(3)) + (f" ({c[-1]})" if c[-1] in "ab" and c[-2].isdigit() and len(found) > 1 else "")})
                    elif kind == "fig":
                        missing.append(f"{ch} lecture {e['n']} part {i + 1}: {label(kind, m.group(2), m.group(3))} has no crop")
                for img, cap in MANUAL.get(ch, {}).get(e["n"], {}).get(i + 1, []):
                    if img not in HAVE:
                        missing.append(f"MANUAL {ch} {e['n']}.{i + 1}: image {img} not found")
                    elif not any(g["img"] == img for g in got):
                        got.append({"img": img, "cap": cap})
                if got:
                    parts[str(i + 1)] = got[:5]
            if parts:
                out[f"{ch}:{e['n']}"] = parts
    n = sum(len(v) for v in out.values())
    if "--check" not in sys.argv:
        L.save_json(OUT, out, indent=1)
    print(f"{len(out)} lectures, {n} parts have an NCERT figure")
    for m in missing:
        print("  note:", m)
    return 0

if __name__ == "__main__":
    sys.exit(main())
