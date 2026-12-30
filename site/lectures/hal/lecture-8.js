registerLecture({
  title: "Unit 6 — Lecture 8: Reactions of Haloarenes (SN, Electrophilic & Metals)",
  audioSrc: "",
  totalDuration: 310,
  camCues: [
    { t: 0,   cx: 800,  cy: 450,  w: 980, h: 540, caption: "6.7.2(1) Why haloarenes resist nucleophilic substitution: (i) Resonance gives partial C=Cl, (ii) sp² C (169 pm < 177 pm), (iii) Phenyl cation unstable, (iv) Repulsion." },
    { t: 62,  cx: 2650, cy: 460,  w: 980, h: 540, caption: "Replacement by –OH: Chlorobenzene needs 623 K, 300 atm. Adding –NO₂ at ortho/para lowers temp (443 K → 368 K → warm H₂O). Trap: meta-NO₂ has NO effect!" },
    { t: 124, cx: 4600, cy: 460,  w: 980, h: 540, caption: "2. Electrophilic Substitution (Ex 6.9): Halogen is slightly deactivating (-I controls reactivity) yet o,p-directing (+R controls orientation)!" },
    { t: 178, cx: 800,  cy: 2150, w: 980, h: 540, caption: "4 Electrophilic Reactions of Chlorobenzene: Halogenation, Nitration, Sulphonation, and Friedel-Crafts alkylation/acylation (para = major!)." },
    { t: 230, cx: 2650, cy: 2150, w: 980, h: 540, caption: "3. Wurtz-Fittig (ArX + RX + Na → Ar–R) & Fittig (2 ArX + 2 Na → Diphenyl), plus Intext 6.7–6.9!" }
  ],
  build({ handLine, handArrow, handBenzene, handHighlight, handBox, handText }) {
    // === SCENE 1: 4 Reasons Haloarenes Resist SN ===
    handText(800, 190, "6.7.2(1) Why Haloarenes Are Unreactive in S<sub>N</sub>", 0.3, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(360, 265, "1. Resonance effect: Lone pairs on X conjugate with ring → partial C=X double bond!", 3.0, 4.4, { size: 25, color: "#b8252a", weight: 700 });
    handBenzene(520, 385, 42, 8.2, 1.5); handLine(556, 363, 595, 345, 9.7, 0.3); handText(600, 326, "Cl:", 10.0, 0.3, { size: 24 });
    handText(645, 368, "↔  [+Cl=Ring<sup>−</sup>]  (harder to cleave!)", 10.5, 2.8, { size: 25, color: "#185a94" });

    handText(360, 450, "2. Hybridisation: sp<sup>2</sup> C (more s-character, electronegative) holds C–Cl tighter", 15.0, 4.2, { size: 25 });
    handText(390, 492, "C—Cl length: Haloarene = 169 pm   vs   Haloalkane = 177 pm (shorter = stronger!)", 20.0, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(360, 545, "3. Phenyl cation instability: Not stabilised by resonance → S<sub>N</sub>1 ruled out!", 25.0, 3.8, { size: 25 });
    handText(360, 595, "4. Electronic repulsion: Electron-rich Nu<sup>−</sup> repelled by electron-rich benzene ring.", 30.0, 3.8, { size: 25 });

    // === SCENE 2: Replacement by -OH & -NO2 Trap ===
    handText(2650, 190, "Replacement by –OH (Dow's Process & –NO<sub>2</sub> Effect)", 62.2, 2.2, { size: 38, title: true, color: "#185a94", align: "center" });
    handText(2210, 260, "• Chlorobenzene + NaOH —(623 K, 300 atm; H<sup>+</sup>)→ Phenol", 65.0, 3.6, { size: 26, weight: 700 });
    handText(2210, 315, "• Add electron-withdrawing –NO<sub>2</sub> at ortho/para → EASIER & MILDER:", 69.5, 3.4, { size: 26, color: "#1d6f42", weight: 700 });
    handText(2240, 365, "– 4-Nitrochlorobenzene: 443 K   |   2,4-Dinitro: 368 K   |   2,4,6-Trinitro: Warm H<sub>2</sub>O!", 73.8, 4.8, { size: 24 });

    handHighlight(2210, 455, 860, 80.0, 0.8, "#fecaca");
    handText(2650, 428, "BIG EXAM TRAP: Why does meta–NO<sub>2</sub> show NO effect on reactivity?", 80.8, 3.4, { size: 27, color: "#b8252a", align: "center", weight: 700 });
    handText(2650, 480, "In the carbanion intermediate, negative charge lands ONLY at ortho & para carbons—", 85.0, 3.8, { size: 24, align: "center" });
    handText(2650, 520, "NEVER on the meta carbon! So meta–NO<sub>2</sub> cannot stabilise the carbanion.", 89.5, 3.8, { size: 24, color: "#185a94", align: "center", weight: 700 });

    // === SCENE 3: Electrophilic Substitution Theory (Ex 6.9) ===
    handText(4600, 195, "2. Electrophilic Substitution (Example 6.9)", 124.2, 2.0, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4600, 265, "Halogen is SLIGHTLY DEACTIVATING, yet ORTHO/PARA DIRECTING!", 127.0, 3.4, { size: 28, color: "#b8252a", align: "center", weight: 700 });
    handBox(4180, 330, 405, 190, 132.0, 1.0, { color: "#b8252a", width: 2.5 });
    handText(4382, 350, "Stronger −I Effect", 133.2, 1.4, { size: 28, color: "#b8252a", align: "center", weight: 700 });
    handText(4382, 400, "Withdraws electrons →", 135.0, 1.6, { size: 24, align: "center" });
    handText(4382, 445, "Controls REACTIVITY", 137.0, 1.6, { size: 26, color: "#1e2430", align: "center", weight: 700 });

    handBox(4615, 330, 405, 190, 140.0, 1.0, { color: "#1d6f42", width: 2.5 });
    handText(4817, 350, "Resonance (+R) Effect", 141.2, 1.4, { size: 28, color: "#1d6f42", align: "center", weight: 700 });
    handText(4817, 400, "Stabilises o/p carbocation →", 143.0, 1.8, { size: 24, align: "center" });
    handText(4817, 445, "Controls ORIENTATION", 145.0, 1.6, { size: 26, color: "#1e2430", align: "center", weight: 700 });

    // === SCENE 4: 4 Electrophilic Reactions ===
    handText(800, 1890, "4 Reactions of Chlorobenzene (para = MAJOR)", 178.2, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(370, 1965, "(i) Halogenation: + Cl<sub>2</sub> / anhyd. FeCl<sub>3</sub> → 1,4-Dichlorobenzene (major) + 1,2-", 181.0, 4.0, { size: 25 });
    handText(370, 2025, "(ii) Nitration: + HNO<sub>3</sub> / conc. H<sub>2</sub>SO<sub>4</sub> → 1-Chloro-4-nitrobenzene (major) + 2-", 186.0, 4.0, { size: 25 });
    handText(370, 2085, "(iii) Sulphonation: + conc. H<sub>2</sub>SO<sub>4</sub>, Δ → 4-Chlorobenzenesulfonic acid (major) + 2-", 191.0, 4.2, { size: 25 });
    handText(370, 2145, "(iv) Friedel-Crafts (anhyd. AlCl<sub>3</sub>):", 196.0, 2.0, { size: 26, color: "#185a94", weight: 700 });
    handText(395, 2190, "• + CH<sub>3</sub>Cl → 1-Chloro-4-methylbenzene (major)", 198.5, 3.2, { size: 25 });
    handText(395, 2235, "• + CH<sub>3</sub>COCl → 4-Chloroacetophenone (major)", 202.5, 3.2, { size: 25 });

    // === SCENE 5: Wurtz-Fittig, Fittig & Intext 6.7–6.9 ===
    handText(2650, 1890, "3. Metals (Wurtz-Fittig & Fittig) + Intext 6.7–6.9", 230.2, 2.2, { size: 38, title: true, color: "#185a94", align: "center" });
    handText(2210, 1960, "• Wurtz-Fittig: Ar—X + R—X + 2 Na —(dry ether)→ Ar—R + 2 NaX", 233.0, 3.8, { size: 26, color: "#1d6f42", weight: 700 });
    handText(2210, 2015, "• Fittig: 2 Ar—X + 2 Na —(dry ether)→ Diphenyl (Ar—Ar) + 2 NaX", 237.5, 3.8, { size: 26, color: "#185a94", weight: 700 });

    handBox(2210, 2080, 880, 190, 242.5, 1.2, { color: "#b8252a", width: 2 });
    handText(2230, 2095, "Intext 6.7 (Faster S<sub>N</sub>2): (i) 1-Bromobutane (1°)  (ii) 2-Bromobutane (2°>3°)  (iii) 1-Bromo-3-methylbutane", 244.5, 4.8, { size: 22 });
    handText(2230, 2140, "Intext 6.8 (Faster S<sub>N</sub>1): (i) 2-Chloro-2-methylpropane (3°>2°)  (ii) 2-Chloroheptane (2°>1°)", 250.5, 4.2, { size: 22 });
    handText(2230, 2185, "Intext 6.9: A = CyclohexylMgBr, B = Cyclohexane; C = i-PrMgBr, R = i-Pr;", 255.8, 3.8, { size: 22 });
    handText(2230, 2225, "R<sup>1</sup> = tert-Butyl, D = t-BuMgX, E = 2-Methylpropane (isobutane)", 260.5, 3.6, { size: 22, color: "#b8252a", weight: 700 });
  }
});