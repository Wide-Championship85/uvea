/*
NARRATION SCRIPT — Unit 10 — Lecture 1: Carbohydrates I — Classification, Glucose Structure & Proofs
Cue 1 (0 s):
Welcome to Unit 10, Biomolecules. A living system grows, sustains, and reproduces itself, even though it is made of non-living atoms and molecules. Biochemistry is the study of what goes on chemically inside living systems. Complex biomolecules like carbohydrates, proteins, nucleic acids, and lipids interact to drive life, along with vitamins and mineral salts. Section 10.1 covers carbohydrates, mainly produced by plants, such as cane sugar, glucose, and starch. Most follow the formula C x H 2 O whole y, meaning hydrates of carbon, like glucose C 6 H 12 O 6. Watch two classic exam traps: acetic acid fits C 2 H 2 O whole 2 but is not a carbohydrate, while rhamnose C 6 H 12 O 5 is a carbohydrate that does not fit! Chemically, carbohydrates are optically active polyhydroxy aldehydes or ketones, or compounds that yield them on hydrolysis. Sweet ones are sugars: sucrose at home, lactose in milk.
Cue 2 (44 s):
Carbohydrates, also called saccharides from Greek sakcharon meaning sugar, are classified by hydrolysis into three groups. Monosaccharides cannot be hydrolysed further; about twenty occur in nature, like glucose, fructose, and ribose. Oligosaccharides yield two to ten units on hydrolysis, most commonly disaccharides: sucrose gives one glucose plus one fructose, whereas maltose gives two glucose molecules. Polysaccharides yield many units, like starch, cellulose, glycogen, and gums, and are non-sugars because they are not sweet. Next, reducing sugars reduce Fehling solution and Tollens reagent. Huge trap: all monosaccharides, whether aldose or ketose, are reducing sugars! Table 10.1 classifies monosaccharides by carbon count and functional group: three carbons is triose, four tetrose, five pentose, six hexose, seven heptose, named aldo or keto accordingly.
Cue 3 (90 s):
Let us study glucose, an aldohexose also called dextrose, present in sweet fruits, honey, and ripe grapes, and the monomer of starch and cellulose. Preparation one: boil sucrose with dilute H Cl or H 2 S O 4 in alcoholic solution to get equal amounts of glucose and fructose. Preparation two: commercially boil starch with dilute H 2 S O 4 at 393 Kelvin and two to three atmospheres pressure. Now look at the structural evidence for glucose, C 6 H 12 O 6. On prolonged heating with H I, it forms n-hexane, proving all six carbons form a straight chain. It reacts with hydroxylamine to form an oxime and adds H C N to give a cyanohydrin, confirming a carbonyl group. Mild oxidation with bromine water gives six-carbon gluconic acid, proving the carbonyl is an aldehyde group!
Cue 4 (136 s):
Two more proofs complete the open-chain structure. Fifth, acetylation with acetic anhydride gives glucose pentaacetate, confirming five O H groups on different carbon atoms because the compound is stable. Sixth, oxidation with nitric acid turns either glucose or gluconic acid into a dicarboxylic acid called saccharic acid, proving the presence of a primary alcoholic O H group. Fischer gave the exact spatial arrangement. Glucose is named D plus glucose. Careful with this exam trap: capital D and L indicate relative configuration compared to plus and minus glyceraldehyde, and have no relation to optical activity or small d and l! With C H O on top, compare the lowest asymmetric carbon, carbon 5: its O H lies on the right just like D plus glyceraldehyde, so glucose has D configuration.
*/
registerLecture({
title: "Unit 10 — Lecture 1: Carbohydrates I — Classification, Glucose Structure & Proofs",
audioSrc: "",
totalDuration: 187,
camCues: [
{ t: 0, cx: 800, cy: 400, w: 1120, h: 620, caption: "Biochemistry studies life's chemistry. 10.1 Carbohydrates: Cx(H₂O)y formula, acetic acid & rhamnose traps, optical polyhydroxy aldehydes/ketones." },
{ t: 44, cx: 2650, cy: 400, w: 1120, h: 620, caption: "10.1.1 Classification (Mono, Oligo, Poly), Reducing sugars trap (ALL monosaccharides reduce Fehling/Tollens), & Table 10.1." },
{ t: 90, cx: 4600, cy: 400, w: 1120, h: 620, caption: "10.1.2.1 Glucose (Dextrose): Prep from sucrose & starch (393 K, 2–3 atm) + Structural proofs 1–4 (HI → n-hexane, NH₂OH/HCN, Br₂ water → gluconic acid)." },
{ t: 136, cx: 6550, cy: 500, w: 1120, h: 780, caption: "Glucose proofs 5–6 (Acetic anhydride → pentaacetate; HNO₃ → saccharic acid) + Fischer I/II/III + D/L configuration trap vs glyceraldehyde." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
handHighlight(430, 154, 740, 0.3, 0.8, "#fde047");
handText(800, 128, "Unit 10: Biomolecules & 10.1 Carbohydrates", 0.2, 2.2, {"size": 44, "title": true, "align": "center"});
handText(280, 200, "Biochemistry: chemistry in living systems (carbohydrates, proteins, nucleic acids, lipids)", 3, 5, {"size": 24, "color": "#185a94"});
handText(280, 250, "Vitamins & mineral salts also vital; harmonious reactions → life", 9, 4.2, {"size": 24});
handText(280, 300, "Old formula: Cx(H2O)y (hydrates of carbon), e.g., Glucose C6H12O6 = C6(H2O)6", 14.2, 5, {"size": 25, "color": "#1d6f42"});
handText(280, 355, "TRAP 1: Acetic acid CH3COOH = C2(H2O)2 → NOT a carbohydrate!", 20.5, 4.8, {"size": 26, "color": "#b8252a"});
handText(280, 405, "TRAP 2: Rhamnose C6H12O5 → IS a carbohydrate (does not fit formula!)", 26.2, 4.8, {"size": 26, "color": "#b8252a"});
handText(280, 460, "Definition: Optically active polyhydroxy aldehydes/ketones (or yield them on hydrolysis)", 32, 5.5, {"size": 24, "color": "#185a94"});
handText(280, 515, "Sweet carbohydrates = Sugars (Home: Sucrose | Milk: Lactose)", 38.2, 4.5, {"size": 25, "color": "#1d6f42"});

handHighlight(2270, 154, 760, 44.3, 0.8, "#fde047");
handText(2650, 128, "10.1.1 Classification & Table 10.1", 44.2, 2, {"size": 44, "title": true, "align": "center"});
handText(2130, 200, "<b>Monosaccharides:</b> Cannot hydrolyse further (~20 in nature: glucose, fructose, ribose)", 47, 4.8, {"size": 24, "color": "#185a94"});
handText(2130, 250, "<b>Oligosaccharides:</b> 2–10 units (Sucrose → Glc + Fru; Maltose → 2 Glc)", 52.8, 5, {"size": 24, "color": "#185a94"});
handText(2130, 300, "<b>Polysaccharides:</b> Many units, non-sugars (starch, cellulose, glycogen, gums)", 58.8, 4.8, {"size": 24, "color": "#185a94"});
handText(2130, 355, "<b>Reducing sugars:</b> Reduce Fehling's & Tollens'. <b>TRAP:</b> ALL monosaccharides (aldose & ketose)!", 64.5, 6.2, {"size": 24, "color": "#b8252a"});
handBox(2130, 405, 1040, 195, 71.5, 1.2, {"color": "#185a94", "width": 2});
handText(2150, 415, "<b>Table 10.1:</b>  3 C: Triose (Aldo-/Ketotriose)   |   4 C: Tetrose (Aldo-/Ketotetrose)", 73.2, 5, {"size": 24});
handText(2150, 465, "5 C: Pentose (Aldo-/Ketopentose)   |   6 C: Hexose (Aldo-/Ketohexose)", 79, 4.8, {"size": 24});
handText(2150, 515, "7 C: Heptose (Aldoheptose / Ketoheptose)   |   Greek: sakcharon = sugar", 84.5, 4.5, {"size": 24, "color": "#1d6f42"});

handHighlight(4220, 154, 760, 90.3, 0.8, "#fde047");
handText(4600, 128, "10.1.2.1 Glucose: Prep & Proofs (1–4)", 90.2, 2, {"size": 44, "title": true, "align": "center"});
handText(4080, 198, "<b>Glucose (Aldohexose / Dextrose):</b> fruits, honey, ripe grapes; monomer of starch/cellulose", 93, 4.8, {"size": 24, "color": "#185a94"});
handText(4080, 248, "1. C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> + H<sub>2</sub>O  —(dil. HCl/H<sub>2</sub>SO<sub>4</sub>, alc.)→  C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (Glc) + C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (Fru)", 98.5, 5.5, {"size": 24, "color": "#1d6f42"});
handText(4080, 298, "2. (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> + n H<sub>2</sub>O  —(dil. H<sub>2</sub>SO<sub>4</sub>, <b>393 K, 2–3 atm</b>)→  n C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (from starch)", 105, 5.8, {"size": 24, "color": "#1d6f42"});
handText(4080, 355, "<b>Proof 1 & 2:</b> Formula C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> | + HI, Δ → <b>n-hexane</b> (6-C straight chain!)", 112, 5.8, {"size": 25});
handText(4080, 410, "<b>Proof 3:</b> + NH<sub>2</sub>OH → Oxime  |  + HCN → Cyanohydrin (proves &gt;C=O carbonyl)", 119, 5.8, {"size": 25});
handText(4080, 465, "<b>Proof 4:</b> + <b>Br<sub>2</sub> water</b> (mild oxidiser) → <b>Gluconic acid</b> (proves <b>–CHO</b> aldehyde!)", 126, 6.2, {"size": 25, "color": "#b8252a"});
handText(4080, 520, "CHO—(CHOH)<sub>4</sub>—CH<sub>2</sub>OH  —(Br<sub>2</sub> water)→  COOH—(CHOH)<sub>4</sub>—CH<sub>2</sub>OH", 132.5, 3, {"size": 24, "color": "#185a94"});

handHighlight(6150, 154, 800, 136.3, 0.8, "#fde047");
handText(6550, 128, "Glucose Proofs (5–6), Fischer & D/L Trap", 136.2, 2.2, {"size": 44, "title": true, "align": "center"});
handText(6030, 198, "<b>Proof 5:</b> + Acetic anhydride → <b>Glucose pentaacetate</b> (stable → 5 –OH on 5 diff. C)", 139, 5.8, {"size": 24});
handText(6030, 248, "<b>Proof 6:</b> Glucose or Gluconic acid + <b>HNO<sub>3</sub></b> → <b>Saccharic acid</b> (diacid → 1° –OH!)", 146, 5.8, {"size": 24, "color": "#1d6f42"});
handText(6180, 307, "CHO", 153, 0.4, {"size": 24, "color": "#b8252a", "weight": 700, "align": "center"});
handLine(6180, 336, 6180, 606, 153.2, 2.1, {"color": "#185a94", "width": 3});
handLine(6138, 386, 6222, 386, 155.1, 0.3, {"color": "#1e2430", "width": 2.6});
handText(6118, 372, "H", 155.3, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handText(6246, 372, "OH", 155.3, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handLine(6138, 442, 6222, 442, 156.1, 0.3, {"color": "#1e2430", "width": 2.6});
handText(6118, 428, "HO", 156.3, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handText(6246, 428, "H", 156.3, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handLine(6138, 498, 6222, 498, 157.1, 0.3, {"color": "#1e2430", "width": 2.6});
handText(6118, 484, "H", 157.3, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handText(6246, 484, "OH", 157.3, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handLine(6138, 554, 6222, 554, 158, 0.3, {"color": "#1e2430", "width": 2.6});
handText(6118, 540, "H", 158.2, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handText(6246, 540, "OH", 158.2, 0.4, {"size": 22, "color": "#b8252a", "weight": 600, "align": "center"});
handText(6180, 605, "CH<sub>2</sub>OH", 159.3, 0.4, {"size": 24, "color": "#185a94", "weight": 700, "align": "center"});
handText(6070, 319, "C1", 153.3, 0.2, {"size": 17, "color": "#8a8f9c", "weight": 500, "align": "center"});
handText(6070, 375, "C2", 153.8, 0.2, {"size": 17, "color": "#8a8f9c", "weight": 500, "align": "center"});
handText(6070, 431, "C3", 154.3, 0.2, {"size": 17, "color": "#8a8f9c", "weight": 500, "align": "center"});
handText(6070, 487, "C4", 154.8, 0.2, {"size": 17, "color": "#8a8f9c", "weight": 500, "align": "center"});
handText(6070, 543, "C5", 155.3, 0.2, {"size": 17, "color": "#8a8f9c", "weight": 500, "align": "center"});
handText(6070, 609, "C6", 155.8, 0.2, {"size": 17, "color": "#8a8f9c", "weight": 500, "align": "center"});
handText(6500, 397, "CHO", 163.8, 0.4, {"size": 24, "color": "#b8252a", "weight": 700, "align": "center"});
handLine(6500, 426, 6500, 528, 164, 1.05, {"color": "#185a94", "width": 3});
handLine(6458, 476, 6542, 476, 164.9, 0.3, {"color": "#1e2430", "width": 2.6});
handText(6438, 462, "H", 165.1, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handText(6566, 462, "OH", 165.1, 0.4, {"size": 22, "color": "#b8252a", "weight": 600, "align": "center"});
handText(6500, 527, "CH<sub>2</sub>OH", 167, 0.4, {"size": 24, "color": "#185a94", "weight": 700, "align": "center"});
handText(6500, 590, "D-(+)-glyceraldehyde", 166.5, 0.8, {"size": 22, "color": "#185a94", "weight": 600, "align": "center"});
handText(6180, 650, "D-(+)-glucose", 160.5, 0.8, {"size": 22, "color": "#185a94", "weight": 600, "align": "center"});
handCircle(6248, 554, 36, 22, 167.6, 0.7, {"color": "#b8252a", "width": 3});
handCircle(6568, 476, 36, 22, 168.4, 0.7, {"color": "#b8252a", "width": 3});
handText(6660, 330, "<b>Fischer rules</b>", 157.5, 1.2, {"size": 24, "color": "#185a94", "weight": 400});
handText(6660, 372, "• CHO on top, CH<sub>2</sub>OH at bottom", 158.7, 2.4, {"size": 22, "color": "#1e2430", "weight": 400});
handText(6660, 414, "• lowest chiral C = C5", 161, 1.8, {"size": 22, "color": "#1e2430", "weight": 400});
handText(6660, 456, "• –OH on right → <b>D</b>", 163, 1.8, {"size": 22, "color": "#1d6f42", "weight": 400});
handText(6660, 498, "• –OH on left → <b>L</b>", 164.8, 1.8, {"size": 22, "color": "#b8252a", "weight": 400});
handText(6030, 700, "<b>D-(+)-Glucose:</b> Compare lowest asymmetric C (C-5) to (+)-Glyceraldehyde", 163.5, 6.2, {"size": 24, "color": "#185a94"});
handText(6030, 750, "<b>TRAP:</b> D / L = relative configuration ONLY! NO relation to (+) / (−) or d / l!", 172, 7.5, {"size": 25, "color": "#b8252a"});

}
});
