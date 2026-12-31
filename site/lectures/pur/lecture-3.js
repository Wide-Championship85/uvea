
/*
NARRATION SCRIPT — Unit 8 — Lecture 3: Chromatography
Cue 1 (t = 0 to 42 s):
Welcome to Lecture Three on Chromatography. Chromatography is a vital technique to separate mixtures into their components, purify compounds, and test their purity. The name comes from the Greek word chroma, meaning colour, since it was first used to separate coloured substances in plants. The mixture is applied onto a stationary phase, which may be a solid or a liquid, while a mobile phase, a pure solvent, solvent mixture, or gas, moves slowly over it. Based on principle, two main types are adsorption chromatography, using adsorbents like silica gel or alumina, and partition chromatography. Adsorption is used in column and thin layer chromatography.
Cue 2 (t = 42 to 86 s):
First, column chromatography, shown in Figure eight point one one. An adsorbent, the stationary phase, is packed in a glass tube fitted with a stopcock. The mixture adsorbed on the adsorbent is placed at the top, and an appropriate eluant flows down slowly. Depending on the degree of adsorption, complete separation takes place. The most readily adsorbed component is retained near the top, while less strongly adsorbed components move down to different distances. Look at the three stages: the mixture a plus b plus c at the top separates into distinct bands, with a highest, then b, and c lowest.
Cue 3 (t = 86 to 136 s):
Next is thin layer chromatography, or T L C, in Figure eight point one two. A thin layer, about zero point two millimetres, of silica gel or alumina is spread on a glass plate called a chromatoplate. A small spot is applied about two centimetres above one end, and the plate stands in a closed jar containing eluant. As eluant rises, components move different distances. Relative adsorption is given by the retardation factor, R f, equal to x divided by y, where x is the distance moved by the substance and y is the distance moved by the solvent from the base line. Remember, R f is always less than one. Coloured spots are visible; colourless spots fluoresce under ultraviolet light, turn brown in an iodine jar, or are sprayed with ninhydrin for amino acids.
Cue 4 (t = 136 to 180 s):
Now consider partition chromatography, specifically paper chromatography in Figure eight point one three. It is based on continuous differential partitioning of components between stationary and mobile phases. Watch out for this key concept: special chromatography paper contains water trapped in it, and that trapped water acts as the stationary phase. A strip spotted at the base line hangs from a cardboard lid in a closed jar containing solvent, the mobile phase, which rises by capillary action. The developed strip is called a chromatogram, and colourless spots are detected under ultraviolet light or with a spray reagent.
Cue 5 (t = 180 to 222 s):
Let us review NCERT Exercises eight point one eight, eight point two four, and eight point three nine. In Exercise eight point one eight, compare three techniques: crystallisation depends on solubility differences; distillation depends on boiling point differences, as in chloroform and aniline; and chromatography depends on differential adsorption or partitioning, as in plant pigments on a column. In Exercise eight point two four, paper chromatography works by partition between water trapped in the paper as stationary phase and the rising solvent as mobile phase. And Exercise eight point three nine confirms that chromatography is the best and latest technique for isolation, purification, and separation.
Cue 6 (t = 222 to 266 s):
Let us summarise all three chromatographic techniques side by side. Column chromatography and T L C are adsorption chromatography using silica gel or alumina as the solid stationary phase and a liquid eluant as the mobile phase. Paper chromatography is partition chromatography where water trapped in the paper is the stationary phase and a solvent rises by capillary action. Keep three exam traps in mind: first, R f equals x over y and is always less than one; second, iodine vapour gives brown spots and ninhydrin detects amino acids; and third, in paper chromatography, trapped water is the stationary phase.
COVERAGE:
8.8.5 Chromatography principle, chroma, stationary & mobile phases, adsorption & partition, silica gel & alumina, column & TLC overview (pur8-0 to pur8-4): Cue 1
Column Chromatography & Fig. 8.11 three stages (pur9-0 to pur9-2): Cue 2
Thin Layer Chromatography, Fig. 8.12(a) & 8.12(b), Rf = x/y < 1, UV, iodine, ninhydrin (pur10-0 to pur10-5): Cue 3
Partition (Paper) Chromatography & Fig. 8.13 two shapes (pur11-0 to pur11-3): Cue 4
Exercises 8.18, 8.24 & 8.39 (pur31-0, pur32-3, pur34-4): Cue 5
Comparison Table & Exam Traps (pur28-1, pur10-3, pur10-5, pur11-1): Cue 6
SELF-CHECK:
CHECK 0: PASS
CHECK 1: PASS
CHECK 2: PASS
CHECK 3: PASS
CHECK 4: PASS
CHECK 5: PASS
*/
registerLecture({
title: "Unit 8 — Lecture 3: Chromatography",
audioSrc: "",
totalDuration: 266,
camCues: [
{ t: 0, cx: 800, cy: 360, w: 1080, h: 560, caption: "Chromatography separates, purifies, and tests purity using stationary and mobile phases via adsorption or partition." },
{ t: 42, cx: 2600, cy: 360, w: 1080, h: 560, caption: "Column chromatography (Figure 8.11) separates mixture a + b + c into bands according to adsorption strength." },
{ t: 86, cx: 4400, cy: 360, w: 1080, h: 560, caption: "Thin layer chromatography (Figure 8.12) defines Rf = x/y < 1 and uses UV, iodine, or ninhydrin detection." },
{ t: 136, cx: 800, cy: 1160, w: 1080, h: 560, caption: "Paper chromatography (Figure 8.13) is partition chromatography with trapped water as stationary phase." },
{ t: 180, cx: 2600, cy: 1160, w: 1080, h: 560, caption: "NCERT Exercises 8.18, 8.24, and 8.39 summarise principles of purification and chromatography." },
{ t: 222, cx: 4400, cy: 1160, w: 1080, h: 560, caption: "Comparison of column, TLC, and paper chromatography with key exam traps." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {// ===== SCENE 1: Chromatography Principle & Types (t = 0 to 42 s) =====
handHighlight(295, 140, 520, 0.5, 2.0);
handText(295, 115, "8.8.5 Chromatography", 0.5, 2.5, { size: 44, title: true });

handText(295, 182, "<b>Uses:</b> Separate mixtures, purify", 3.5, 2.5, { size: 24, color: "#185a94" });
handText(295, 212, "compounds, and <b>test purity</b>.", 5.5, 2.0, { size: 24, color: "#185a94" });
handText(295, 248, "Greek <i>chroma</i> = colour (plant pigments).", 7.5, 2.5, { size: 23 });

handBox(295, 290, 480, 242, 10.5, 2.0, { color: "#185a94", width: 2.5 });
handText(315, 306, "<b>Two Phases:</b>", 11.5, 1.5, { size: 25, color: "#185a94" });
handText(315, 344, "1. <b>Stationary phase:</b>", 13.0, 2.0, { size: 24 });
handText(335, 374, "Solid or liquid (mixture applied here).", 15.0, 2.5, { size: 22 });
handText(315, 422, "2. <b>Mobile phase:</b>", 17.5, 2.0, { size: 24, color: "#1d6f42" });
handText(335, 452, "Pure solvent, solvent mixture,", 19.5, 2.0, { size: 22 });
handText(335, 482, "or gas (moves slowly over it).", 21.5, 2.0, { size: 22 });

handBox(805, 182, 495, 130, 24.0, 2.0, { color: "#1d6f42", width: 2.5 });
handText(825, 198, "<b>Two Main Categories:</b>", 25.0, 1.5, { size: 25, color: "#1d6f42" });
handText(825, 236, "\u2022 <b>Adsorption chromatography</b>", 26.5, 2.0, { size: 24 });
handText(825, 270, "\u2022 <b>Partition chromatography</b>", 28.5, 2.0, { size: 24 });

handBox(805, 330, 495, 202, 31.0, 2.0, { color: "#b8252a", width: 2.5 });
handText(825, 344, "<b>Adsorption Principle:</b>", 32.0, 1.5, { size: 25, color: "#b8252a" });
handText(825, 380, "Different compounds adsorbed to", 33.5, 2.0, { size: 23 });
handText(825, 408, "different degrees on adsorbent.", 35.0, 2.0, { size: 23 });
handText(825, 442, "Adsorbents: <b>silica gel, alumina</b>.", 37.0, 2.0, { size: 23, color: "#185a94" });
handText(825, 476, "Techniques: <b>Column</b> & <b>TLC</b>.", 39.0, 2.5, { size: 23, color: "#1d6f42" });


// ===== SCENE 2: Column Chromatography & Fig. 8.11 (t = 42 to 86 s) =====
handHighlight(2095, 140, 620, 42.5, 2.0);
handText(2095, 115, "Column Chromatography (Fig. 8.11)", 42.5, 2.5, { size: 44, title: true });

handText(2095, 185, "<b>Method:</b>", 45.5, 1.5, { size: 26, color: "#185a94" });
handText(2095, 218, "Adsorbent packed in glass tube", 47.0, 2.5, { size: 24 });
handText(2095, 248, "fitted with a <b>stopcock</b>.", 49.0, 2.0, { size: 24 });
handText(2095, 290, "Mixture adsorbed at top; <b>eluant</b>", 51.5, 2.5, { size: 24 });
handText(2095, 320, "(liquid / mixture) flows down slowly.", 53.5, 2.5, { size: 24 });

handBox(2095, 365, 475, 165, 56.5, 2.0, { color: "#b8252a", width: 2.5 });
handText(2115, 380, "<b>Order of Separation:</b>", 58.0, 2.0, { size: 25, color: "#b8252a" });
handText(2115, 418, "\u2022 <b>Most readily adsorbed (a):</b>", 60.0, 2.5, { size: 23, color: "#185a94" });
handText(2135, 446, "retained near the <b>top</b>.", 62.0, 2.0, { size: 23 });
handText(2115, 478, "\u2022 <b>Least adsorbed (c):</b> moves <b>lowest</b>.", 64.0, 2.5, { size: 23, color: "#1d6f42" });

// Fig. 8.11 Three Stages (x = 2620 to 3080)
handText(2680, 182, "<b>Fig. 8.11: Three Stages</b>", 66.5, 2.0, { size: 25, color: "#185a94" });

// Stage 1 (x = 2670)
handArrow(2670, 212, 2670, 236, 68.5, 1.0, { color: "#185a94", width: 2 });
handText(2585, 214, "Eluant", 69.0, 1.0, { size: 19, color: "#185a94" });
handLine(2650, 240, 2650, 445, 69.5, 1.2, { width: 2 });
handLine(2690, 240, 2690, 445, 69.5, 1.2, { width: 2 });
handLine(2650, 445, 2665, 462, 70.0, 0.5, { width: 2 });
handLine(2690, 445, 2675, 462, 70.0, 0.5, { width: 2 });
handLine(2665, 462, 2665, 490, 70.3, 0.5, { width: 2 });
handLine(2675, 462, 2675, 490, 70.3, 0.5, { width: 2 });
handLine(2658, 474, 2682, 474, 70.5, 0.5, { color: "#b8252a", width: 3 });
handBox(2652, 260, 36, 22, 71.0, 1.0, { color: "#b8252a", width: 2 });
handText(2698, 262, "a+b+c", 71.5, 1.0, { size: 19, color: "#b8252a" });
handText(2640, 502, "Stage 1", 72.0, 1.0, { size: 21 });

handArrow(2720, 350, 2765, 350, 73.0, 1.0, { color: "#1d6f42", width: 2 });

// Stage 2 (x = 2815)
handLine(2795, 240, 2795, 445, 74.0, 1.0, { width: 2 });
handLine(2835, 240, 2835, 445, 74.0, 1.0, { width: 2 });
handLine(2795, 445, 2810, 462, 74.4, 0.5, { width: 2 });
handLine(2835, 445, 2820, 462, 74.4, 0.5, { width: 2 });
handLine(2810, 462, 2810, 490, 74.7, 0.5, { width: 2 });
handLine(2820, 462, 2820, 490, 74.7, 0.5, { width: 2 });
handLine(2803, 474, 2827, 474, 75.0, 0.4, { color: "#b8252a", width: 3 });
handBox(2797, 275, 36, 20, 75.5, 0.8, { color: "#185a94", width: 2 });
handText(2842, 272, "a", 75.8, 0.8, { size: 20, color: "#185a94" });
handBox(2797, 305, 36, 20, 76.2, 0.8, { color: "#b8252a", width: 2 });
handText(2842, 302, "b", 76.5, 0.8, { size: 20, color: "#b8252a" });
handBox(2797, 335, 36, 20, 76.9, 0.8, { color: "#1d6f42", width: 2 });
handText(2842, 332, "c", 77.2, 0.8, { size: 20, color: "#1d6f42" });
handText(2785, 502, "Stage 2", 77.6, 1.0, { size: 21 });

handArrow(2870, 350, 2915, 350, 78.5, 1.0, { color: "#1d6f42", width: 2 });

// Stage 3 (x = 2965)
handLine(2945, 240, 2945, 445, 79.5, 1.0, { width: 2 });
handLine(2985, 240, 2985, 445, 79.5, 1.0, { width: 2 });
handLine(2945, 445, 2960, 462, 79.8, 0.5, { width: 2 });
handLine(2985, 445, 2970, 462, 79.8, 0.5, { width: 2 });
handLine(2960, 462, 2960, 490, 80.1, 0.5, { width: 2 });
handLine(2970, 462, 2970, 490, 80.1, 0.5, { width: 2 });
handLine(2953, 474, 2977, 474, 80.4, 0.4, { color: "#b8252a", width: 3 });
handBox(2947, 275, 36, 20, 81.0, 0.8, { color: "#185a94", width: 2 });
handText(2994, 272, "a (top)", 81.4, 0.8, { size: 20, color: "#185a94" });
handBox(2947, 335, 36, 20, 82.0, 0.8, { color: "#b8252a", width: 2 });
handText(2994, 332, "b", 82.4, 0.8, { size: 20, color: "#b8252a" });
handBox(2947, 395, 36, 20, 83.0, 0.8, { color: "#1d6f42", width: 2 });
handText(2994, 392, "c (low)", 83.4, 0.8, { size: 20, color: "#1d6f42" });
handText(2935, 502, "Stage 3", 84.0, 1.0, { size: 21 });


// ===== SCENE 3: Thin Layer Chromatography (TLC) & Fig. 8.12 (t = 86 to 136 s) =====
handHighlight(3895, 140, 640, 86.5, 2.0);
handText(3895, 115, "Thin Layer Chromatography (TLC)", 86.5, 2.5, { size: 44, title: true });

handText(3895, 182, "<b>Chromatoplate:</b> ~<b>0.2 mm</b> layer of", 89.5, 2.5, { size: 23, color: "#185a94" });
handText(3895, 210, "silica gel / alumina on glass plate.", 91.5, 2.0, { size: 23 });
handText(3895, 242, "Spot placed <b>2 cm</b> above one end.", 93.5, 2.5, { size: 23 });

handBox(3895, 276, 480, 108, 96.5, 2.0, { color: "#b8252a", width: 2.5 });
handText(3915, 288, "<b>Retardation factor (R<sub>f</sub>):</b>", 98.0, 2.0, { size: 24, color: "#b8252a" });
handText(3915, 322, "R<sub>f</sub> = x / y = (dist. of spot) / (dist. of solvent)", 100.0, 3.0, { size: 21 });
handText(3915, 352, "<b>TRAP: R<sub>f</sub> is ALWAYS less than 1!</b>", 103.5, 2.5, { size: 22, color: "#b8252a" });

handBox(3895, 398, 480, 134, 106.5, 2.0, { color: "#1d6f42", width: 2.5 });
handText(3915, 410, "<b>Detection of Colourless Spots:</b>", 108.0, 2.0, { size: 23, color: "#1d6f42" });
handText(3915, 442, "\u2022 Fluoresce under <b>UV light</b>", 110.0, 2.0, { size: 22 });
handText(3915, 470, "\u2022 <b>Iodine crystals</b> jar \u2192 <b>brown</b> spots", 112.0, 2.5, { size: 22 });
handText(3915, 498, "\u2022 Amino acids \u2192 <b>ninhydrin</b> spray", 114.5, 2.5, { size: 22, color: "#185a94" });

// Fig. 8.12(a) TLC Jar
handText(4415, 182, "<b>Fig. 8.12(a)</b>", 117.5, 1.5, { size: 22, color: "#185a94" });
handBox(4415, 225, 165, 240, 118.5, 1.5, { width: 2.5 });
handLine(4405, 225, 4590, 225, 119.5, 0.8, { color: "#185a94", width: 3 });
handLine(4415, 425, 4580, 425, 120.2, 0.8, { color: "#1d6f42", width: 2 });
handText(4430, 434, "Eluant", 120.8, 0.8, { size: 20, color: "#1d6f42" });
// Plate inside jar
handBox(4465, 250, 65, 200, 121.5, 1.2, { color: "#185a94", width: 2 });
handLine(4465, 405, 4530, 405, 122.3, 0.8, { width: 1.5 });
handCircle(4497, 405, 5, 5, 122.8, 0.8, { color: "#b8252a", width: 2.5 });
handArrow(4448, 390, 4448, 310, 123.5, 1.0, { color: "#1d6f42", width: 2 });
handText(4415, 480, "Closed jar", 124.2, 1.0, { size: 21 });

// Fig. 8.12(b) Developed Plate with x and y
handText(4660, 182, "<b>Fig. 8.12(b) Developed</b>", 125.5, 1.5, { size: 22, color: "#185a94" });
handBox(4685, 225, 120, 240, 126.5, 1.5, { color: "#185a94", width: 2.5 });
// Solvent front (y) & base line
handLine(4685, 255, 4805, 255, 127.8, 1.0, { color: "#1d6f42", width: 2 });
handText(4814, 242, "Solvent front", 128.5, 1.2, { size: 19, color: "#1d6f42" });
handLine(4685, 435, 4805, 435, 129.5, 1.0, { width: 2 });
handText(4814, 424, "Base line", 130.0, 1.0, { size: 19 });
// Spot at y = 325
handCircle(4745, 325, 9, 9, 131.0, 1.0, { color: "#b8252a", width: 2.5 });
handText(4814, 314, "Spot", 131.5, 1.0, { size: 19, color: "#b8252a" });
// Arrows for x and y
handArrow(4718, 435, 4718, 325, 132.5, 1.2, { color: "#b8252a", width: 2 });
handText(4696, 370, "x", 133.2, 0.8, { size: 22, color: "#b8252a", weight: "bold" });
handArrow(4775, 435, 4775, 255, 133.8, 1.2, { color: "#1d6f42", width: 2 });
handText(4782, 336, "y", 134.5, 0.8, { size: 22, color: "#1d6f42", weight: "bold" });
handText(4685, 480, "R<sub>f</sub> = x / y < 1", 135.0, 1.0, { size: 22, color: "#b8252a", weight: "bold" });


// ===== SCENE 4: Partition (Paper) Chromatography & Fig. 8.13 (t = 136 to 180 s) =====
handHighlight(295, 940, 620, 136.5, 2.0);
handText(295, 915, "Paper Chromatography (Fig. 8.13)", 136.5, 2.5, { size: 44, title: true });

handText(295, 982, "<b>Principle: Partition chromatography</b>", 139.5, 2.0, { size: 24, color: "#185a94" });
handText(295, 1014, "Continuous differential partitioning", 141.5, 2.5, { size: 23 });
handText(295, 1044, "between stationary & mobile phases.", 144.0, 2.5, { size: 23 });

handBox(295, 1082, 485, 102, 146.5, 2.0, { color: "#b8252a", width: 2.5 });
handText(315, 1094, "<b>KEY EXAM FACT:</b>", 148.0, 1.5, { size: 23, color: "#b8252a" });
handText(315, 1126, "Chromatography paper has <b>water trapped</b>", 150.0, 2.5, { size: 22 });
handText(315, 1154, "<b>in it</b> \u2192 acts as the <b>stationary phase</b>!", 152.5, 2.5, { size: 22, color: "#185a94" });

handText(295, 1200, "<b>Mobile phase:</b> solvent rises by", 155.5, 2.0, { size: 23, color: "#1d6f42" });
handText(295, 1230, "<b>capillary action</b> over the base spot.", 157.5, 2.5, { size: 23 });
handText(295, 1268, "Developed strip = <b>chromatogram</b>.", 160.0, 2.0, { size: 23, color: "#185a94" });
handText(295, 1298, "Colourless spots: UV or spray reagent.", 162.0, 2.0, { size: 22 });

// Fig. 8.13 Paper Chromatography (Two paper shapes)
handText(855, 982, "<b>Fig. 8.13: Paper Chromatography</b>", 164.5, 2.0, { size: 24, color: "#185a94" });

// Jar 1 (rectangular strip)
handBox(830, 1030, 195, 250, 166.5, 1.5, { width: 2.5 });
handLine(820, 1030, 1035, 1030, 167.5, 0.8, { color: "#b8252a", width: 4 });
handText(855, 1004, "Cardboard lid", 168.2, 1.0, { size: 19, color: "#b8252a" });
handLine(830, 1245, 1025, 1245, 169.0, 0.8, { color: "#1d6f42", width: 2 });
handBox(895, 1035, 65, 232, 169.8, 1.2, { color: "#185a94", width: 2 });
handLine(895, 1225, 960, 1225, 170.8, 0.6, { width: 1.5 });
handCircle(927, 1225, 5, 5, 171.3, 0.6, { color: "#b8252a", width: 2.5 });
handArrow(865, 1210, 865, 1110, 172.0, 1.0, { color: "#1d6f42", width: 2 });
handText(855, 1288, "Strip + spot", 172.8, 1.0, { size: 20 });

// Jar 2 (second shape of paper)
handBox(1075, 1030, 195, 250, 173.8, 1.5, { width: 2.5 });
handLine(1065, 1030, 1280, 1030, 174.5, 0.8, { color: "#b8252a", width: 4 });
handLine(1075, 1245, 1270, 1245, 175.0, 0.8, { color: "#1d6f42", width: 2 });
handLine(1152, 1035, 1192, 1035, 175.5, 0.6, { color: "#185a94", width: 2 });
handLine(1152, 1035, 1125, 1265, 176.2, 1.0, { color: "#185a94", width: 2 });
handLine(1192, 1035, 1220, 1265, 176.2, 1.0, { color: "#185a94", width: 2 });
handLine(1125, 1265, 1220, 1265, 177.0, 0.6, { color: "#185a94", width: 2 });
handLine(1132, 1225, 1212, 1225, 177.5, 0.6, { width: 1.5 });
handCircle(1172, 1225, 5, 5, 178.0, 0.6, { color: "#b8252a", width: 2.5 });
handText(1100, 1288, "2nd shape", 178.8, 1.0, { size: 20 });


// ===== SCENE 5: Exercises 8.18, 8.24 & 8.39 (t = 180 to 222 s) =====
handHighlight(2095, 940, 610, 180.5, 2.0);
handText(2095, 915, "NCERT Exercises 8.18, 8.24 & 8.39", 180.5, 2.5, { size: 44, title: true });

handBox(2095, 982, 1005, 175, 183.5, 2.0, { color: "#185a94", width: 2.5 });
handText(2115, 994, "<b>Exercise 8.18: Principles & Examples</b>", 185.0, 2.0, { size: 25, color: "#185a94" });
handText(2115, 1032, "1. <b>Crystallisation:</b> solubility difference (hot solvent \u2192 cool \u2192 filter)", 187.5, 4.0, { size: 22 });
handText(2115, 1070, "2. <b>Distillation:</b> boiling point difference (chloroform + aniline)", 191.5, 4.0, { size: 22 });
handText(2115, 1108, "3. <b>Chromatography:</b> differential adsorption/partition (plant pigments)", 195.5, 4.0, { size: 22, color: "#1d6f42" });

handBox(2095, 1175, 1005, 92, 200.0, 2.0, { color: "#1d6f42", width: 2.5 });
handText(2115, 1186, "<b>Exercise 8.24: Paper Chromatography</b>", 201.5, 2.0, { size: 24, color: "#1d6f42" });
handText(2115, 1220, "Based on <b>partition</b>: water trapped in paper (stationary) & solvent", 204.0, 4.0, { size: 22 });
handText(2115, 1244, "rising by capillary action (mobile) distribute components differently.", 208.0, 4.0, { size: 22 });

handBox(2095, 1280, 1005, 52, 212.5, 2.0, { color: "#b8252a", width: 2.5 });
handText(2115, 1292, "<b>Ex. 8.39:</b> Best & latest technique for isolation, purification & separation = <b>Chromatography</b>", 214.5, 5.0, { size: 22, color: "#b8252a" });


// ===== SCENE 6: Chromatography Summary & Traps (t = 222 to 266 s) =====
handHighlight(3895, 940, 620, 222.5, 2.0);
handText(3895, 915, "Chromatography Summary & Traps", 222.5, 2.5, { size: 44, title: true });

handBox(3895, 982, 1005, 198, 225.5, 2.0, { color: "#185a94", width: 2.5 });
handLine(3895, 1020, 4900, 1020, 226.5, 1.0, { color: "#185a94", width: 2 });
handLine(4115, 982, 4115, 1180, 227.0, 1.0, { color: "#185a94", width: 1.5 });
handLine(4305, 982, 4305, 1180, 227.0, 1.0, { color: "#185a94", width: 1.5 });
handLine(4605, 982, 4605, 1180, 227.0, 1.0, { color: "#185a94", width: 1.5 });

handText(3908, 990, "<b>Technique</b>", 227.5, 1.0, { size: 21, color: "#185a94" });
handText(4128, 990, "<b>Type</b>", 227.8, 1.0, { size: 21, color: "#185a94" });
handText(4318, 990, "<b>Stationary Phase</b>", 228.1, 1.0, { size: 21, color: "#185a94" });
handText(4618, 990, "<b>Key Note</b>", 228.4, 1.0, { size: 21, color: "#185a94" });

handText(3908, 1032, "Column", 229.5, 1.5, { size: 21, color: "#185a94" });
handText(4128, 1032, "Adsorption", 230.5, 1.5, { size: 21 });
handText(4318, 1032, "Silica gel / alumina (tube)", 231.5, 2.0, { size: 20 });
handText(4618, 1032, "Most adsorbed at top", 233.0, 2.0, { size: 20, color: "#1d6f42" });

handText(3908, 1082, "TLC", 235.5, 1.5, { size: 21, color: "#185a94" });
handText(4128, 1082, "Adsorption", 236.5, 1.5, { size: 21 });
handText(4318, 1082, "0.2 mm layer on glass", 237.5, 2.0, { size: 20 });
handText(4618, 1082, "R<sub>f</sub> = x/y < 1; UV/I<sub>2</sub>", 239.0, 2.5, { size: 20, color: "#1d6f42" });

handText(3908, 1132, "Paper", 242.0, 1.5, { size: 21, color: "#185a94" });
handText(4128, 1132, "Partition", 243.0, 1.5, { size: 21 });
handText(4318, 1132, "Water trapped in paper", 244.0, 2.5, { size: 20, color: "#b8252a" });
handText(4618, 1132, "Solvent rises by capillary", 246.0, 2.5, { size: 20, color: "#1d6f42" });

handBox(3895, 1200, 1005, 130, 249.0, 2.0, { color: "#b8252a", width: 2.5 });
handText(3915, 1212, "<b>MUST-KNOW EXAM TRAPS:</b>", 250.5, 2.0, { size: 24, color: "#b8252a" });
handText(3915, 1246, "1. R<sub>f</sub> = x / y is ALWAYS < 1.   2. I<sub>2</sub> vapour \u2192 brown spots; ninhydrin \u2192 amino acids.", 253.0, 4.5, { size: 22 });
handText(3915, 1280, "3. In paper chromatography, stationary phase is <b>trapped water</b>!", 258.0, 4.5, { size: 22, color: "#185a94" });
}
});
