registerLecture({
  title: "Unit 6 — Lecture 5: Nucleophilic Substitution (SN2 vs SN1)",
  audioSrc: "",
  totalDuration: 315,
  camCues: [
    { t: 0,   cx: 800,  cy: 460,  w: 960, h: 520, caption: "6.7.1(1) Nucleophilic Substitution: Nu⁻ attacks δ+ carbon; X⁻ leaves. Table 6.4 shows key nucleophiles (OH⁻, RO⁻, I⁻, NH₃, LiAlH₄, R⁻M⁺)." },
    { t: 48,  cx: 2650, cy: 460,  w: 960, h: 520, caption: "Ambident nucleophiles (Ex 6.5): KCN (ionic) → RCN (C–C stronger); AgCN (covalent) → RNC! Same for KNO₂ (R–O–N=O) vs AgNO₂ (R–NO₂)." },
    { t: 98,  cx: 4600, cy: 460,  w: 980, h: 540, caption: "SN2 Mechanism (Hughes & Ingold, 1937): 2nd order, 1 step, NO intermediate! Transition state has 5-bonded C → umbrella INVERSION." },
    { t: 152, cx: 4600, cy: 960,  w: 940, h: 320, caption: "SN2 Reactivity (Steric hindrance): Methyl (30) > 1° Ethyl (1) > 2° Isopropyl (0.02) > 3° tert-Butyl (0)." },
    { t: 178, cx: 800,  cy: 2150, w: 980, h: 540, caption: "SN1 Mechanism: Polar protic solvents, 1st order, 2 steps via planar carbocation! Order: 3° > 2° > 1° > CH₃X (+ Allylic/Benzylic resonance!)." },
    { t: 235, cx: 2650, cy: 2150, w: 980, h: 540, caption: "Leaving group order (BOTH SN1 & SN2): R–I > R–Br > R–Cl >> R–F. Plus Examples 6.6 & 6.7!" }
  ],
  build({ handLine, handArrow, handBenzene, handHighlight, handBox, handText }) {
    // === SCENE 1: Table 6.4 Highlights ===
    handText(800, 190, "6.7.1(1) Nucleophilic Substitution", 0.3, 1.8, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(800, 255, "Nu<sup>−</sup>  +  <sup>δ+</sup>C—X<sup>δ−</sup>  →  C—Nu  +  X<sup>−</sup> (Leaving group)", 2.5, 2.8, { size: 30, color: "#b8252a", align: "center", weight: 700 });
    handText(360, 325, "Key Table 6.4 Products (R—X + Reagent):", 6.2, 2.0, { size: 28, color: "#185a94", weight: 700 });
    handText(380, 375, "• NaOH/KOH or H<sub>2</sub>O → R—OH (Alcohol)   |   NaOR' → R—O—R' (Ether)", 9.0, 4.0, { size: 25 });
    handText(380, 425, "• NH<sub>3</sub> → 1° amine  |  R'NH<sub>2</sub> → 2° amine  |  R'R''NH → 3° amine", 14.0, 4.0, { size: 25 });
    handText(380, 475, "• R'COOAg → R'COOR (Ester)   |   LiAlH<sub>4</sub> → R—H (Hydrocarbon)", 19.0, 4.0, { size: 25 });
    handText(380, 525, "• NaI → R—I   |   R'<sup>−</sup>M<sup>+</sup> → R—R' (Alkane)", 24.0, 3.2, { size: 25 });

    // === SCENE 2: Ambident Nucleophiles & Ex 6.5 ===
    handText(2650, 195, "Ambident Nucleophiles (2 Attacking Centres!)", 48.2, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(2650, 260, "CN<sup>−</sup>  [<sup>−</sup>C≡N: ↔ :C=N<sup>−</sup>]    &    NO<sub>2</sub><sup>−</sup>  [<sup>−</sup>O—N=O]", 51.0, 3.2, { size: 29, align: "center", weight: 700 });

    handBox(2210, 325, 420, 215, 55.0, 1.2, { color: "#185a94", width: 2.5 });
    handText(2420, 345, "R—X + KCN (Ionic)", 56.5, 1.8, { size: 28, color: "#185a94", align: "center", weight: 700 });
    handText(2420, 395, "→ R—CN (Alkyl cyanide)", 58.6, 2.0, { size: 27, align: "center" });
    handText(2420, 445, "C attacks: C—C bond > C—N", 61.0, 2.5, { size: 24, color: "#1d6f42", align: "center" });

    handBox(2670, 325, 420, 215, 65.0, 1.2, { color: "#b8252a", width: 2.5 });
    handText(2880, 345, "R—X + AgCN (Covalent)", 66.5, 1.8, { size: 28, color: "#b8252a", align: "center", weight: 700 });
    handText(2880, 395, "→ R—NC (Isocyanide!)", 68.6, 2.0, { size: 27, align: "center" });
    handText(2880, 445, "Ag holds C → N lone pair attacks", 71.0, 2.5, { size: 24, color: "#b8252a", align: "center" });

    handHighlight(2220, 615, 860, 76.0, 0.8, "#fde047");
    handText(2650, 585, "EXACT SAME LOGIC FOR NITRITE (Ex 6.5 / Table 6.4):", 76.8, 2.4, { size: 26, color: "#185a94", align: "center", weight: 700 });
    handText(2650, 630, "KNO<sub>2</sub> (ionic) → R—O—N=O (Alkyl nitrite)   |   AgNO<sub>2</sub> (covalent) → R—NO<sub>2</sub> (Nitroalkane)", 79.6, 4.4, { size: 25, color: "#b8252a", align: "center", weight: 700 });

    // === SCENE 3: SN2 Mechanism ===
    handText(4600, 195, "S<sub>N</sub>2: Substitution Nucleophilic Bimolecular", 98.2, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4600, 255, "Rate = k [R—X][Nu<sup>−</sup>]  (2nd order, 1 step, NO intermediate!)", 101.0, 3.2, { size: 28, color: "#b8252a", align: "center", weight: 700 });

    // Backside attack & 5-bonded Transition State
    handText(4190, 385, "HO<sup>−</sup>", 106.0, 0.6, { size: 30, color: "#1d6f42", weight: 700 });
    handArrow(4255, 405, 4310, 405, 106.6, 0.6, { color: "#1d6f42", width: 2.5 });
    handText(4320, 385, "CH<sub>3</sub>—Cl", 107.4, 1.0, { size: 30, weight: 700 });
    handArrow(4440, 405, 4500, 405, 108.6, 0.6);

    handText(4515, 385, "[HO---C(H<sub>3</sub>)---Cl]<sup>‡</sup>", 109.4, 2.4, { size: 30, color: "#b8252a", weight: 700 });
    handArrow(4790, 405, 4850, 405, 112.2, 0.6);
    handText(4865, 385, "HO—CH<sub>3</sub> + Cl<sup>−</sup>", 113.0, 1.8, { size: 30, color: "#185a94", weight: 700 });

    handText(4600, 470, "Transition state: C bonded to 5 atoms simultaneously (unstable, unisolable)", 116.5, 3.8, { size: 26, align: "center" });
    handHighlight(4220, 555, 760, 121.0, 0.8, "#fecaca");
    handText(4600, 525, "Result: INVERSION OF CONFIGURATION (umbrella turned inside out!)", 121.8, 3.6, { size: 28, color: "#b8252a", align: "center", weight: 700 });

    handText(4600, 900, "S<sub>N</sub>2 Steric Order (Relative Rate):", 152.2, 2.0, { size: 32, color: "#185a94", align: "center", weight: 700 });
    handText(4600, 955, "CH<sub>3</sub>X (30)  >  1° Ethyl (1)  >  2° Isopropyl (0.02)  >  3° tert-Butyl (0)", 155.0, 4.2, { size: 29, color: "#b8252a", align: "center", weight: 700 });

    // === SCENE 4: SN1 Mechanism ===
    handText(800, 1890, "S<sub>N</sub>1: Substitution Nucleophilic Unimolecular", 178.2, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(800, 1950, "Polar protic solvents (H<sub>2</sub>O, ROH, CH<sub>3</sub>COOH) | Rate = k [R—X] (1st order)", 181.0, 3.4, { size: 27, color: "#b8252a", align: "center", weight: 700 });
    handText(380, 2020, "Step I (Slow, reversible): (CH<sub>3</sub>)<sub>3</sub>C—Br  ⇌  (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> (planar sp<sup>2</sup>) + Br<sup>−</sup>", 186.0, 4.0, { size: 27 });
    handText(380, 2075, "Step II (Fast): (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + OH<sup>−</sup>  →  (CH<sub>3</sub>)<sub>3</sub>C—OH", 191.0, 3.4, { size: 27, color: "#1d6f42", weight: 700 });

    handHighlight(380, 2170, 840, 196.0, 0.8, "#bbf7d0");
    handText(800, 2145, "S<sub>N</sub>1 Reactivity = Carbocation Stability:  3° > 2° > 1° > CH<sub>3</sub>X", 196.8, 3.6, { size: 29, color: "#1d6f42", align: "center", weight: 700 });
    handText(800, 2210, "Allylic & Benzylic halides are FAST in S<sub>N</sub>1 (carbocation stabilised by RESONANCE!)", 202.0, 4.2, { size: 26, color: "#185a94", align: "center", weight: 700 });

    // === SCENE 5: Leaving Group & Ex 6.6–6.7 ===
    handText(2650, 1890, "Leaving Group & Examples 6.6 – 6.7", 235.2, 2.0, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(2650, 1955, "BOTH S<sub>N</sub>1 & S<sub>N</sub>2:   R—I  >  R—Br  >  R—Cl  >>  R—F  (I<sup>−</sup> is best leaving group)", 238.0, 3.8, { size: 27, color: "#b8252a", align: "center", weight: 700 });

    handText(2210, 2025, "Ex 6.6 (Faster in S<sub>N</sub>2):  C<sub>6</sub>H<sub>11</sub>CH<sub>2</sub>Cl (1°) > C<sub>6</sub>H<sub>11</sub>Cl (2°)  |  R–I > R–Cl", 243.5, 4.0, { size: 25 });
    handText(2210, 2080, "Ex 6.7(i) Bromobutanes:", 249.0, 1.5, { size: 26, color: "#185a94", weight: 700 });
    handText(2230, 2120, "• S<sub>N</sub>1: CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Br < (CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>Br < sec-BuBr < tert-BuBr", 251.0, 4.0, { size: 24 });
    handText(2250, 2158, "(TRAP: (CH<sub>3</sub>)<sub>2</sub>CH- has stronger +I than n-Pr, so faster in S<sub>N</sub>1! S<sub>N</sub>2 is reverse!)", 256.0, 4.2, { size: 23, color: "#b8252a" });
    handText(2210, 2210, "Ex 6.7(ii) Ph<sub>2</sub>C(CH<sub>3</sub>)Br > Ph<sub>2</sub>CHBr > PhCH(CH<sub>3</sub>)Br > PhCH<sub>2</sub>Br  (S<sub>N</sub>1; S<sub>N</sub>2 reverse!)", 262.0, 4.4, { size: 24, color: "#1d6f42", weight: 700 });
  }
});