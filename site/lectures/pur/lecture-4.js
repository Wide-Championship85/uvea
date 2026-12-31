/*
NARRATION SCRIPT — Unit 8 — Lecture 4: Qualitative Analysis
Cue 1 (t = 0 to 44 s):
Welcome to Lecture Four on Qualitative Analysis of Organic Compounds. Organic compounds always contain carbon and hydrogen, and may also contain oxygen, nitrogen, sulphur, halogens, and phosphorus. To detect carbon and hydrogen, heat the compound with copper two oxide. Carbon is oxidised to carbon dioxide, which turns lime-water turbid due to insoluble calcium carbonate. Hydrogen is oxidised to water, which turns white anhydrous copper sulphate blue as hydrated copper sulphate forms. Check the four equations on the board.
Cue 2 (t = 44 to 88 s):
Next is Lassaigne's test for nitrogen, sulphur, halogens, and phosphorus. In Exercise eight point two six, why do we fuse with sodium? Because these elements are covalently bonded in organic compounds and cannot be detected directly. Fusing with sodium metal converts them into ionic water-soluble salts: sodium cyanide, sodium sulphide, and sodium halide. Boiling the fused mass with distilled water gives the sodium fusion extract. Similarly, in Exercise eight point two nine, carbon tetrachloride gives no white precipitate with silver nitrate directly because it is covalent.
Cue 3 (t = 88 to 136 s):
Now test for nitrogen. Boil the sodium fusion extract with iron two sulphate and acidify with concentrated sulphuric acid. A Prussian blue colour confirms nitrogen. First, cyanide ions react with iron two plus to form hexacyanidoferrate two ion. On heating with concentrated sulphuric acid, some iron two plus is oxidised to iron three plus, which reacts with hexacyanidoferrate two to form iron three hexacyanidoferrate two, Prussian blue. And remember Exercise eight point three seven: the formula of Prussian blue is F e four F e C N six taken thrice.
Cue 4 (t = 136 to 184 s):
Now test for sulphur. First, acidify the extract with acetic acid and add lead acetate: a black precipitate of lead sulphide confirms sulphur. In Exercise eight point three one, we use acetic acid and not sulphuric acid, because sulphuric acid would precipitate white lead sulphate and interfere. Second, with sodium nitroprusside, sulphide gives a violet colour. Watch out when both nitrogen and sulphur are present: sodium thiocyanate forms, giving a blood red colour with iron three plus and no Prussian blue, since no free cyanide ions exist. Fusion with excess sodium decomposes thiocyanate into sodium cyanide and sodium sulphide.
Cue 5 (t = 184 to 230 s):
Next, halogens and phosphorus. For halogens, acidify the extract with nitric acid and add silver nitrate to precipitate silver halide: chlorine gives a white precipitate soluble in ammonium hydroxide; bromine gives a yellowish precipitate sparingly soluble; iodine gives a yellow precipitate insoluble in ammonium hydroxide. In Exercise eight point two five, if nitrogen or sulphur is present, boil first with concentrated nitric acid to decompose sodium cyanide and sodium sulphide so they do not interfere. For phosphorus, heat with sodium peroxide, boil with nitric acid, and add ammonium molybdate to get a yellow colouration or precipitate of ammonium phosphomolybdate.
Cue 6 (t = 230 to 274 s):
Let us review all qualitative tests and Exercise eight point two one in one table. Carbon and hydrogen use copper two oxide with lime-water and anhydrous copper sulphate. Nitrogen gives Prussian blue; sulphur gives black lead sulphide or violet with nitroprusside; nitrogen and sulphur together give blood red thiocyanate; chlorine, bromine, and iodine give white, yellowish, and yellow silver halides; and phosphorus gives yellow ammonium phosphomolybdate.
COVERAGE:
8.9 & 8.9.1 Elements in organic compounds, detection of C and H with CuO, lime-water, anhydrous CuSO4, 4 equations (pur12-0 to pur12-2): Cue 1
8.9.2 Lassaigne's test principle, fusion equations, extract, Ex. 8.26 & Ex. 8.29 (pur13-0 to pur13-2, pur32-5, pur33-2): Cue 2
8.9.2(A) Nitrogen test, Prussian blue chemistry & equations, Ex. 8.37 (pur14-0 to pur14-2, pur34-4): Cue 3
8.9.2(B) Sulphur (lead acetate, nitroprusside), N+S together (blood red, excess Na), Ex. 8.31 (pur15-0 to pur15-3, pur33-4): Cue 4
8.9.2(C) Halogens (AgNO3 colours/NH4OH solubility, Ex. 8.25) & 8.9.2(D) Phosphorus (Na2O2, HNO3, ammonium molybdate, equations) (pur16-0 to pur16-3, pur32-4): Cue 5
Summary Table & Exercise 8.21 (pur29-0, pur29-1, pur32-0): Cue 6
SELF-CHECK:
CHECK 0: PASS
CHECK 1: PASS
CHECK 2: PASS
CHECK 3: PASS
CHECK 4: PASS
CHECK 5: PASS
*/
registerLecture({
title: "Unit 8 — Lecture 4: Qualitative Analysis",
audioSrc: "",
totalDuration: 274,
camCues: [
{ t: 0, cx: 800, cy: 360, w: 1080, h: 560, caption: "Detection of carbon and hydrogen by heating with copper(II) oxide, tested by lime-water and anhydrous CuSO4." },
{ t: 44, cx: 2600, cy: 360, w: 1080, h: 560, caption: "Lassaigne's test converts covalent N, S, and halogens to ionic sodium salts (Exercises 8.26 and 8.29)." },
{ t: 88, cx: 4400, cy: 360, w: 1080, h: 560, caption: "Nitrogen test forms Prussian blue, Fe4[Fe(CN)6]3·xH2O (Exercise 8.37)." },
{ t: 136, cx: 800, cy: 1160, w: 1080, h: 560, caption: "Sulphur tests (PbS, violet nitroprusside) and N + S together (blood red NaSCN, excess Na)." },
{ t: 184, cx: 2600, cy: 1160, w: 1080, h: 560, caption: "Halogen silver nitrate tests (Exercise 8.25 boiling with HNO3) and phosphorus ammonium molybdate test." },
{ t: 230, cx: 4400, cy: 1160, w: 1080, h: 560, caption: "Complete qualitative tests colour summary and Exercise 8.21 review." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
// ===== SCENE: 8.9.1 Detection of C and H (t = 0 to 44 s) =====
handHighlight(295, 140, 620, 0.5, 2.0);
handText(295, 115, "8.9.1 Detection of C and H", 0.5, 2.5, { size: 44, title: true });
handText(295, 182, "Organic compounds contain <b>carbon and hydrogen</b>;", 3.5, 3.3, { size: 24, color: "#185a94" });
handText(295, 214, "may also contain O, N, S, halogens and P.", 4.1, 2.6, { size: 24, color: "#185a94" });
handText(295, 265, "Heat the compound with <b>copper(II) oxide</b>:", 9.1, 2.9, { size: 25, color: "#1d6f42", weight: 700 });
handText(295, 312, "C + 2CuO → 2Cu + <b>CO<sub>2</sub></b>", 11.9, 2.4, { size: 24 });
handText(295, 346, "CO<sub>2</sub> + Ca(OH)<sub>2</sub> → CaCO<sub>3</sub>↓ + H<sub>2</sub>O", 12.5, 4.0, { size: 24 });
handText(935, 346, "lime-water turns <b>turbid</b>", 13.1, 1.9, { size: 23, color: "#b8252a" });
handText(295, 402, "2H + CuO → Cu + <b>H<sub>2</sub>O</b>   (H<sub>2</sub> + CuO → Cu + H<sub>2</sub>O)", 20.2, 4.0, { size: 23 });
handText(295, 436, "5H<sub>2</sub>O + CuSO<sub>4</sub> → CuSO<sub>4</sub>·5H<sub>2</sub>O", 20.8, 4.0, { size: 24 });
handText(935, 436, "anhydrous CuSO<sub>4</sub>: <b>white → blue</b>", 21.4, 2.9, { size: 23, color: "#b8252a" });
handBox(285, 485, 1010, 100, 32.1, 1.5, { width: 2.5, color: "#185a94" });
handText(305, 499, "<b>C</b> → CO<sub>2</sub> → lime-water turbid", 32.7, 2.8, { size: 24, color: "#185a94" });
handText(305, 539, "<b>H</b> → H<sub>2</sub>O → anhydrous CuSO<sub>4</sub> turns blue", 33.3, 4.0, { size: 24, color: "#185a94" });

// ===== SCENE: 8.9.2 Lassaigne's Test (t = 44 to 88 s) =====
handHighlight(2095, 140, 520, 44.5, 2.0);
handText(2095, 115, "8.9.2 Lassaigne's Test", 44.5, 2.5, { size: 44, title: true });
handText(2095, 182, "Detects <b>N, S, halogens and P</b>.", 47.5, 2.2, { size: 25, color: "#185a94" });
handText(2095, 230, "They are <b>covalently bonded</b> → cannot be detected directly.", 49.8, 4.0, { size: 23 });
handText(2095, 262, "Fuse the compound with <b>sodium metal</b> → <b>ionic</b> salts:", 50.4, 4.0, { size: 23, color: "#1d6f42" });
handText(2095, 315, "Na + C + N → <b>NaCN</b>      2Na + S → <b>Na<sub>2</sub>S</b>", 57.8, 3.9, { size: 24 });
handText(2095, 350, "Na + X → <b>NaX</b>   (X = Cl, Br or I)    (each on heating, Δ)", 58.4, 3.9, { size: 24 });
handText(2095, 405, "Boil fused mass with <b>distilled water</b> →", 65.7, 2.8, { size: 24, color: "#185a94" });
handText(2095, 437, "<b>sodium fusion extract</b>", 66.3, 1.8, { size: 26, color: "#185a94", weight: 700 });
handBox(2085, 490, 1010, 110, 70.2, 1.5, { width: 2.5, color: "#b8252a" });
handText(2105, 503, "<b>Why fuse with sodium? (Ex. 8.26)</b> covalent N, S, X → ionic NaCN, Na<sub>2</sub>S, NaX", 70.8, 4.0, { size: 21, color: "#b8252a" });
handText(2105, 537, "<b>Ex. 8.29:</b> CCl<sub>4</sub> gives no white ppt with AgNO<sub>3</sub> directly because it is covalent.", 71.4, 4.0, { size: 21 });

// ===== SCENE: 8.9.2(A) Test for Nitrogen (t = 88 to 136 s) =====
handHighlight(3895, 140, 620, 88.5, 2.0);
handText(3895, 115, "8.9.2(A) Test for Nitrogen", 88.5, 2.5, { size: 44, title: true });
handText(3895, 182, "Boil fusion extract with <b>FeSO<sub>4</sub></b>, then acidify with", 91.5, 4.0, { size: 23, color: "#185a94" });
handText(3895, 214, "<b>conc. H<sub>2</sub>SO<sub>4</sub></b> → <b>Prussian blue</b> colour = N present.", 92.1, 4.0, { size: 23, color: "#185a94" });
handText(3895, 270, "<b>Step 1:</b>  6CN<sup>−</sup> + Fe<sup>2+</sup> → [Fe(CN)<sub>6</sub>]<sup>4−</sup>", 100.4, 4.0, { size: 24 });
handText(3895, 304, "sodium hexacyanidoferrate(II) forms first", 101.0, 2.6, { size: 21, color: "#1d6f42" });
handText(3895, 355, "<b>Step 2:</b> on heating with conc. H<sub>2</sub>SO<sub>4</sub>, some Fe<sup>2+</sup> → Fe<sup>3+</sup>", 107.9, 4.0, { size: 23 });
handText(3895, 395, "3[Fe(CN)<sub>6</sub>]<sup>4−</sup> + 4Fe<sup>3+</sup> → <b>Fe<sub>4</sub>[Fe(CN)<sub>6</sub>]<sub>3</sub>·xH<sub>2</sub>O</b>", 114.1, 4.0, { size: 24, color: "#1d6f42" });
handText(3895, 430, "iron(III) hexacyanidoferrate(II) = <b>Prussian blue</b>", 114.7, 3.4, { size: 22 });
handBox(3885, 485, 1010, 80, 124.9, 1.5, { width: 2.5, color: "#b8252a" });
handText(3905, 501, "<b>Ex. 8.37:</b> formula of Prussian blue = <b>Fe<sub>4</sub>[Fe(CN)<sub>6</sub>]<sub>3</sub></b>", 125.5, 4.0, { size: 24, color: "#b8252a" });

// ===== SCENE: 8.9.2(B) Test for Sulphur (t = 136 to 184 s) =====
handHighlight(295, 940, 540, 136.5, 2.0);
handText(295, 915, "8.9.2(B) Test for Sulphur", 136.5, 2.5, { size: 44, title: true });
handText(295, 982, "<b>1. Lead acetate:</b> acidify extract with <b>acetic acid</b>,", 139.5, 4.0, { size: 23, color: "#185a94" });
handText(295, 1014, "add lead acetate → <b>black PbS</b>:  S<sup>2−</sup> + Pb<sup>2+</sup> → PbS", 140.1, 4.0, { size: 23 });
handText(295, 1060, "Ex. 8.31: use <b>acetic acid, not H<sub>2</sub>SO<sub>4</sub></b> (H<sub>2</sub>SO<sub>4</sub> would give white PbSO<sub>4</sub>).", 147.5, 4.0, { size: 21, color: "#b8252a" });
handText(295, 1110, "<b>2. Sodium nitroprusside:</b> <b>violet</b> colour:", 155.0, 3.3, { size: 23, color: "#185a94" });
handText(295, 1142, "S<sup>2−</sup> + [Fe(CN)<sub>5</sub>NO]<sup>2−</sup> → [Fe(CN)<sub>5</sub>NOS]<sup>4−</sup>", 155.6, 4.0, { size: 23 });
handBox(285, 1195, 1010, 170, 163.2, 1.5, { width: 2.5, color: "#b8252a" });
handText(305, 1207, "<b>When N and S are both present</b>", 163.8, 2.2, { size: 24, color: "#b8252a" });
handText(305, 1245, "Na + C + N + S → <b>NaSCN</b> (sodium thiocyanate)", 164.4, 3.1, { size: 23 });
handText(305, 1279, "With Fe<sup>3+</sup>: <b>blood red</b> [Fe(SCN)]<sup>2+</sup>;  <b>no Prussian blue</b> (no free CN<sup>−</sup>)", 165.0, 4.0, { size: 22 });
handText(305, 1313, "Excess Na: NaSCN + 2Na → NaCN + Na<sub>2</sub>S  (usual tests then work)", 165.6, 4.0, { size: 22, color: "#1d6f42" });

// ===== SCENE: Halogens (C) and Phosphorus (D) (t = 184 to 230 s) =====
handHighlight(2095, 940, 760, 184.5, 2.0);
handText(2095, 915, "Halogens (C) and Phosphorus (D)", 184.5, 2.5, { size: 44, title: true });
handText(2095, 982, "<b>Halogens:</b> acidify extract with <b>HNO<sub>3</sub></b>, add <b>AgNO<sub>3</sub></b>:", 187.5, 4.0, { size: 23, color: "#185a94" });
handText(2095, 1014, "X<sup>−</sup> + Ag<sup>+</sup> → <b>AgX</b>", 188.1, 2.7, { size: 24 });
handText(2095, 1063, "<b>Cl:</b> <b>white</b> ppt, soluble in NH<sub>4</sub>OH", 195.2, 3.5, { size: 23, color: "#1d6f42" });
handText(2095, 1096, "<b>Br:</b> <b>yellowish</b> ppt, sparingly soluble", 195.8, 3.1, { size: 23, color: "#1d6f42" });
handText(2095, 1129, "<b>I:</b> <b>yellow</b> ppt, insoluble in NH<sub>4</sub>OH", 196.4, 3.6, { size: 23, color: "#1d6f42" });
handBox(2085, 1177, 1010, 70, 204.7, 1.5, { width: 2.5, color: "#b8252a" });
handText(2105, 1189, "<b>Ex. 8.25:</b> if N or S is present, first boil with conc. HNO<sub>3</sub> (removes CN<sup>−</sup>, S<sup>2−</sup>)", 205.3, 4.0, { size: 20, color: "#b8252a" });
handText(2095, 1265, "<b>Phosphorus:</b> heat with <b>Na<sub>2</sub>O<sub>2</sub></b> (→ phosphate), boil with HNO<sub>3</sub>,", 211.8, 4.0, { size: 22, color: "#185a94" });
handText(2095, 1297, "add <b>ammonium molybdate</b> → <b>yellow</b> colour / ppt of (NH<sub>4</sub>)<sub>3</sub>PO<sub>4</sub>·12MoO<sub>3</sub>", 212.4, 4.0, { size: 22 });

// ===== SCENE: All Qualitative Tests (Ex. 8.21) (t = 230 to 274 s) =====
handHighlight(3895, 940, 740, 230.5, 2.0);
handText(3895, 915, "All Qualitative Tests (Ex. 8.21)", 230.5, 2.5, { size: 44, title: true });
handBox(3885, 970, 1020, 365, 233.5, 1.5, { width: 2.5, color: "#185a94" });
handLine(3885, 1010, 4905, 1010, 233.8, 0.8, { width: 2, color: "#185a94" });
handLine(4145, 970, 4145, 1335, 234.0, 0.8, { width: 1.5, color: "#185a94" });
handLine(4585, 970, 4585, 1335, 234.2, 0.8, { width: 1.5, color: "#185a94" });
handText(3895, 977, "<b>Element</b>", 234.7, 1.0, { size: 21, color: "#185a94" });
handText(4157, 977, "<b>Reagents</b>", 234.7, 1.0, { size: 21, color: "#185a94" });
handText(4597, 977, "<b>Positive result</b>", 234.7, 1.4, { size: 21, color: "#185a94" });
handText(3895, 1019, "C and H", 235.0, 1.0, { size: 20, color: "#185a94" });
handText(4157, 1019, "CuO; lime-water; anhydrous CuSO<sub>4</sub>", 235.6, 2.7, { size: 19 });
handText(4597, 1019, "turbid; white → blue", 236.2, 1.2, { size: 20, color: "#1d6f42" });
handText(3895, 1063, "Nitrogen", 240.4, 1.0, { size: 20, color: "#185a94" });
handText(4157, 1063, "FeSO<sub>4</sub>, then conc. H<sub>2</sub>SO<sub>4</sub>", 241.0, 3.5, { size: 19 });
handText(4597, 1063, "Prussian blue", 241.6, 1.0, { size: 20, color: "#b8252a" });
handText(3895, 1107, "Sulphur", 246.4, 1.0, { size: 20, color: "#185a94" });
handText(4157, 1107, "acetic acid + lead acetate", 247.0, 1.6, { size: 19 });
handText(4597, 1107, "black PbS", 247.6, 1.0, { size: 20, color: "#1d6f42" });
handText(3895, 1151, "Sulphur", 249.6, 1.0, { size: 20, color: "#185a94" });
handText(4157, 1151, "sodium nitroprusside", 250.2, 1.2, { size: 19 });
handText(4597, 1151, "violet", 250.8, 1.0, { size: 20, color: "#b8252a" });
handText(3895, 1195, "N and S together", 252.2, 1.0, { size: 20, color: "#185a94" });
handText(4157, 1195, "Fe<sup>3+</sup>", 252.8, 1.0, { size: 19 });
handText(4597, 1195, "blood red [Fe(SCN)]<sup>2+</sup>", 253.4, 2.0, { size: 20, color: "#1d6f42" });
handText(3895, 1239, "Cl / Br / I", 257.0, 1.0, { size: 20, color: "#185a94" });
handText(4157, 1239, "HNO<sub>3</sub> + AgNO<sub>3</sub>", 257.6, 2.1, { size: 19 });
handText(4597, 1239, "white / yellowish / yellow", 258.2, 1.6, { size: 20, color: "#b8252a" });
handText(3895, 1283, "Phosphorus", 262.5, 1.0, { size: 20, color: "#185a94" });
handText(4157, 1283, "Na<sub>2</sub>O<sub>2</sub>, HNO<sub>3</sub>, ammonium molybdate", 263.1, 4.0, { size: 19 });
handText(4597, 1283, "yellow ppt", 263.7, 1.0, { size: 20, color: "#1d6f42" });

}
});
