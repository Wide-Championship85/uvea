/*
NARRATION SCRIPT — Unit 8 — Lecture 5: Quantitative Analysis I
Cue 1 (t = 0 to 40 s):
Welcome to Lecture Five on Quantitative Analysis One. Quantitative analysis determines the mass percentage of elements present in an organic compound, which is needed to find empirical and molecular formulas. Carbon and hydrogen are estimated in one experiment by burning a known mass m of the compound in excess oxygen and copper two oxide. Carbon oxidises to carbon dioxide and hydrogen oxidises to water. Water is absorbed in a weighed U-tube of anhydrous calcium chloride, and carbon dioxide in a weighed U-tube of concentrated potassium hydroxide. From their mass increases m one and m two, we get percentage of C and percentage of H.
Cue 2 (t = 40 to 84 s):
Look at Figure eight point one four, the combustion train for carbon and hydrogen. Pure dry oxygen enters from the left and passes over the organic sample held in a platinum boat inside the combustion tube, followed by copper two oxide pellets heated in a furnace. The gases then pass through two U-tubes in series: first the anhydrous calcium chloride U-tube to trap water, and second the concentrated potassium hydroxide U-tube to trap carbon dioxide, while excess oxygen escapes. Remember Exercise eight point three zero: carbon dioxide is acidic, so it reacts with basic potassium hydroxide to form potassium carbonate and water.
Cue 3 (t = 84 to 126 s):
Now let us solve NCERT Problem eight point two zero step by step. Given: mass of organic compound m equals zero point two four six grams; mass of carbon dioxide m two equals zero point one nine eight grams; and mass of water m one equals zero point one zero one four grams. First, percentage of carbon equals twelve times zero point one nine eight times one hundred, divided by forty-four times zero point two four six, giving twenty-one point nine five percent. Second, percentage of hydrogen equals two times zero point one zero one four times one hundred, divided by eighteen times zero point two four six, giving four point five eight percent.
Cue 4 (t = 126 to 172 s):
Next is nitrogen estimation by the Dumas method. The nitrogen-containing compound is heated with copper oxide in an atmosphere of carbon dioxide, yielding free nitrogen along with carbon dioxide and water. Any traces of nitrogen oxides are reduced back to nitrogen over heated copper gauze. The gas mixture is collected over aqueous potassium hydroxide, which absorbs carbon dioxide, while nitrogen collects at the top of the graduated tube. To calculate percentage of nitrogen, subtract aqueous tension from atmospheric pressure to get p one, convert volume V one to volume V at S T P, and use twenty-two thousand four hundred millilitres of nitrogen at S T P weighs twenty-eight grams.
Cue 5 (t = 172 to 220 s):
Look at Figure eight point one five, the Dumas apparatus. Carbon dioxide gas enters from the left into a combustion tube heated in a furnace. Inside the tube from left to right are copper oxide gauze, the sample mixed with copper oxide, coarse copper oxide, and reduced copper gauze at the exit to convert any nitrogen oxides into nitrogen gas. The emerging gases enter a nitrometer over a mercury seal. The graduated nitrometer tube contains aqueous potassium hydroxide, which absorbs carbon dioxide completely, allowing pure nitrogen gas to collect at the top above the solution.
Cue 6 (t = 220 to 266 s):
Now let us solve NCERT Problem eight point two one step by step. Given: mass of compound m equals zero point three grams; volume of nitrogen V one equals fifty millilitres at three hundred Kelvin and seven hundred fifteen millimetres pressure; aqueous tension is fifteen millimetres. First, the exam trap: subtract aqueous tension, so actual pressure p one equals seven hundred fifteen minus fifteen, which is seven hundred millimetres. Next, volume at S T P equals two hundred seventy-three times seven hundred times fifty, divided by three hundred times seven hundred sixty, giving forty-one point nine millilitres. Finally, percentage of nitrogen equals twenty-eight times forty-one point nine times one hundred, divided by twenty-two thousand four hundred times zero point three, giving seventeen point four six percent.
COVERAGE:
8.10 Purpose & 8.10.1 C and H estimation principle, combustion reaction, U-tubes & formulas (pur17-0, pur17-1, pur17-2, pur17-4): Cue 1
Fig. 8.14 Combustion train for C and H & Exercise 8.30 (pur17-2, pur17-3, pur33-3): Cue 2
Problem 8.20 worked step by step (pur18-0): Cue 3
8.10.2 Nitrogen: Dumas method principle, equation, Cu gauze, aq. KOH, STP & % N formulas (pur19-0, pur19-1, pur19-2, pur19-4): Cue 4
Fig. 8.15 Dumas apparatus (pur19-2, pur19-3): Cue 5
Problem 8.21 worked step by step (pur20-0): Cue 6
SELF-CHECK:
CHECK 0: PASS
CHECK 1: PASS
CHECK 2: PASS
CHECK 3: PASS
CHECK 4: PASS
CHECK 5: PASS
*/
registerLecture({
title: "Unit 8 — Lecture 5: Quantitative Analysis I",
audioSrc: "",
totalDuration: 266,
camCues: [
{ t: 0, cx: 800, cy: 360, w: 1080, h: 560, caption: "Quantitative estimation of carbon and hydrogen by combustion to CO2 and H2O and absorption in KOH and CaCl2." },
{ t: 40, cx: 2600, cy: 360, w: 1080, h: 560, caption: "Figure 8.14 shows the C and H combustion train with CaCl2 and KOH U-tubes in series (Exercise 8.30)." },
{ t: 84, cx: 4400, cy: 360, w: 1080, h: 560, caption: "Step-by-step solution of NCERT Problem 8.20 for percentage of carbon and hydrogen." },
{ t: 126, cx: 800, cy: 1160, w: 1080, h: 560, caption: "Dumas method converts nitrogen to free N2 gas, collected over aqueous KOH, using 22400 mL = 28 g." },
{ t: 172, cx: 2600, cy: 1160, w: 1080, h: 560, caption: "Figure 8.15 shows the Dumas combustion tube and nitrometer over aqueous KOH." },
{ t: 220, cx: 4400, cy: 1160, w: 1080, h: 560, caption: "Step-by-step solution of NCERT Problem 8.21 using aqueous tension correction and STP conversion." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
// ===== SCENE: 8.10 Quantitative Analysis (t = 0 to 40 s) =====
handHighlight(295, 140, 640, 0.5, 2.0);
handText(295, 115, "8.10 Quantitative Analysis", 0.5, 2.5, { size: 44, title: true });
handText(295, 182, "Finds the <b>mass per cent</b> of each element →", 3.5, 3.0, { size: 24, color: "#185a94" });
handText(295, 214, "needed for empirical and molecular formulae.", 4.1, 2.8, { size: 24, color: "#185a94" });
handText(295, 265, "<b>Carbon and hydrogen</b> are estimated in one experiment:", 8.8, 3.7, { size: 24, color: "#1d6f42" });
handText(295, 310, "Burn <b>m g</b> in excess O<sub>2</sub> and CuO:", 12.1, 3.0, { size: 23 });
handText(295, 344, "C<sub>x</sub>H<sub>y</sub> + (x + y/4)O<sub>2</sub> → xCO<sub>2</sub> + (y/2)H<sub>2</sub>O", 12.7, 4.0, { size: 24 });
handText(295, 395, "H<sub>2</sub>O absorbed in <b>anhydrous CaCl<sub>2</sub></b> U-tube  (m<sub>1</sub> g)", 20.1, 4.0, { size: 22 });
handText(295, 427, "CO<sub>2</sub> absorbed in conc. <b>KOH</b> U-tube  (m<sub>2</sub> g)", 20.7, 4.0, { size: 22 });
handBox(285, 477, 1010, 110, 29.0, 1.5, { width: 2.5, color: "#b8252a" });
handText(305, 489, "<b>% C = (12 × m<sub>2</sub> × 100) / (44 × m)</b>", 29.6, 3.1, { size: 25, color: "#b8252a" });
handText(305, 535, "<b>% H = (2 × m<sub>1</sub> × 100) / (18 × m)</b>", 30.2, 3.1, { size: 25, color: "#b8252a" });

// ===== SCENE: Fig. 8.14: C and H Apparatus (t = 40 to 84 s) =====
handHighlight(2095, 140, 680, 40.5, 2.0);
handText(2095, 115, "Fig. 8.14: C and H Apparatus", 40.5, 2.5, { size: 44, title: true });
handText(2095, 275, "Pure dry O<sub>2</sub>", 43.5, 1.4, { size: 21, color: "#185a94" });
handArrow(2095, 345, 2205, 345, 43.8, 0.8, { width: 2.5, color: "#185a94" });
handLine(2205, 315, 2615, 315, 45.7, 0.8, { width: 2.5 });
handLine(2205, 375, 2615, 375, 45.9, 0.8, { width: 2.5 });
handLine(2205, 315, 2205, 375, 46.2, 0.8, { width: 2.5 });
handText(2255, 245, "Combustion tube", 47.5, 1.0, { size: 21, color: "#185a94" });
handBox(2270, 350, 60, 24, 48.3, 1.5, { width: 2, color: "#b8252a" });
handText(2205, 385, "Sample in <b>Pt boat</b>", 48.9, 1.5, { size: 19, color: "#b8252a" });
handBox(2375, 321, 150, 48, 50.6, 1.5, { width: 2, color: "#b8252a" });
handText(2395, 420, "<b>CuO</b> pellets (heated)", 51.2, 1.7, { size: 19, color: "#1d6f42" });
handText(2425, 283, "<b>Furnace</b>", 51.8, 1.0, { size: 19, color: "#b8252a" });
handArrow(2615, 345, 2655, 345, 54.3, 0.8, { width: 2.5, color: "#185a94" });
handLine(2655, 285, 2655, 385, 54.6, 0.8, { width: 2.5, color: "#185a94" });
handLine(2705, 285, 2705, 385, 54.8, 0.8, { width: 2.5, color: "#185a94" });
handLine(2655, 385, 2705, 385, 55.1, 0.8, { width: 2.5, color: "#185a94" });
handText(2585, 395, "<b>Anhydrous CaCl<sub>2</sub></b>", 56.7, 2.1, { size: 19, color: "#185a94" });
handText(2595, 423, "U-tube → H<sub>2</sub>O", 57.3, 1.4, { size: 19 });
handLine(2705, 285, 2855, 285, 60.6, 0.8, { width: 2.5, color: "#185a94" });
handLine(2855, 285, 2855, 385, 60.9, 0.8, { width: 2.5, color: "#1d6f42" });
handLine(2905, 285, 2905, 385, 61.1, 0.8, { width: 2.5, color: "#1d6f42" });
handLine(2855, 385, 2905, 385, 61.4, 0.8, { width: 2.5, color: "#1d6f42" });
handText(2825, 395, "<b>conc. KOH</b>", 63.0, 1.0, { size: 19, color: "#1d6f42" });
handText(2825, 423, "U-tube → CO<sub>2</sub>", 63.6, 1.4, { size: 19 });
handArrow(2905, 285, 2975, 285, 62.1, 0.8, { width: 2.5, color: "#1d6f42" });
handText(2980, 270, "excess O<sub>2</sub>", 64.8, 1.2, { size: 19 });
handBox(2085, 485, 1010, 100, 67.6, 1.5, { width: 2.5, color: "#b8252a" });
handText(2105, 497, "<b>Ex. 8.30:</b> CO<sub>2</sub> is acidic, so it reacts with basic KOH:", 68.2, 4.0, { size: 22, color: "#b8252a" });
handText(2105, 535, "2KOH + CO<sub>2</sub> → K<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O", 68.8, 4.0, { size: 24 });

// ===== SCENE: Problem 8.20: % of C and H (t = 84 to 126 s) =====
handHighlight(3895, 140, 580, 84.5, 2.0);
handText(3895, 115, "Problem 8.20: % of C and H", 84.5, 2.5, { size: 44, title: true });
handText(3895, 182, "Given: <b>m = 0.246 g</b>,   CO<sub>2</sub> (m<sub>2</sub>) = <b>0.198 g</b>,", 87.5, 4.0, { size: 24, color: "#185a94" });
handText(3895, 214, "H<sub>2</sub>O (m<sub>1</sub>) = <b>0.1014 g</b>", 88.1, 3.0, { size: 24, color: "#185a94" });
handText(3895, 275, "% C = (12 × 0.198 × 100) / (44 × 0.246)", 102.7, 2.4, { size: 24 });
handText(3895, 315, "<b>= 21.95%</b>", 103.3, 1.0, { size: 30, color: "#1d6f42" });
handText(3895, 385, "% H = (2 × 0.1014 × 100) / (18 × 0.246)", 109.3, 2.4, { size: 24 });
handText(3895, 425, "<b>= 4.58%</b>", 109.9, 1.0, { size: 30, color: "#1d6f42" });
handBox(3885, 485, 1010, 70, 115.8, 1.5, { width: 2.5, color: "#b8252a" });
handText(3905, 499, "Check: use 12/44 for C and 2/18 for H", 116.4, 2.3, { size: 22, color: "#b8252a" });

// ===== SCENE: 8.10.2 Nitrogen: Dumas Method (t = 126 to 172 s) =====
handHighlight(295, 940, 700, 126.5, 2.0);
handText(295, 915, "8.10.2 Nitrogen: Dumas Method", 126.5, 2.5, { size: 44, title: true });
handText(295, 982, "Heat compound with <b>CuO</b> in an atmosphere of <b>CO<sub>2</sub></b>:", 129.5, 4.0, { size: 23, color: "#185a94" });
handText(295, 1014, "C<sub>x</sub>H<sub>y</sub>N<sub>z</sub> + (2x + y/2)CuO → xCO<sub>2</sub> + (y/2)H<sub>2</sub>O + (z/2)N<sub>2</sub> + (2x + y/2)Cu", 130.1, 4.0, { size: 20 });
handText(295, 1063, "Nitrogen oxides are reduced to N<sub>2</sub> over <b>heated Cu gauze</b>.", 141.9, 4.0, { size: 22 });
handText(295, 1095, "Gases collected over <b>aq. KOH</b> (absorbs CO<sub>2</sub>); N<sub>2</sub> collects on top.", 142.5, 4.0, { size: 22 });
handText(295, 1151, "V<sub>1</sub> mL at T<sub>1</sub> K, p<sub>1</sub> = atm. pressure − aqueous tension", 152.0, 4.0, { size: 22, color: "#185a94" });
handText(295, 1185, "V (STP) = p<sub>1</sub>V<sub>1</sub> × 273 / (760 × T<sub>1</sub>)", 152.6, 4.0, { size: 24 });
handBox(285, 1245, 1010, 130, 161.2, 1.5, { width: 2.5, color: "#b8252a" });
handText(305, 1259, "22400 mL N<sub>2</sub> at STP weighs <b>28 g</b>", 161.8, 3.0, { size: 24, color: "#b8252a" });
handText(305, 1305, "<b>% N = (28 × V × 100) / (22400 × m)</b>", 162.4, 2.6, { size: 26, color: "#b8252a" });

// ===== SCENE: Fig. 8.15: Dumas Apparatus (t = 172 to 220 s) =====
handHighlight(2095, 940, 620, 172.5, 2.0);
handText(2095, 915, "Fig. 8.15: Dumas Apparatus", 172.5, 2.5, { size: 44, title: true });
handText(2095, 1015, "CO<sub>2</sub> in", 175.5, 1.1, { size: 21, color: "#185a94" });
handArrow(2095, 1085, 2155, 1085, 175.8, 0.8, { width: 2.5, color: "#185a94" });
handLine(2155, 1057, 2715, 1057, 178.1, 0.8, { width: 2.5 });
handLine(2155, 1113, 2715, 1113, 178.4, 0.8, { width: 2.5 });
handLine(2155, 1057, 2155, 1113, 178.6, 0.8, { width: 2.5 });
handBox(2215, 1045, 440, 80, 178.9, 1.5, { width: 2, color: "#b8252a" });
handText(2355, 1000, "Combustion tube in <b>furnace</b>", 180.5, 2.1, { size: 19, color: "#b8252a" });
handBox(2175, 1067, 40, 36, 184.7, 1.5, { width: 2, color: "#185a94" });
handText(2150, 1135, "<b>CuO</b> gauze", 185.3, 1.0, { size: 18, color: "#185a94" });
handBox(2265, 1067, 80, 36, 185.2, 1.5, { width: 2, color: "#1d6f42" });
handText(2245, 1135, "<b>Compound + CuO</b>", 186.5, 1.3, { size: 18, color: "#1d6f42" });
handBox(2395, 1067, 90, 36, 185.7, 1.5, { width: 2, color: "#185a94" });
handText(2395, 1163, "<b>Coarse CuO</b>", 187.7, 1.1, { size: 18, color: "#185a94" });
handBox(2545, 1067, 60, 36, 186.2, 1.5, { width: 2, color: "#b8252a" });
handText(2520, 1135, "<b>Reduced Cu</b> gauze", 188.9, 1.4, { size: 18, color: "#b8252a" });
handArrow(2715, 1085, 2795, 1085, 196.3, 0.8, { width: 2.5, color: "#185a94" });
handLine(2795, 1025, 2795, 1115, 196.5, 0.8, { width: 2.5, color: "#185a94" });
handText(2735, 990, "Gases to nitrometer", 197.5, 1.2, { size: 19, color: "#185a94" });
handLine(2835, 1165, 2835, 1385, 199.8, 0.8, { width: 2.5, color: "#185a94" });
handLine(2925, 1165, 2925, 1385, 200.1, 0.8, { width: 2.5, color: "#185a94" });
handLine(2835, 1385, 2925, 1385, 200.3, 0.8, { width: 2.5, color: "#185a94" });
handLine(2795, 1085, 2795, 1355, 200.6, 0.8, { width: 2, color: "#185a94" });
handLine(2795, 1355, 2835, 1355, 200.8, 0.8, { width: 2, color: "#185a94" });
handLine(2835, 1215, 2925, 1215, 203.3, 0.8, { width: 2, color: "#1d6f42" });
handText(2940, 1185, "<b>N<sub>2</sub></b> collects on top", 203.9, 2.2, { size: 19, color: "#1d6f42" });
handText(2940, 1260, "<b>aq. KOH</b> absorbs CO<sub>2</sub>", 204.5, 2.3, { size: 19, color: "#1d6f42" });
handText(2940, 1335, "Hg (mercury seal)", 205.1, 1.1, { size: 19, color: "#b8252a" });
handCircle(2880, 1355, 35, 18, 204.3, 1.2, { width: 2, color: "#b8252a" });

// ===== SCENE: Problem 8.21: % of Nitrogen (t = 220 to 266 s) =====
handHighlight(3895, 940, 620, 220.5, 2.0);
handText(3895, 915, "Problem 8.21: % of Nitrogen", 220.5, 2.5, { size: 44, title: true });
handText(3895, 982, "<b>m = 0.3 g</b>;  N<sub>2</sub> = <b>50 mL</b> at <b>300 K</b>, <b>715 mm</b>; aq. tension = <b>15 mm</b>", 223.5, 4.0, { size: 22, color: "#185a94" });
handText(3895, 1035, "p<sub>1</sub> = 715 − 15 = <b>700 mm</b>   (trap: subtract aqueous tension)", 235.0, 4.0, { size: 23, color: "#b8252a" });
handText(3895, 1090, "V (STP) = (273 × 700 × 50) / (300 × 760)", 243.1, 2.5, { size: 24 });
handText(3895, 1127, "<b>= 41.9 mL</b>", 243.7, 1.0, { size: 28, color: "#1d6f42" });
handText(3895, 1190, "% N = (28 × 41.9 × 100) / (22400 × 0.3)", 249.2, 2.4, { size: 24 });
handText(3895, 1227, "<b>= 17.46%</b>", 249.8, 1.0, { size: 32, color: "#1d6f42" });
handBox(3885, 1295, 1010, 70, 255.0, 1.5, { width: 2.5, color: "#185a94" });
handText(3905, 1310, "Remember: 22400 mL of N<sub>2</sub> at STP = 28 g", 255.6, 3.1, { size: 22, color: "#185a94" });

}
});
