#!/usr/bin/env python3
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from gen import build
B, R, G = "#185a94", "#b8252a", "#1d6f42"
def t(x, y, h, **o): return ("T", x, y, h, o)
S = []
# Scene 1: why amines matter + structure (world x 0-1600)
S.append(dict(name="Amines: where, and what they look like", caption="Amines are derivatives of ammonia: replace H by alkyl or aryl groups. They occur in proteins, vitamins, alkaloids and hormones, and are used in medicines and dyes.", cam=(800, 400, 1100, 620), steps=[
 dict(say="Welcome to Unit 9, Amines. Amines can be thought of as derivatives of ammonia, where one, two or all three hydrogens are replaced by alkyl or aryl groups.",
  draw=[("H", 460, 175, 640), t(800, 145, "9. Amines", size=46, title=True, align="center"), t(800, 215, "NH<sub>3</sub>  →  replace H by R / Ar", size=30, color=B, align="center", weight=700)]),
 dict(say="Nature is full of them. Proteins, vitamins, alkaloids and hormones all contain amino groups, and so do many medicines, dyes and polymers like nylon.",
  draw=[t(380, 290, "Found in: proteins, vitamins, alkaloids, hormones", size=27), t(380, 340, "Used in: medicines, dyes, nylon-6,6", size=27)]),
 dict(say="Structurally, the nitrogen in an amine is sp3 hybridised. Three sp3 orbitals form bonds, and the fourth holds a lone pair of electrons.",
  draw=[t(380, 420, "Structure of amine:  N is <b>sp<sup>3</sup></b>", size=28, color=G, weight=700), t(380, 470, "3 sp<sup>3</sup> orbitals → 3 bonds;  4th holds the <b>lone pair</b>", size=27)]),
 dict(say="So the shape is pyramidal, and because the lone pair repels the bond pairs more strongly, the angle is a little less than 109.5 degrees. In trimethylamine, the C N C angle is 108 degrees.",
  draw=[t(380, 540, "Pyramidal shape;  C–N–C angle in (CH<sub>3</sub>)<sub>3</sub>N = <b>108°</b>", size=27), ("C", 897, 556, 44, 26, {"color": R, "width": 3}), t(380, 590, "lone pair repels more  →  angle &lt; 109.5°", size=26, color=R)]),
]))
# Scene 2: classification
S.append(dict(name="Classification: primary, secondary, tertiary", caption="Classify by number of H replaced: 1 H → primary (1°), 2 H → secondary (2°), 3 H → tertiary (3°). Simple = same groups, mixed = different groups.", cam=(2900, 390, 1300, 650), steps=[
 dict(say="Amines are classified by how many hydrogens of ammonia are replaced.",
  draw=[("H", 2200, 175, 900), t(2650, 145, "9.2 Classification", size=44, title=True, align="center")]),
 dict(say="Replace one hydrogen and you get a primary amine, for example methylamine, written CH3 NH2. It has the NH2 group.",
  draw=[t(2200, 275, "1° : R–NH<sub>2</sub>", size=30, color=B, weight=700), t(2200, 325, "e.g. CH<sub>3</sub>NH<sub>2</sub>", size=27)]),
 dict(say="Replace two and you get a secondary amine, like dimethylamine. It has the NH group, an imino group.",
  draw=[t(2200, 400, "2° : R<sub>2</sub>NH", size=30, color=B, weight=700), t(2200, 450, "e.g. (CH<sub>3</sub>)<sub>2</sub>NH", size=27)]),
 dict(say="Replace all three and you get a tertiary amine, like trimethylamine, with no N H bond at all.",
  draw=[t(2200, 525, "3° : R<sub>3</sub>N", size=30, color=B, weight=700), t(2200, 575, "e.g. (CH<sub>3</sub>)<sub>3</sub>N", size=27)]),
 dict(say="If all the groups are the same it is a simple amine, like diethylamine. If they differ, as in ethylmethylamine, it is a mixed amine.",
  draw=[t(2900, 400, "Same groups → <b>simple</b>", size=26, color=G), t(2900, 450, "(C<sub>2</sub>H<sub>5</sub>)<sub>2</sub>NH", size=26), t(2900, 525, "Different groups → <b>mixed</b>", size=26, color=G), t(2900, 575, "C<sub>2</sub>H<sub>5</sub>NHCH<sub>3</sub>", size=26)]),
]))
# Scene 3: nomenclature
S.append(dict(name="Nomenclature", caption="Common: alkyl + amine, one word. IUPAC: alkanamine (drop the e of alkane, add amine). Substituents on N get the locant N.", cam=(4680, 410, 1250, 700), steps=[
 dict(say="Now nomenclature. In the common system, name the alkyl groups and add amine, all as one word. So CH3 NH2 is methylamine, and the same pattern gives ethylamine and propylamine.",
  draw=[("H", 4150, 175, 900), t(4600, 145, "9.3 Nomenclature", size=44, title=True, align="center"), t(4120, 280, "Common: alkyl + <b>amine</b> (one word)", size=28, color=B, weight=700)]),
 dict(say="In the IUPAC system, the e of alkane is replaced by amine. So CH3 CH2 NH2 is ethanamine, and CH3 CH2 CH2 NH2 is propan-1-amine.",
  draw=[t(4120, 350, "IUPAC: alkane – e + <b>amine</b>", size=28, color=B, weight=700), t(4120, 400, "CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub> → ethanamine", size=27), t(4120, 450, "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>NH<sub>2</sub> → propan-1-amine", size=27)]),
 dict(say="When the NH2 group is on the second carbon, the name is propan-2-amine, the common name being isopropylamine.",
  draw=[t(4120, 520, "(CH<sub>3</sub>)<sub>2</sub>CHNH<sub>2</sub> → propan-2-amine (isopropylamine)", size=27)]),
 dict(say="For secondary and tertiary amines, the largest group is the parent, and the other groups are shown with the locant capital N. So CH3 NH C2 H5 is N-methylethanamine, and the tertiary one is N, N-dimethylmethanamine.",
  draw=[t(4120, 600, "Largest R = parent; other groups get locant <b>N</b>", size=27, color=R, weight=700), t(4120, 650, "N-methylethanamine;  N,N-dimethylmethanamine", size=27)]),
]))
# Scene 4: aryl amines and diamines
S.append(dict(name="Arylamines, diamines and the naming trap", caption="Aniline = C6H5NH2 (benzenamine). Diamines: ethane-1,2-diamine keeps the e. N,N-dimethylaniline is a tertiary arylamine.", cam=(900, 1040, 1100, 620), steps=[
 dict(say="For aromatic amines, the simplest is aniline, the benzene ring with an NH2 group. Its IUPAC name is benzenamine.",
  draw=[("H", 350, 905, 900), t(800, 875, "Arylamines & diamines", size=44, title=True, align="center"), ("BZ", 520, 1040, 50), ("L", 558, 1018, 610, 995, {"color": G, "width": 3}), t(620, 965, "NH<sub>2</sub>", size=26, color=G, weight=700), t(520, 1120, "Aniline = benzenamine", size=26, align="center")]),
 dict(say="With a methyl on the ring next to the amino group, it is o-toluidine, or 2-methylaniline. A tertiary arylamine, N, N-dimethylaniline, has two methyl groups on nitrogen.",
  draw=[t(800, 1000, "o-toluidine = 2-methylaniline", size=26), t(800, 1050, "C<sub>6</sub>H<sub>5</sub>N(CH<sub>3</sub>)<sub>2</sub> = N,N-dimethylaniline", size=26)]),
 dict(say="For diamines, the e of the alkane is kept, as in ethane-1,2-diamine and hexane-1,6-diamine, the monomer of nylon-6,6.",
  draw=[t(800, 1130, "Diamines keep the <b>e</b>:  ethane-1,2-diamine", size=27, color=R, weight=700), t(800, 1180, "hexane-1,6-diamine (hexamethylenediamine)", size=26)]),
]))
# Scene 5: intext questions
S.append(dict(name="Intext questions and isomers of C4H11N", caption="Classify: 1-naphthylamine (1°), N,N-dimethyl-1-naphthylamine (3°), (C2H5)2CHNH2 (1°), (C2H5)2NH (2°). C4H11N has 8 isomers: 4 primary, 3 secondary, 1 tertiary.", cam=(2850, 1080, 1300, 650), steps=[
 dict(say="Let us classify some amines. 1-naphthylamine is primary. N, N-dimethyl-1-naphthylamine is tertiary.",
  draw=[("H", 2200, 905, 900), t(2650, 875, "Intext 9.1 and 9.2", size=44, title=True, align="center"), t(2180, 990, "1-naphthylamine → <b>1°</b>", size=27), t(2180, 1040, "N,N-dimethyl-1-naphthylamine → <b>3°</b>", size=27)]),
 dict(say="Watch the trap: in (C2H5)2CH NH2 the carbon is secondary, but nitrogen itself has only one carbon attached, so the amine is primary. (C2H5)2NH is secondary.",
  draw=[t(2180, 1110, "(C<sub>2</sub>H<sub>5</sub>)<sub>2</sub>CHNH<sub>2</sub> → <b>1°</b> (N has one C)", size=27, color=R), t(2180, 1160, "(C<sub>2</sub>H<sub>5</sub>)<sub>2</sub>NH → <b>2°</b>", size=27)]),
 dict(say="Finally, C4 H11 N has eight isomers: four primary, three secondary and one tertiary. They arise by chain, position, metamerism and functional isomerism.",
  draw=[t(2180, 1260, "C<sub>4</sub>H<sub>11</sub>N → <b>8 isomers</b>:  4 primary, 3 secondary, 1 tertiary", size=27, color=G, weight=700), ("B", 2170, 1252, 1050, 66, {"color": G, "width": 3})]),
]))
if __name__ == "__main__":
    root = os.path.join(os.path.dirname(__file__), "..", "..")
    d = os.path.join(root, "site", "lectures", "amn"); os.makedirs(d, exist_ok=True)
    print(build("Unit 9 — Lecture 1: Structure, Classification & Nomenclature of Amines", S, os.path.join(d, "lecture-1.js"), os.path.join(d, "lecture-1.narration.md")))
