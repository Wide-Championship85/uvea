
/*
NARRATION SCRIPT — Unit 8 — Lecture 2: Purification II
Cue 1 (t = 0 to 42 s):
Welcome to Purification Two. If the boiling points of two liquids do not differ much, simple distillation cannot separate them, because their vapours form within the same temperature range and condense together. We use fractional distillation, passing vapours through a fractionating column fitted over the round-bottom flask. Higher boiling vapours condense first, so rising vapours become richer in the more volatile component, exiting the top as pure low-boiling vapour. Each successive condensation and vaporisation is one theoretical plate; commercial columns have hundreds. Flask liquid enriches in the high-boiling component. Industrially, this separates crude oil fractions.
Cue 2 (t = 42 to 86 s):
Look at Figures eight point six and eight point seven. The fractional distillation set-up resembles simple distillation, except a packed fractionating column sits above the flask, which is heated in an oil bath. Remember the condenser rule: water enters at the bottom and leaves at the top, and the thermometer bulb sits at the side-arm opening. The lower boiling fraction reaches the top of the column first, followed by higher boiling fractions. Figure eight point seven shows two column designs: the simple packed column filled with glass beads, and the bubble plate column. Both provide many contact surfaces.
Cue 3 (t = 86 to 132 s):
Next is distillation under reduced pressure. It purifies liquids with very high boiling points and those that decompose at or below their boiling points. A liquid boils when its vapour pressure equals external pressure. By reducing pressure with a water pump or vacuum pump, the liquid boils below its normal boiling point. For example, glycerol is separated from spent-lye in the soap industry this way. In Figure eight point eight, the flask has a stopcock and a capillary to regulate air, while the receiver connects to a vacuum pump with a manometer, collecting the distillate at a lower temperature.
Cue 4 (t = 132 to 180 s):
Now consider steam distillation in Figure eight point nine. It separates substances that are steam volatile and immiscible with water. The mixture boils when the sum of vapour pressures of the organic liquid, p one, and water, p two, equals atmospheric pressure: p equals p one plus p two. Since p one is less than p, the organic liquid vaporises below its normal boiling point. A water-insoluble mixture boils close to, but below, three hundred seventy-three Kelvin. Aniline is separated from an aniline-water mixture this way. Steam from a generator with a safety tube passes through the heated sample flask, condenses, and collects.
Cue 5 (t = 180 to 224 s):
Next is differential extraction, shown in Figure eight point ten. An organic compound in an aqueous medium is separated by shaking it with an immiscible organic solvent in which it is more soluble than in water. Two distinct layers form in a separatory funnel. Before extraction, the compound is in the aqueous layer; after shaking, it moves into the organic solvent layer, leaving the aqueous layer below. The solvent is later removed by distillation or evaporation. If the compound is less soluble in the organic solvent, continuous extraction repeatedly reuses the same solvent.
Cue 6 (t = 224 to 268 s):
Let us wrap up with the when-to-choose-which guide, also tested in Exercise eight point two zero. For solids: sublimation separates sublimable solids like camphor from calcium sulphate; crystallisation uses solubility differences. For liquids: simple distillation needs a large boiling point difference, like chloroform and aniline; fractional distillation uses a column for close-boiling liquids and crude oil; reduced pressure distillation lowers boiling point for decomposing liquids like glycerol; and steam distillation separates steam-volatile, water-immiscible liquids below three hundred seventy-three Kelvin, like aniline. Finally, differential extraction separates compounds from aqueous media using an immiscible solvent.
COVERAGE:
8.8.3 Fractional Distillation (pur4-0 when used, pur4-1 working, pur4-2 theoretical plate & flask enrichment, pur4-5 crude oil in petroleum industry): Cue 1
Figs. 8.6 & 8.7 (pur4-3 fractional distillation set-up with oil bath & packed column, pur4-4 simple packed column with glass beads & bubble plate column): Cue 2
8.8.3 Distillation Under Reduced Pressure (pur5-0 use, pur5-1 vapour pressure = external pressure & glycerol from spent-lye, pur5-2 Fig. 8.8 stopcock, capillary, vacuum pump, manometer): Cue 3
8.8.3 Steam Distillation (pur6-0 principle, pur6-1 p = p1 + p2, pur6-2 < 373 K & aniline, pur6-3 Fig. 8.9 steam generator with safety tube, Ex. 8.28): Cue 4
8.8.4 Differential Extraction (pur7-0 principle & immiscible layers, pur7-1 recovery & separatory funnel, pur7-2 continuous extraction, pur7-3 Fig. 8.10 before and after): Cue 5
When to Choose Which Table & Three Distillations Compared (pur28-0, pur28-1 differential extraction, pur28-2, Exercise 8.20): Cue 6
SELF-CHECK:
CHECK 0: PASS
CHECK 1: PASS
CHECK 2: PASS
CHECK 3: PASS
CHECK 4: PASS
CHECK 5: PASS
*/
registerLecture({
title: "Unit 8 — Lecture 2: Purification II",
audioSrc: "",
totalDuration: 268,
camCues: [
{ t: 0, cx: 800, cy: 360, w: 1080, h: 560, caption: "Fractional distillation separates close-boiling liquids via theoretical plates and separates crude oil fractions." },
{ t: 42, cx: 2600, cy: 360, w: 1080, h: 560, caption: "Figures 8.6 and 8.7 show the fractional distillation apparatus and packed versus bubble plate columns." },
{ t: 86, cx: 4400, cy: 360, w: 1080, h: 560, caption: "Reduced pressure distillation (Figure 8.8) purifies decomposing or high-boiling liquids such as glycerol." },
{ t: 132, cx: 800, cy: 1160, w: 1080, h: 560, caption: "Steam distillation (Figure 8.9) uses p = p1 + p2 so steam-volatile immiscible liquids boil below 373 K." },
{ t: 180, cx: 2600, cy: 1160, w: 1080, h: 560, caption: "Differential extraction (Figure 8.10) separates compounds from aqueous layers, with continuous extraction when needed." },
{ t: 224, cx: 4400, cy: 1160, w: 1080, h: 560, caption: "A complete decision table comparing when to choose each purification method." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {// ===== SCENE 1: Fractional Distillation Principle & Working (t = 0 to 42 s) =====
handHighlight(295, 140, 580, 0.5, 2.0);
handText(295, 115, "8.8.3 Fractional Distillation", 0.5, 2.5, { size: 44, title: true });

handText(295, 182, "<b>When used:</b>", 3.5, 1.5, { size: 26, color: "#185a94" });
handText(295, 216, "Boiling points <b>do not differ much</b>", 5.0, 2.5, { size: 24 });
handText(295, 248, "(simple distillation fails: vapours form", 7.5, 2.5, { size: 24 });
handText(295, 280, "in same T range & condense together).", 10.0, 2.5, { size: 24 });

handText(295, 326, "<b>Working:</b>", 13.0, 1.5, { size: 26, color: "#185a94" });
handText(295, 360, "Vapours pass through a <b>fractionating</b>", 14.5, 2.0, { size: 24 });
handText(295, 392, "<b>column</b> fitted over R.B. flask.", 16.5, 2.0, { size: 24 });
handText(295, 434, "Higher b.p. vapour condenses first;", 18.5, 2.5, { size: 24 });
handText(295, 466, "rising vapour gets richer in <b>low-b.p.</b>", 21.0, 2.5, { size: 24, color: "#1d6f42" });
handText(295, 498, "component \u2192 pure low-b.p. exits top.", 23.5, 2.5, { size: 24, color: "#1d6f42" });

handBox(805, 182, 495, 210, 26.0, 2.0, { color: "#185a94", width: 2.5 });
handText(825, 198, "<b>Column & Theoretical Plate</b>", 27.0, 2.0, { size: 26, color: "#185a94" });
handText(825, 236, "Many surfaces for heat exchange:", 29.0, 2.0, { size: 24 });
handText(825, 268, "ascending vapour \u2194 descending liquid.", 31.0, 2.0, { size: 24 });
handText(825, 304, "Each condensation + vaporisation", 33.0, 2.0, { size: 24, color: "#b8252a" });
handText(825, 336, "= <b>1 theoretical plate</b> (hundreds", 35.0, 2.0, { size: 24, color: "#b8252a" });
handText(825, 364, "in commercial columns).", 36.5, 1.5, { size: 24 });

handBox(805, 412, 495, 120, 38.0, 1.5, { color: "#1d6f42", width: 2.5 });
handText(825, 426, "Flask enriched in <b>high-b.p.</b> liquid.", 38.5, 1.5, { size: 24 });
handText(825, 460, "<b>Application (Petroleum industry):</b>", 39.5, 1.5, { size: 25, color: "#1d6f42" });
handText(825, 494, "Separating fractions of <b>crude oil</b>.", 40.5, 1.5, { size: 25, color: "#1d6f42" });


// ===== SCENE 2: Figs. 8.6 & 8.7 Apparatus & Columns (t = 42 to 86 s) =====
handHighlight(2095, 140, 680, 42.5, 2.0);
handText(2095, 115, "Figs. 8.6 & 8.7: Columns & Set-up", 42.5, 2.5, { size: 44, title: true });

// Fig. 8.6 Set-up
handLine(2220, 445, 2220, 505, 45.5, 1.0, { color: "#b8252a", width: 2 });
handLine(2220, 505, 2310, 505, 46.0, 1.0, { color: "#b8252a", width: 2 });
handLine(2310, 505, 2310, 445, 46.5, 1.0, { color: "#b8252a", width: 2 });
handText(2228, 512, "Oil bath", 47.0, 1.5, { size: 22, color: "#b8252a" });

handCircle(2265, 460, 32, 32, 48.0, 2.0, { color: "#185a94", width: 2.5 });
handLine(2255, 428, 2255, 395, 49.0, 1.0, { width: 2.5 });
handLine(2275, 428, 2275, 395, 49.0, 1.0, { width: 2.5 });
handText(2095, 448, "R.B. flask", 49.5, 1.5, { size: 22, color: "#185a94" });
handArrow(2188, 460, 2216, 460, 50.0, 1.0, { color: "#185a94", width: 2 });

// Packed fractionating column
handLine(2250, 395, 2250, 265, 51.5, 1.5, { width: 2.5 });
handLine(2280, 395, 2280, 265, 51.5, 1.5, { width: 2.5 });
handCircle(2265, 375, 6, 6, 53.0, 0.5, { color: "#185a94", width: 1.5 });
handCircle(2260, 355, 6, 6, 53.3, 0.5, { color: "#185a94", width: 1.5 });
handCircle(2270, 338, 6, 6, 53.6, 0.5, { color: "#185a94", width: 1.5 });
handCircle(2262, 320, 6, 6, 53.9, 0.5, { color: "#185a94", width: 1.5 });
handCircle(2268, 302, 6, 6, 54.2, 0.5, { color: "#185a94", width: 1.5 });
handText(2095, 305, "Fractionating", 54.5, 1.5, { size: 22, color: "#185a94" });
handText(2095, 330, "column", 55.0, 1.5, { size: 22, color: "#185a94" });
handArrow(2215, 328, 2246, 328, 55.5, 1.0, { color: "#185a94", width: 2 });

// Thermometer & bulb
handLine(2255, 265, 2255, 235, 56.5, 0.8, { width: 2.5 });
handLine(2275, 265, 2275, 235, 56.5, 0.8, { width: 2.5 });
handLine(2255, 235, 2275, 235, 57.0, 0.5, { width: 2.5 });
handLine(2265, 195, 2265, 264, 57.5, 1.5, { color: "#b8252a", width: 2 });
handCircle(2265, 270, 4, 6, 58.5, 1.0, { color: "#b8252a", width: 2 });
handText(2095, 200, "Thermometer", 59.0, 1.5, { size: 22 });
handArrow(2240, 212, 2260, 212, 59.5, 1.0, { width: 2 });

// Condenser + water IN bottom, OUT top + receiver
handLine(2280, 270, 2515, 350, 61.0, 2.0, { width: 2.5 });
handLine(2325, 272, 2490, 328, 62.5, 1.5, { color: "#185a94", width: 2 });
handLine(2325, 302, 2490, 358, 63.0, 1.5, { color: "#185a94", width: 2 });
handLine(2325, 272, 2325, 302, 63.5, 0.8, { color: "#185a94", width: 2 });
handLine(2490, 328, 2490, 358, 63.5, 0.8, { color: "#185a94", width: 2 });
handText(2405, 260, "Condenser", 64.0, 1.5, { size: 22, color: "#185a94" });

handArrow(2475, 392, 2475, 354, 65.0, 1.5, { color: "#1d6f42", width: 2 });
handText(2395, 396, "Water IN", 65.5, 1.5, { size: 22, color: "#1d6f42" });
handArrow(2340, 277, 2340, 236, 66.5, 1.5, { color: "#185a94", width: 2 });
handText(2305, 208, "Water OUT", 67.0, 1.5, { size: 22, color: "#185a94" });

handLine(2515, 350, 2535, 368, 68.5, 1.0, { width: 2.5 });
handLine(2527, 360, 2527, 375, 69.0, 0.8, { width: 2.5 });
handLine(2543, 360, 2543, 375, 69.0, 0.8, { width: 2.5 });
handLine(2527, 375, 2508, 425, 69.5, 1.0, { width: 2.5 });
handLine(2543, 375, 2562, 425, 69.5, 1.0, { width: 2.5 });
handLine(2508, 425, 2562, 425, 70.0, 1.0, { width: 2.5 });
handText(2495, 432, "Receiver", 70.5, 1.5, { size: 22 });
handText(2425, 476, "Low b.p. fraction", 71.5, 1.5, { size: 22, color: "#1d6f42" });
handText(2425, 504, "reaches top first", 72.5, 1.5, { size: 22, color: "#1d6f42" });

// Fig. 8.7 Column Types box
handBox(2665, 180, 435, 355, 74.0, 2.0, { color: "#185a94", width: 2 });
handText(2685, 192, "<b>Fig. 8.7: Column Types</b>", 75.0, 1.5, { size: 25, color: "#185a94" });

// Packed column
handLine(2735, 245, 2735, 415, 76.5, 1.2, { width: 2.5 });
handLine(2775, 245, 2775, 415, 76.5, 1.2, { width: 2.5 });
handCircle(2755, 275, 7, 7, 77.5, 0.5, { color: "#1d6f42", width: 1.5 });
handCircle(2746, 300, 7, 7, 77.8, 0.5, { color: "#1d6f42", width: 1.5 });
handCircle(2764, 318, 7, 7, 78.1, 0.5, { color: "#1d6f42", width: 1.5 });
handCircle(2750, 342, 7, 7, 78.4, 0.5, { color: "#1d6f42", width: 1.5 });
handCircle(2762, 365, 7, 7, 78.7, 0.5, { color: "#1d6f42", width: 1.5 });
handCircle(2752, 390, 7, 7, 79.0, 0.5, { color: "#1d6f42", width: 1.5 });
handText(2682, 432, "Simple packed", 79.5, 1.2, { size: 22 });
handText(2715, 458, "column", 80.0, 1.0, { size: 22 });
handText(2690, 484, "(glass beads)", 80.5, 1.2, { size: 22, color: "#1d6f42" });

// Bubble plate column
handLine(2950, 245, 2950, 415, 81.5, 1.2, { width: 2.5 });
handLine(3000, 245, 3000, 415, 81.5, 1.2, { width: 2.5 });
handLine(2950, 285, 2968, 285, 82.2, 0.5, { color: "#185a94", width: 2 });
handLine(2982, 285, 3000, 285, 82.2, 0.5, { color: "#185a94", width: 2 });
handLine(2966, 275, 2984, 275, 82.5, 0.5, { color: "#b8252a", width: 2 });
handLine(2950, 330, 2968, 330, 82.8, 0.5, { color: "#185a94", width: 2 });
handLine(2982, 330, 3000, 330, 82.8, 0.5, { color: "#185a94", width: 2 });
handLine(2966, 320, 2984, 320, 83.1, 0.5, { color: "#b8252a", width: 2 });
handLine(2950, 375, 2968, 375, 83.4, 0.5, { color: "#185a94", width: 2 });
handLine(2982, 375, 3000, 375, 83.4, 0.5, { color: "#185a94", width: 2 });
handLine(2966, 365, 2984, 365, 83.7, 0.5, { color: "#b8252a", width: 2 });
handText(2910, 432, "Bubble plate", 84.0, 1.0, { size: 22 });
handText(2935, 458, "column", 84.3, 1.0, { size: 22 });
handText(2905, 484, "Many contact", 84.6, 1.0, { size: 22, color: "#185a94" });
handText(2925, 508, "surfaces", 84.9, 1.0, { size: 22, color: "#185a94" });


// ===== SCENE 3: Reduced Pressure Distillation & Fig. 8.8 (t = 86 to 132 s) =====
handHighlight(3895, 140, 740, 86.5, 2.0);
handText(3895, 115, "8.8.3 Reduced Pressure Distillation", 86.5, 2.5, { size: 44, title: true });

handText(3895, 182, "<b>Use:</b>", 89.5, 1.5, { size: 26, color: "#185a94" });
handText(3895, 214, "Very high b.p. liquids, or liquids", 91.0, 2.5, { size: 24 });
handText(3895, 246, "that <b>decompose</b> at or below b.p.", 93.5, 2.5, { size: 24, color: "#b8252a" });

handText(3895, 290, "<b>Principle:</b>", 96.5, 1.5, { size: 26, color: "#185a94" });
handText(3895, 322, "Boils when vapour pressure", 98.0, 2.0, { size: 24 });
handText(3895, 354, "= external pressure.", 100.0, 2.0, { size: 24 });
handText(3895, 386, "Reduce pressure (vacuum/water", 102.0, 2.5, { size: 24 });
handText(3895, 418, "pump) \u2192 boils <b>below</b> normal b.p.", 104.5, 2.5, { size: 24, color: "#1d6f42" });

handBox(3895, 452, 430, 82, 107.0, 2.0, { color: "#1d6f42", width: 2.5 });
handText(3912, 464, "<b>NCERT Example:</b>", 108.5, 1.5, { size: 24, color: "#1d6f42" });
handText(3912, 496, "<b>Glycerol</b> from <b>spent-lye</b> (soap ind.)", 110.0, 2.5, { size: 23 });

// Fig. 8.8 Apparatus
handCircle(4430, 445, 34, 34, 113.0, 2.0, { color: "#185a94", width: 2.5 });
handLine(4415, 488, 4445, 488, 114.0, 1.0, { color: "#b8252a", width: 2 });
handText(4412, 496, "Heat", 114.5, 1.0, { size: 22, color: "#b8252a" });

// Left neck with stopcock + capillary to regulate air
handLine(4412, 415, 4412, 325, 115.5, 1.2, { width: 2 });
handLine(4426, 415, 4426, 325, 115.5, 1.2, { width: 2 });
handLine(4419, 275, 4419, 455, 116.5, 1.5, { color: "#b8252a", width: 2 });
handBox(4409, 292, 20, 12, 117.5, 1.0, { color: "#b8252a", width: 2 });
handArrow(4419, 252, 4419, 274, 118.0, 1.0, { color: "#b8252a", width: 2 });
handText(4290, 258, "Stopcock", 118.5, 1.5, { size: 21, color: "#b8252a" });
handText(4290, 286, "Capillary", 119.5, 1.5, { size: 21, color: "#b8252a" });
handText(4290, 348, "(regulates", 120.5, 1.0, { size: 20 });
handText(4300, 370, "air)", 121.0, 1.0, { size: 20 });

// Main neck + thermometer
handLine(4436, 413, 4436, 315, 121.5, 1.0, { width: 2 });
handLine(4452, 413, 4452, 315, 121.5, 1.0, { width: 2 });
handLine(4444, 245, 4444, 325, 122.0, 1.2, { color: "#b8252a", width: 2 });
handCircle(4444, 330, 4, 5, 122.5, 0.8, { color: "#b8252a", width: 2 });
handText(4400, 214, "Thermometer", 123.0, 1.5, { size: 22 });

// Condenser + receiver
handLine(4452, 330, 4685, 395, 124.0, 1.5, { width: 2 });
handLine(4495, 330, 4655, 375, 124.8, 1.2, { color: "#185a94", width: 2 });
handLine(4495, 354, 4655, 399, 125.2, 1.2, { color: "#185a94", width: 2 });
handLine(4495, 330, 4495, 354, 125.5, 0.6, { color: "#185a94", width: 2 });
handLine(4655, 375, 4655, 399, 125.5, 0.6, { color: "#185a94", width: 2 });
handArrow(4640, 428, 4640, 395, 126.0, 1.0, { color: "#1d6f42", width: 2 });
handText(4575, 434, "Water IN", 126.5, 1.0, { size: 21, color: "#1d6f42" });
handArrow(4510, 334, 4510, 298, 126.5, 1.0, { color: "#185a94", width: 2 });
handText(4475, 270, "Water OUT", 127.0, 1.0, { size: 21, color: "#185a94" });

handCircle(4715, 435, 28, 28, 127.5, 1.5, { color: "#1d6f42", width: 2.5 });
handLine(4707, 408, 4707, 390, 128.0, 0.8, { width: 2 });
handLine(4723, 408, 4723, 390, 128.0, 0.8, { width: 2 });
handLine(4685, 395, 4712, 405, 128.3, 0.8, { width: 2 });
handText(4680, 468, "Receiver", 128.5, 1.2, { size: 22 });

// Vacuum line + manometer + pump
handLine(4723, 400, 4850, 400, 129.0, 1.0, { color: "#b8252a", width: 2 });
handArrow(4850, 400, 4895, 400, 129.5, 1.0, { color: "#b8252a", width: 2.5 });
handLine(4785, 400, 4785, 345, 129.8, 0.8, { color: "#185a94", width: 2 });
handLine(4775, 345, 4805, 345, 130.0, 0.6, { color: "#185a94", width: 2 });
handLine(4775, 345, 4775, 275, 130.2, 0.8, { color: "#185a94", width: 2 });
handLine(4805, 345, 4805, 275, 130.2, 0.8, { color: "#185a94", width: 2 });
handText(4745, 244, "Manometer", 130.5, 1.0, { size: 22, color: "#185a94" });
handText(4792, 368, "To vacuum", 130.8, 1.0, { size: 21, color: "#b8252a" });
handText(4815, 412, "pump", 131.0, 1.0, { size: 21, color: "#b8252a" });


// ===== SCENE 4: Steam Distillation & Fig. 8.9 (t = 132 to 180 s) =====
handHighlight(295, 940, 500, 132.5, 2.0);
handText(295, 915, "8.8.3 Steam Distillation", 132.5, 2.5, { size: 44, title: true });

handText(295, 982, "<b>Used for substances that are:</b>", 135.5, 2.0, { size: 25, color: "#185a94" });
handText(295, 1014, "\u2022 <b>Steam volatile</b>", 137.5, 2.0, { size: 24 });
handText(295, 1044, "\u2022 <b>Immiscible with water</b>", 139.5, 2.0, { size: 24 });

handText(295, 1086, "<b>Why it boils below b.p.:</b>", 142.0, 2.0, { size: 25, color: "#185a94" });
handText(295, 1118, "Boils when: <b>p = p<sub>1</sub> + p<sub>2</sub></b>", 144.0, 3.0, { size: 26, color: "#b8252a" });
handText(295, 1152, "(p<sub>1</sub> = organic liquid, p<sub>2</sub> = water)", 147.0, 2.5, { size: 23 });
handText(295, 1184, "Since p<sub>1</sub> < p, boils <b>below</b> its b.p.", 149.5, 2.5, { size: 24, color: "#1d6f42" });

handText(295, 1226, "Water-insoluble mixture boils", 152.5, 2.0, { size: 24 });
handText(295, 1256, "close to but <b>below 373 K</b>.", 154.5, 2.5, { size: 24, color: "#b8252a" });
handText(295, 1296, "<b>Ex: Aniline</b> + water \u2192 separating funnel", 157.0, 3.0, { size: 23, color: "#1d6f42" });

// Fig. 8.9 Steam Generator + Safety Tube + Heated Flask + Condenser + Receiver
handCircle(800, 1225, 34, 34, 160.5, 1.5, { color: "#185a94", width: 2.5 });
handLine(768, 1232, 832, 1232, 161.5, 1.0, { color: "#185a94", width: 2 });
handLine(785, 1268, 815, 1268, 162.0, 0.8, { color: "#b8252a", width: 2 });
handText(780, 1274, "Heat", 162.5, 1.0, { size: 21, color: "#b8252a" });
handLine(790, 1192, 790, 1145, 163.0, 1.0, { width: 2 });
handLine(810, 1192, 810, 1145, 163.0, 1.0, { width: 2 });

// Safety tube
handLine(795, 1045, 795, 1245, 163.5, 1.5, { color: "#b8252a", width: 2 });
handText(735, 1020, "Safety tube", 164.5, 1.5, { size: 21, color: "#b8252a" });
handArrow(785, 1055, 793, 1055, 165.0, 0.8, { color: "#b8252a", width: 2 });
handText(660, 1150, "Steam", 165.5, 1.0, { size: 21, color: "#185a94" });
handText(655, 1172, "generator", 166.0, 1.0, { size: 21, color: "#185a94" });

// Delivery tube into heated compound flask
handLine(805, 1145, 805, 1110, 167.0, 0.8, { width: 2 });
handLine(805, 1110, 935, 1110, 167.5, 1.2, { width: 2 });
handLine(935, 1110, 935, 1235, 168.5, 1.2, { width: 2 });

handCircle(945, 1225, 32, 32, 169.5, 1.5, { color: "#1d6f42", width: 2.5 });
handLine(916, 1232, 974, 1232, 170.5, 0.8, { color: "#1d6f42", width: 2 });
handLine(932, 1194, 932, 1130, 171.0, 0.8, { width: 2 });
handLine(958, 1194, 958, 1130, 171.0, 0.8, { width: 2 });
handLine(930, 1268, 960, 1268, 171.5, 0.8, { color: "#b8252a", width: 2 });
handText(925, 1274, "Heat", 171.8, 0.8, { size: 21, color: "#b8252a" });
handText(895, 1302, "Sample flask", 172.2, 1.2, { size: 21 });

// Condenser + Conical receiver
handLine(958, 1135, 1190, 1195, 173.0, 1.5, { width: 2 });
handLine(1015, 1138, 1165, 1176, 174.0, 1.0, { color: "#185a94", width: 2 });
handLine(1015, 1166, 1165, 1204, 174.3, 1.0, { color: "#185a94", width: 2 });
handLine(1015, 1138, 1015, 1166, 174.6, 0.5, { color: "#185a94", width: 2 });
handLine(1165, 1176, 1165, 1204, 174.6, 0.5, { color: "#185a94", width: 2 });
handText(1060, 1116, "Condenser", 175.0, 1.0, { size: 21, color: "#185a94" });
handArrow(1150, 1236, 1150, 1200, 175.5, 1.0, { color: "#1d6f42", width: 2 });
handText(1075, 1242, "Water IN", 176.0, 1.0, { size: 21, color: "#1d6f42" });
handArrow(1030, 1142, 1030, 1102, 175.5, 1.0, { color: "#185a94", width: 2 });
handText(975, 1074, "Water OUT", 176.0, 1.0, { size: 21, color: "#185a94" });

handLine(1190, 1195, 1218, 1218, 177.0, 0.8, { width: 2 });
handLine(1212, 1210, 1212, 1228, 177.3, 0.5, { width: 2 });
handLine(1228, 1210, 1228, 1228, 177.3, 0.5, { width: 2 });
handLine(1212, 1228, 1192, 1280, 177.6, 0.8, { width: 2 });
handLine(1228, 1228, 1248, 1280, 177.6, 0.8, { width: 2 });
handLine(1192, 1280, 1248, 1280, 178.0, 0.8, { width: 2 });
handLine(1197, 1264, 1243, 1264, 178.4, 0.6, { color: "#1d6f42", width: 2 });
handText(1178, 1288, "Conical flask", 178.8, 1.0, { size: 21 });
handText(1165, 1314, "H<sub>2</sub>O + compd", 179.2, 0.8, { size: 20, color: "#1d6f42" });


// ===== SCENE 5: Differential Extraction & Fig. 8.10 (t = 180 to 224 s) =====
handHighlight(2095, 940, 560, 180.5, 2.0);
handText(2095, 915, "8.8.4 Differential Extraction", 180.5, 2.5, { size: 44, title: true });

handText(2095, 982, "<b>Principle:</b>", 183.5, 1.5, { size: 26, color: "#185a94" });
handText(2095, 1014, "Organic compound in <b>aqueous</b>", 185.0, 2.5, { size: 24 });
handText(2095, 1044, "<b>medium</b> shaken with an <b>immiscible</b>", 187.5, 2.5, { size: 24 });
handText(2095, 1074, "<b>organic solvent</b> (more soluble in it).", 190.0, 2.5, { size: 24, color: "#1d6f42" });

handText(2095, 1114, "Two distinct layers form \u2192 separated", 193.0, 2.5, { size: 24 });
handText(2095, 1144, "in a <b>separatory funnel</b>.", 195.5, 2.0, { size: 24, color: "#185a94" });

handText(2095, 1184, "<b>Recovery:</b>", 198.0, 1.5, { size: 25, color: "#185a94" });
handText(2095, 1214, "Remove solvent by distillation/evaporation.", 199.5, 2.5, { size: 23 });

handBox(2095, 1248, 505, 108, 202.5, 2.0, { color: "#b8252a", width: 2.5 });
handText(2112, 1258, "<b>Continuous Extraction:</b>", 203.5, 1.5, { size: 24, color: "#b8252a" });
handText(2112, 1288, "If less soluble in organic solvent, same", 205.5, 2.0, { size: 22 });
handText(2112, 1312, "solvent is <b>repeatedly used</b>.", 207.5, 2.0, { size: 22 });

// Fig. 8.10 Separatory Funnel Before & After
handText(2725, 986, "Fig. 8.10: Separatory Funnel", 209.5, 2.0, { size: 24, color: "#185a94" });

// Funnel 1 (Before, centred at 2750)
handLine(2740, 1025, 2740, 1045, 211.0, 0.8, { width: 2 });
handLine(2760, 1025, 2760, 1045, 211.0, 0.8, { width: 2 });
handLine(2740, 1045, 2690, 1090, 211.5, 1.0, { width: 2.5 });
handLine(2760, 1045, 2810, 1090, 211.5, 1.0, { width: 2.5 });
handLine(2690, 1090, 2742, 1215, 212.2, 1.2, { width: 2.5 });
handLine(2810, 1090, 2758, 1215, 212.2, 1.2, { width: 2.5 });
handLine(2742, 1215, 2742, 1265, 213.0, 0.8, { width: 2 });
handLine(2758, 1215, 2758, 1265, 213.0, 0.8, { width: 2 });
handLine(2732, 1235, 2768, 1235, 213.3, 0.6, { color: "#b8252a", width: 3 });

handLine(2690, 1090, 2810, 1090, 213.6, 0.6, { color: "#185a94", width: 2 });
handLine(2709, 1135, 2791, 1135, 214.0, 0.8, { color: "#185a94", width: 2 });
handText(2714, 1102, "Solvent", 214.4, 1.0, { size: 20, color: "#185a94" });
handText(2724, 1142, "Aq. +", 214.8, 1.0, { size: 19, color: "#b8252a" });
handText(2724, 1164, "Comp.", 215.2, 1.0, { size: 19, color: "#b8252a" });
handText(2675, 1280, "Before extraction", 215.8, 1.2, { size: 22 });

// Shake arrow
handArrow(2825, 1145, 2905, 1145, 216.8, 1.5, { color: "#1d6f42", width: 2.5 });
handText(2836, 1112, "Shake", 217.3, 1.2, { size: 22, color: "#1d6f42" });

// Funnel 2 (After, centred at 2995)
handLine(2985, 1025, 2985, 1045, 218.2, 0.8, { width: 2 });
handLine(3005, 1025, 3005, 1045, 218.2, 0.8, { width: 2 });
handLine(2985, 1045, 2935, 1090, 218.7, 1.0, { width: 2.5 });
handLine(3005, 1045, 3055, 1090, 218.7, 1.0, { width: 2.5 });
handLine(2935, 1090, 2987, 1215, 219.4, 1.2, { width: 2.5 });
handLine(3055, 1090, 3003, 1215, 219.4, 1.2, { width: 2.5 });
handLine(2987, 1215, 2987, 1265, 220.2, 0.8, { width: 2 });
handLine(3003, 1215, 3003, 1265, 220.2, 0.8, { width: 2 });
handLine(2977, 1235, 3013, 1235, 220.5, 0.6, { color: "#b8252a", width: 3 });

handLine(2935, 1090, 3055, 1090, 220.8, 0.6, { color: "#1d6f42", width: 2 });
handLine(2954, 1135, 3036, 1135, 221.2, 0.8, { color: "#1d6f42", width: 2 });
handText(2955, 1092, "Solvent +", 221.6, 1.0, { size: 19, color: "#1d6f42" });
handText(2968, 1112, "Comp.", 222.0, 1.0, { size: 19, color: "#1d6f42" });
handText(2960, 1144, "Aqueous", 222.4, 1.0, { size: 19 });
handText(2973, 1166, "layer", 222.7, 1.0, { size: 19 });
handText(2925, 1280, "After extraction", 223.0, 1.0, { size: 22, color: "#1d6f42" });


// ===== SCENE 6: "When to Choose Which" Summary Table (t = 224 to 268 s) =====
handHighlight(3895, 940, 620, 224.5, 2.0);
handText(3895, 915, "When to Choose Which Method", 224.5, 2.5, { size: 44, title: true });

handBox(3895, 980, 1005, 345, 227.5, 2.0, { color: "#185a94", width: 2.5 });
handLine(3895, 1020, 4900, 1020, 228.5, 1.0, { color: "#185a94", width: 2 });
handLine(4188, 980, 4188, 1325, 229.0, 1.0, { color: "#185a94", width: 1.5 });
handLine(4538, 980, 4538, 1325, 229.0, 1.0, { color: "#185a94", width: 1.5 });

handText(3908, 988, "<b>Method</b>", 229.5, 1.2, { size: 22, color: "#185a94" });
handText(4198, 988, "<b>Principle</b>", 229.8, 1.2, { size: 22, color: "#185a94" });
handText(4548, 988, "<b>Used for / Example</b>", 230.1, 1.2, { size: 22, color: "#185a94" });

// Row 1
handText(3908, 1028, "Sublimation", 231.5, 1.5, { size: 20, color: "#185a94" });
handText(4198, 1028, "Solid \u2192 vapour (no liquid)", 232.5, 1.5, { size: 20 });
handText(4548, 1028, "Sublimable solid (camphor + CaSO<sub>4</sub>)", 233.5, 2.0, { size: 20, color: "#1d6f42" });

// Row 2
handText(3908, 1070, "Crystallisation", 236.0, 1.5, { size: 20, color: "#185a94" });
handText(4198, 1070, "Solubility difference", 237.0, 1.5, { size: 20 });
handText(4548, 1070, "Solids with soluble impurities", 238.0, 2.0, { size: 20, color: "#1d6f42" });

// Row 3
handText(3908, 1112, "Simple distillation", 240.5, 1.5, { size: 20, color: "#185a94" });
handText(4198, 1112, "Large b.p. difference", 241.5, 1.5, { size: 20 });
handText(4548, 1112, "Chloroform (334 K) + aniline (457 K)", 242.5, 2.0, { size: 20, color: "#1d6f42" });

// Row 4
handText(3908, 1154, "Fractional dist.", 245.0, 1.5, { size: 20, color: "#185a94" });
handText(4198, 1154, "Small \u0394b.p.; column", 246.0, 1.5, { size: 20 });
handText(4548, 1154, "Close-boiling liquids; crude oil", 247.0, 2.0, { size: 20, color: "#1d6f42" });

// Row 5
handText(3908, 1196, "Reduced pressure", 249.5, 1.5, { size: 20, color: "#b8252a" });
handText(4198, 1196, "Boils at lowered P", 250.5, 1.5, { size: 20 });
handText(4548, 1196, "High b.p. / decomposing (glycerol)", 251.5, 2.0, { size: 20, color: "#b8252a" });

// Row 6
handText(3908, 1238, "Steam distillation", 254.0, 1.5, { size: 20, color: "#b8252a" });
handText(4198, 1238, "p = p<sub>1</sub> + p<sub>2</sub> (< 373 K)", 255.0, 2.0, { size: 20 });
handText(4548, 1238, "Steam volatile, immiscible (aniline)", 256.5, 2.0, { size: 20, color: "#1d6f42" });

// Row 7
handText(3908, 1280, "Diff. extraction", 259.5, 1.5, { size: 20, color: "#185a94" });
handText(4198, 1280, "Greater sol. in org. solvent", 261.0, 1.5, { size: 20 });
handText(4548, 1280, "Compound in aqueous medium", 262.5, 2.0, { size: 20, color: "#1d6f42" });
}
});
