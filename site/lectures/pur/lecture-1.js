
/*
NARRATION SCRIPT — Unit 8 — Lecture 1: Purification I
Cue 1 (t = 0 to 40 s):
Welcome to Purification of Organic Compounds. Once an organic compound is extracted from a natural source or synthesised in the laboratory, it is essential to purify it. The method we choose depends on the nature of the compound and the impurity present in it. The five common purification techniques are sublimation, crystallisation, distillation, differential extraction, and chromatography. Finally, purity is checked by melting point or boiling point, because most pure compounds have sharp melting and boiling points. Newer purity checks use chromatographic and spectroscopic techniques.
Cue 2 (t = 40 to 80 s):
First, sublimation. On heating, some solids change directly from the solid state to vapour without passing through the liquid state. This principle is the basis of sublimation. It is used to separate sublimable compounds from non-sublimable impurities. The vapour is cooled so that the pure solid is collected again, with no liquid stage in between. For example, in Exercise eight point two seven, a mixture of camphor and calcium sulphate is separated by sublimation: camphor sublimes on heating, while calcium sulphate does not.
Cue 3 (t = 80 to 122 s):
Next is crystallisation, one of the most commonly used techniques for purifying solid organic compounds. It is based on the difference in solubilities of the compound and the impurities in a suitable solvent. We choose a solvent in which the impure compound is sparingly soluble at room temperature, but appreciably soluble at a higher temperature. First, dissolve the solid in hot solvent and concentrate to a nearly saturated solution. On cooling, the pure compound crystallises out and is removed by filtration. The filtrate is called the mother liquor, which contains impurities and a small quantity of the compound.
Cue 4 (t = 122 to 158 s):
Let us note three key refinements in crystallisation. First, if a compound is highly soluble in one solvent and very little soluble in another, crystallisation can be carried out using a mixture of these two solvents. Second, coloured impurities are removed by adsorbing them over activated charcoal. Third, watch out for this exam point: if the compound and impurities have comparable solubilities in the solvent, a single step is not enough, and repeated crystallisation is needed.
Cue 5 (t = 158 to 202 s):
Now let us study simple distillation. Distillation separates two kinds of mixtures: first, volatile liquids from non-volatile impurities; and second, liquids having a sufficient difference in their boiling points. Liquids with different boiling points vaporise at different temperatures; the vapours are cooled and the liquids are collected separately. For example, chloroform with boiling point three hundred thirty-four Kelvin and aniline with boiling point four hundred fifty-seven Kelvin are easily separated by simple distillation because their boiling points differ widely. When heated, the lower boiling chloroform forms vapour first and is collected first, while aniline is collected later.
Cue 6 (t = 202 to 252 s):
Look at Figure eight point five, the simple distillation set-up. The liquid mixture is taken in a round-bottom flask and heated carefully. Above it sits a thermometer with an adaptor, and remember this exam trap: the thermometer bulb must sit right at the side-arm opening. As vapours of the lower boiling component rise, they pass into a water-cooled condenser. Always remember the second trap: cooling water enters the condenser at the bottom and leaves at the top to the sink, ensuring efficient cooling. Finally, the condensed liquid passes through the adaptor and collects in a conical flask receiver.
COVERAGE:
8.8 Methods of Purification of Organic Compounds (pur0-0 why purify, pur0-1 five techniques, pur0-2 checking purity by m.p./b.p. & newer chromatographic/spectroscopic checks): Cue 1
8.8.1 Sublimation (pur1-0 principle, pur1-1 use & cooling vapour, Exercise 8.27 camphor + calcium sulphate): Cue 2
8.8.2 Crystallisation (pur2-0 principle, pur2-1 procedure, filtration & mother liquor): Cue 3
8.8.2 Crystallisation refinements (pur2-2 mixture of solvents, activated charcoal, repeated crystallisation): Cue 4
8.8.3 Simple Distillation (pur3-0 principle & use, pur3-1 chloroform 334 K & aniline 457 K, pur3-2 collection order): Cue 5
Fig. 8.5 Simple Distillation Set-up (pur3-2 procedure, pur3-3 R.B. flask, thermometer bulb at side-arm, adaptor, condenser with water inlet at bottom and outlet at top to sink, conical flask receiver): Cue 6
SELF-CHECK:
CHECK 0: PASS
CHECK 1: PASS
CHECK 2: PASS
CHECK 3: PASS
CHECK 4: PASS
CHECK 5: PASS
*/
registerLecture({
title: "Unit 8 — Lecture 1: Purification I",
audioSrc: "",
totalDuration: 252,
camCues: [
{ t: 0, cx: 800, cy: 360, w: 1040, h: 560, caption: "Why organic compounds need purification, the five common techniques, and how purity is checked." },
{ t: 40, cx: 2600, cy: 360, w: 1040, h: 560, caption: "Sublimation converts a sublimable solid directly to vapour and cools it back to pure solid." },
{ t: 80, cx: 4400, cy: 360, w: 1040, h: 560, caption: "Crystallisation purifies solid organic compounds using solubility differences and leaves the mother liquor." },
{ t: 122, cx: 800, cy: 1160, w: 1040, h: 560, caption: "Refinements in crystallisation: mixed solvents, activated charcoal, and repeated crystallisation." },
{ t: 158, cx: 2600, cy: 1160, w: 1040, h: 560, caption: "Simple distillation separates volatile liquids with widely different boiling points, such as chloroform and aniline." },
{ t: 202, cx: 4400, cy: 1160, w: 1040, h: 560, caption: "Figure 8.5 shows the simple distillation apparatus with key condenser and thermometer rules." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {// ===== SCENE 1: Why Purify, Five Techniques, Checking Purity (t = 0 to 40 s) =====
handHighlight(315, 140, 740, 0.5, 2.0);
handText(315, 115, "8.8 Purification of Organic Compounds", 0.5, 2.5, { size: 44, title: true });

handText(315, 185, "<b>Why purify?</b>", 3.5, 2.0, { size: 28, color: "#185a94" });
handText(315, 225, "Extracted from natural source", 5.0, 2.5, { size: 25 });
handText(315, 258, "or synthesised in lab \u2192 impure", 7.0, 2.5, { size: 25 });

handText(315, 302, "Method depends on nature of:", 9.5, 2.5, { size: 25 });
handText(335, 336, "\u2022 The organic compound", 11.5, 2.0, { size: 25, color: "#1d6f42" });
handText(335, 369, "\u2022 The impurity present", 13.0, 2.0, { size: 25, color: "#1d6f42" });

handBox(805, 180, 480, 210, 15.5, 2.0, { color: "#185a94", width: 2.5 });
handText(825, 194, "<b>Five Common Techniques</b>", 16.5, 2.0, { size: 26, color: "#185a94" });
handText(825, 232, "1. Sublimation", 18.0, 1.5, { size: 24 });
handText(825, 263, "2. Crystallisation", 19.5, 1.5, { size: 24 });
handText(825, 294, "3. Distillation", 21.0, 1.5, { size: 24 });
handText(825, 325, "4. Differential extraction", 22.5, 1.5, { size: 24 });
handText(825, 356, "5. Chromatography", 24.0, 1.5, { size: 24 });

handBox(315, 415, 970, 118, 25.5, 2.0, { color: "#1d6f42", width: 2.5 });
handText(335, 428, "<b>Checking Purity:</b>", 27.0, 2.0, { size: 26, color: "#1d6f42" });
handText(335, 464, "Ascertained by <b>m.p. or b.p.</b> \u2014 pure compounds have <b>sharp</b> m.p. & b.p.", 29.0, 4.0, { size: 25 });
handText(335, 498, "Newer checks: chromatographic & spectroscopic techniques", 33.5, 3.5, { size: 25, color: "#185a94" });


// ===== SCENE 2: 8.8.1 Sublimation (t = 40 to 80 s) =====
handHighlight(2115, 140, 380, 40.5, 2.0);
handText(2115, 115, "8.8.1 Sublimation", 40.5, 2.5, { size: 44, title: true });

handText(2115, 188, "<b>Principle:</b>", 43.5, 2.0, { size: 27, color: "#185a94" });
handText(2115, 224, "On heating, some solids change", 45.0, 2.0, { size: 25 });
handText(2115, 257, "directly from <b>solid \u2192 vapour</b>", 47.0, 2.0, { size: 25 });
handText(2115, 290, "without passing through liquid state.", 49.0, 2.5, { size: 25 });

handText(2115, 340, "<b>Use:</b>", 51.5, 1.5, { size: 27, color: "#185a94" });
handText(2115, 376, "Separates <b>sublimable</b> compound", 53.0, 2.0, { size: 25 });
handText(2115, 409, "from <b>non-sublimable</b> impurities.", 54.5, 2.0, { size: 25 });
handText(2115, 452, "Vapour is cooled \u2192 pure solid", 56.0, 2.0, { size: 25, color: "#1d6f42" });
handText(2115, 485, "is collected again.", 57.5, 1.5, { size: 25, color: "#1d6f42" });

handBox(2650, 190, 185, 62, 58.0, 1.5, { color: "#185a94", width: 2 });
handText(2675, 208, "Impure Solid", 58.5, 1.5, { size: 24, color: "#185a94" });
handArrow(2840, 221, 2905, 221, 60.0, 1.5, { color: "#b8252a", width: 2.5 });
handText(2848, 192, "Heat", 60.5, 1.0, { size: 22, color: "#b8252a" });
handBox(2910, 190, 165, 62, 61.5, 1.5, { color: "#b8252a", width: 2 });
handText(2950, 208, "Vapour", 62.0, 1.5, { size: 24, color: "#b8252a" });

handArrow(2992, 257, 2992, 312, 63.5, 1.5, { color: "#1d6f42", width: 2.5 });
handText(3004, 272, "Cool", 64.0, 1.0, { size: 22, color: "#1d6f42" });
handBox(2890, 317, 195, 62, 65.0, 1.5, { color: "#1d6f42", width: 2 });
handText(2928, 335, "Pure Solid", 65.5, 1.5, { size: 24, color: "#1d6f42" });
handText(2650, 272, "No liquid stage!", 67.0, 1.5, { size: 24, color: "#b8252a", weight: "bold" });

handBox(2650, 405, 435, 118, 68.5, 2.0, { color: "#b8252a", width: 2.5 });
handText(2670, 420, "<b>NCERT Example (Ex. 8.27):</b>", 70.0, 2.0, { size: 25, color: "#b8252a" });
handText(2670, 454, "Camphor + CaSO<sub>4</sub> mixture", 72.5, 2.0, { size: 25 });
handText(2670, 488, "Camphor sublimes; CaSO<sub>4</sub> stays", 74.5, 3.0, { size: 25, color: "#1d6f42" });


// ===== SCENE 3: 8.8.2 Crystallisation (t = 80 to 122 s) =====
handHighlight(3915, 140, 760, 80.5, 2.0);
handText(3915, 115, "8.8.2 Crystallisation: Principle & Steps", 80.5, 2.5, { size: 44, title: true });

handText(3915, 185, "Most common method for <b>solid</b>", 84.0, 2.0, { size: 25, color: "#185a94" });
handText(3915, 218, "organic compounds.", 85.5, 1.5, { size: 25, color: "#185a94" });

handText(3915, 264, "<b>Principle:</b>", 87.5, 1.5, { size: 26, color: "#185a94" });
handText(3915, 298, "Difference in <b>solubilities</b> of", 89.0, 2.0, { size: 25 });
handText(3915, 331, "compound & impurities in a solvent.", 90.5, 2.0, { size: 25 });

handBox(3915, 380, 460, 145, 92.5, 2.0, { color: "#185a94", width: 2.5 });
handText(3935, 396, "<b>Ideal Solvent for Compound:</b>", 94.0, 2.0, { size: 25, color: "#185a94" });
handText(3935, 434, "\u2022 <b>Sparingly soluble</b> at room T", 96.0, 2.0, { size: 24 });
handText(3935, 470, "\u2022 <b>Appreciably soluble</b> at high T", 98.0, 2.0, { size: 24, color: "#1d6f42" });

handBox(4405, 185, 475, 58, 100.5, 1.5, { width: 2 });
handText(4420, 201, "1. Dissolve solid in hot solvent", 101.5, 2.0, { size: 24 });
handArrow(4642, 245, 4642, 268, 103.5, 1.0, { width: 2 });

handBox(4405, 270, 475, 58, 104.5, 1.5, { width: 2 });
handText(4420, 286, "2. Concentrate to nearly saturated", 105.5, 2.0, { size: 24 });
handArrow(4642, 330, 4642, 353, 107.5, 1.0, { width: 2 });

handBox(4405, 355, 475, 58, 108.5, 1.5, { color: "#1d6f42", width: 2.5 });
handText(4420, 371, "3. Cool \u2192 pure crystals form; filter", 109.5, 2.5, { size: 24, color: "#1d6f42" });

handBox(4405, 430, 475, 122, 112.5, 2.0, { color: "#b8252a", width: 2.5 });
handText(4420, 444, "<b>Filtrate = Mother Liquor</b>", 114.0, 2.0, { size: 25, color: "#b8252a" });
handText(4420, 478, "Contains impurities + a small", 116.5, 2.0, { size: 24 });
handText(4420, 504, "quantity of the compound.", 118.0, 2.0, { size: 24 });


// ===== SCENE 4: Crystallisation Refinements (t = 122 to 158 s) =====
handHighlight(315, 940, 680, 122.5, 2.0);
handText(315, 915, "8.8.2 Crystallisation: Refinements", 122.5, 2.5, { size: 44, title: true });

handBox(315, 985, 970, 98, 126.0, 2.0, { color: "#185a94", width: 2.5 });
handText(335, 998, "<b>1. Mixture of Solvents</b>", 127.5, 2.0, { size: 27, color: "#185a94" });
handText(335, 1036, "Used when compound is highly soluble in one solvent & very little in another.", 130.0, 5.0, { size: 24 });

handBox(315, 1102, 970, 98, 136.5, 2.0, { color: "#1d6f42", width: 2.5 });
handText(335, 1115, "<b>2. Removing Coloured Impurities</b>", 138.0, 2.0, { size: 27, color: "#1d6f42" });
handText(335, 1153, "Coloured impurities are removed by adsorbing them over <b>activated charcoal</b>.", 140.5, 4.5, { size: 24 });

handBox(315, 1219, 970, 98, 146.0, 2.0, { color: "#b8252a", width: 2.5 });
handText(335, 1232, "<b>3. Comparable Solubilities (Exam Trap)</b>", 147.5, 2.0, { size: 27, color: "#b8252a" });
handText(335, 1270, "Compounds with comparable solubilities need <b>repeated crystallisation</b>.", 150.0, 5.0, { size: 24 });


// ===== SCENE 5: 8.8.3 Simple Distillation (t = 158 to 202 s) =====
handHighlight(2115, 940, 510, 158.5, 2.0);
handText(2115, 915, "8.8.3 Simple Distillation", 158.5, 2.5, { size: 44, title: true });

handText(2115, 988, "<b>Separates:</b>", 162.0, 1.5, { size: 27, color: "#185a94" });
handText(2115, 1026, "(i) <b>Volatile liquids</b> from", 163.5, 2.0, { size: 25 });
handText(2148, 1058, "non-volatile impurities.", 165.5, 2.0, { size: 25 });
handText(2115, 1102, "(ii) Liquids having a <b>sufficient</b>", 167.5, 2.0, { size: 25 });
handText(2148, 1134, "<b>difference</b> in boiling points.", 169.5, 2.0, { size: 25 });

handText(2115, 1188, "<b>Principle:</b>", 172.5, 1.5, { size: 27, color: "#185a94" });
handText(2115, 1226, "Vaporise at different temperatures;", 174.0, 2.5, { size: 24 });
handText(2115, 1258, "vapours cooled & collected separately.", 176.5, 2.5, { size: 24 });

handBox(2635, 985, 450, 160, 179.5, 2.0, { color: "#1d6f42", width: 2.5 });
handText(2655, 1000, "<b>Classic NCERT Example:</b>", 181.0, 2.0, { size: 26, color: "#1d6f42" });
handText(2655, 1040, "Chloroform: b.p. = <b>334 K</b>", 183.5, 2.5, { size: 26, color: "#185a94" });
handText(2655, 1076, "Aniline: b.p. = <b>457 K</b>", 186.0, 2.5, { size: 26, color: "#185a94" });
handText(2655, 1112, "Wide \u0394b.p. \u2192 simple distillation", 188.5, 2.0, { size: 24, color: "#1d6f42" });

handBox(2635, 1168, 450, 152, 190.5, 2.0, { color: "#b8252a", width: 2.5 });
handText(2655, 1182, "<b>Order of Collection:</b>", 192.0, 2.0, { size: 26, color: "#b8252a" });
handText(2655, 1220, "1. <b>Lower b.p.</b> (334 K, chloroform)", 194.0, 2.0, { size: 24 });
handText(2682, 1250, "vaporises & collects <b>FIRST</b>.", 196.0, 2.0, { size: 24, color: "#1d6f42" });
handText(2655, 1285, "2. <b>Higher b.p.</b> (457 K) later.", 198.0, 2.0, { size: 24 });


// ===== SCENE 6: Fig. 8.5 Simple Distillation Set-up (t = 202 to 252 s) =====
handHighlight(3915, 938, 560, 202.5, 2.0);
handText(3915, 912, "Fig. 8.5: Simple Distillation", 202.5, 2.5, { size: 44, title: true });

// R.B. flask, liquid, neck, burner
handCircle(4110, 1205, 42, 42, 206.0, 2.0, { color: "#185a94", width: 2.5 });
handLine(4072, 1215, 4148, 1215, 207.5, 1.5, { color: "#185a94", width: 2 });
handLine(4098, 1165, 4098, 1065, 208.0, 1.5, { width: 2.5 });
handLine(4122, 1165, 4122, 1065, 208.0, 1.5, { width: 2.5 });
handLine(4095, 1065, 4125, 1065, 208.5, 1.0, { width: 3 });

handLine(4092, 1256, 4128, 1256, 209.0, 1.0, { color: "#b8252a", width: 2 });
handLine(4100, 1280, 4110, 1262, 209.5, 1.0, { color: "#b8252a", width: 2 });
handLine(4110, 1262, 4120, 1280, 209.5, 1.0, { color: "#b8252a", width: 2 });
handText(4086, 1285, "Heat", 210.0, 1.5, { size: 24, color: "#b8252a" });

handText(3915, 1192, "R.B. flask", 211.0, 1.5, { size: 24, color: "#185a94" });
handArrow(4028, 1205, 4064, 1205, 212.0, 1.2, { color: "#185a94", width: 2 });

// Thermometer & bulb at side-arm
handLine(4110, 995, 4110, 1104, 214.0, 2.0, { color: "#b8252a", width: 2.5 });
handCircle(4110, 1111, 5, 7, 215.5, 1.5, { color: "#b8252a", width: 2.5 });
handText(3915, 1005, "Thermometer", 216.5, 2.0, { size: 24 });
handArrow(4066, 1018, 4105, 1018, 217.5, 1.2, { width: 2 });

handText(3915, 1085, "Bulb at", 218.5, 1.5, { size: 24, color: "#b8252a", weight: "bold" });
handText(3915, 1112, "side-arm", 219.5, 1.5, { size: 24, color: "#b8252a", weight: "bold" });
handArrow(4022, 1111, 4102, 1111, 220.5, 1.5, { color: "#b8252a", width: 2 });

// Side-arm + inner vapour tube + water-cooled condenser
handLine(4122, 1110, 4410, 1205, 223.0, 2.5, { width: 2.5 });
handLine(4175, 1112, 4385, 1181, 225.0, 2.0, { color: "#185a94", width: 2.5 });
handLine(4175, 1144, 4385, 1213, 225.5, 2.0, { color: "#185a94", width: 2.5 });
handLine(4175, 1112, 4175, 1144, 226.0, 1.0, { color: "#185a94", width: 2.5 });
handLine(4385, 1181, 4385, 1213, 226.0, 1.0, { color: "#185a94", width: 2.5 });
handText(4265, 1088, "Condenser", 226.5, 1.5, { size: 24, color: "#185a94" });

// Water IN (bottom) and Water OUT (top)
handArrow(4365, 1250, 4365, 1207, 228.0, 2.0, { color: "#1d6f42", width: 2.5 });
handText(4185, 1255, "Water IN (bottom)", 229.0, 2.0, { size: 24, color: "#1d6f42", weight: "bold" });
handArrow(4195, 1118, 4195, 1072, 230.5, 2.0, { color: "#185a94", width: 2.5 });
handText(4155, 1040, "Water OUT (top)", 231.5, 2.0, { size: 24, color: "#185a94" });

// Adaptor & Conical flask receiver
handLine(4410, 1205, 4430, 1225, 234.0, 1.5, { width: 2.5 });
handLine(4420, 1215, 4420, 1235, 235.0, 1.0, { width: 2.5 });
handLine(4442, 1215, 4442, 1235, 235.0, 1.0, { width: 2.5 });
handLine(4420, 1235, 4398, 1288, 235.5, 1.5, { width: 2.5 });
handLine(4442, 1235, 4464, 1288, 235.5, 1.5, { width: 2.5 });
handLine(4398, 1288, 4464, 1288, 236.0, 1.5, { width: 2.5 });
handLine(4405, 1272, 4457, 1272, 237.0, 1.2, { color: "#1d6f42", width: 2 });
handText(4375, 1296, "Conical flask", 237.5, 1.5, { size: 24 });
handText(4470, 1255, "Distillate", 238.5, 1.5, { size: 24, color: "#1d6f42" });

// Exam traps box
handBox(4585, 995, 300, 300, 240.0, 2.0, { color: "#b8252a", width: 2.5 });
handText(4602, 1012, "<b>EXAM TRAPS</b>", 241.0, 1.5, { size: 26, color: "#b8252a" });
handText(4602, 1060, "1. Water enters at", 242.5, 1.5, { size: 24 });
handText(4602, 1092, "   <b>BOTTOM</b>, exits <b>TOP</b>", 243.5, 1.5, { size: 24, color: "#b8252a" });
handText(4602, 1142, "2. Thermometer bulb", 245.0, 1.5, { size: 24 });
handText(4602, 1174, "   at <b>side-arm</b> level", 246.0, 1.5, { size: 24, color: "#b8252a" });
handText(4602, 1224, "3. Lower b.p. liquid", 247.0, 1.0, { size: 24, color: "#185a94" });
handText(4602, 1256, "   distils over <b>first</b>", 247.5, 1.0, { size: 24, color: "#185a94" });
}
});
