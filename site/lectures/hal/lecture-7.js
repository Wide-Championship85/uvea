registerLecture({
  title: "Unit 6 — Lecture 7: Elimination, Zaitsev Rule, Grignard & Wurtz",
  audioSrc: "",
  totalDuration: 240,
  camCues: [
    { t: 0,   cx: 800,  cy: 450,  w: 960, h: 520, caption: "2. Elimination (β-elimination): Haloalkane with β-H heated with alcoholic KOH loses H from β-C and X from α-C to form an alkene." },
    { t: 48,  cx: 2650, cy: 460,  w: 960, h: 520, caption: "Zaitsev (Saytzeff) Rule (1875): Preferred alkene has MORE alkyl groups on C=C. 2-Bromopentane → Pent-2-ene (81% major) + Pent-1-ene (19%)." },
    { t: 96,  cx: 4600, cy: 460,  w: 980, h: 520, caption: "Elimination vs Substitution: Bulkier base prefers elimination! Trap: Aq. KOH → alcohol (SN), Alc. KOH → alkene (Elimination)." },
    { t: 146, cx: 800,  cy: 2150, w: 960, h: 520, caption: "3. Reaction with Metals — Grignard Reagent (RMgX, 1900): R–Br + Mg (dry ether) → R–MgBr. Polar δ-R—Mgδ+ Xδ- reacts with ANY proton source!" },
    { t: 196, cx: 2650, cy: 2150, w: 960, h: 500, caption: "Wurtz Reaction: 2 RX + 2 Na (dry ether) → R–R + 2 NaX (doubles the carbon chain!)." }
  ],
  build({ handLine, handDoubleLine, handArrow, handHighlight, handBox, handText }) {
    // === SCENE 1: β-Elimination ===
    handText(800, 195, "2. Elimination Reactions (β-Elimination)", 0.3, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(800, 260, "α-C = holds X   |   β-C = adjacent carbon (must have β-H!)", 2.8, 3.0, { size: 27, color: "#5c6370", align: "center" });
    handText(800, 325, "Reagent: Alcoholic KOH + Heat", 6.5, 2.0, { size: 30, color: "#b8252a", align: "center", weight: 700 });

    handText(420, 410, "H", 9.5, 0.5, { size: 28, color: "#1d6f42", weight: 700 });
    handLine(430, 442, 430, 475, 10.0, 0.4);
    handText(415, 478, "C<sup>β</sup>—C<sup>α</sup>", 10.6, 1.2, { size: 32, weight: 700 });
    handLine(505, 512, 505, 545, 12.0, 0.4);
    handText(495, 545, "X", 12.4, 0.4, { size: 28, color: "#b8252a", weight: 700 });
    handArrow(570, 495, 700, 495, 13.5, 0.9);
    handText(635, 455, "Base (B:)", 14.0, 0.8, { size: 22, color: "#185a94", align: "center" });
    handText(720, 478, ">C=C<  +  B—H  +  X<sup>−</sup>", 15.2, 2.4, { size: 32, color: "#1d6f42", weight: 700 });

    // === SCENE 2: Zaitsev (Saytzeff) Rule ===
    handText(2650, 195, "Zaitsev (Saytzeff) Rule (1875)", 48.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(2650, 260, "\"Preferred alkene = MORE alkyl groups attached to the C=C carbons\"", 50.8, 3.8, { size: 26, color: "#185a94", align: "center", weight: 700 });
    handText(2650, 350, "CH<sub>3</sub>—CH<sub>2</sub>—CH<sub>2</sub>—CH(Br)—CH<sub>3</sub>  (2-Bromopentane) + alc. OH<sup>−</sup>", 56.0, 3.6, { size: 27, align: "center", weight: 700 });

    handHighlight(2220, 450, 420, 61.0, 0.8, "#bbf7d0");
    handText(2430, 425, "Pent-2-ene (81% MAJOR!)", 61.6, 2.4, { size: 28, color: "#1d6f42", align: "center", weight: 700 });
    handText(2430, 475, "CH<sub>3</sub>CH<sub>2</sub>CH=CHCH<sub>3</sub>  (2 alkyls on C=C)", 64.5, 2.8, { size: 23, align: "center" });

    handText(2900, 425, "Pent-1-ene (19% minor)", 69.0, 2.2, { size: 26, color: "#5c6370", align: "center" });
    handText(2900, 475, "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH=CH<sub>2</sub>  (1 alkyl on C=C)", 71.5, 2.8, { size: 23, color: "#5c6370", align: "center" });

    handText(2650, 575, "MNEMONIC: \"More Substituted = More Stable = Saytzeff\"", 76.5, 3.2, { size: 27, color: "#b8252a", align: "center", weight: 700 });

    // === SCENE 3: Elimination vs Substitution ===
    handText(4600, 195, "Elimination vs Substitution (Competition!)", 96.2, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4180, 265, "• Bulkier nucleophile (e.g. t-BuO<sup>−</sup>) → acts as BASE → ELIMINATION!", 99.0, 3.8, { size: 26, color: "#b8252a", weight: 700 });
    handText(4180, 320, "• 1° halide → prefers S<sub>N</sub>2", 104.0, 2.0, { size: 26 });
    handText(4180, 370, "• 2° halide → S<sub>N</sub>2 or Elimination (depends on base strength/size)", 107.0, 3.6, { size: 26 });
    handText(4180, 420, "• 3° halide → S<sub>N</sub>1 or Elimination (depends on carbocation/alkene stability)", 111.5, 3.8, { size: 26 });

    handHighlight(4180, 515, 840, 117.0, 0.8, "#fde047");
    handText(4600, 490, "EXAM CLASSIC (Ex 6.20): Aqueous KOH → Alcohol (S<sub>N</sub>)   |   Alcoholic KOH → Alkene (E)", 117.8, 4.6, { size: 25, color: "#b8252a", align: "center", weight: 700 });

    // === SCENE 4: Grignard Reagents ===
    handText(800, 1890, "3. Reaction with Metals: Grignard Reagents", 146.2, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(800, 1950, "CH<sub>3</sub>CH<sub>2</sub>Br  +  Mg  —(dry ether)→  CH<sub>3</sub>CH<sub>2</sub>MgBr  (Victor Grignard, 1900)", 149.0, 3.8, { size: 27, color: "#1d6f42", align: "center", weight: 700 });
    handText(800, 2015, "Polarity:  R<sup>δ−</sup> — Mg<sup>δ+</sup> X<sup>δ−</sup>   (C–Mg covalent & polar; Mg–X ionic)", 154.0, 3.6, { size: 27, align: "center" });

    handHighlight(370, 2110, 860, 159.0, 0.8, "#fecaca");
    handText(800, 2085, "WHY ANHYDROUS (DRY) ETHER? (Ex 6.12)", 159.8, 2.4, { size: 28, color: "#b8252a", align: "center", weight: 700 });
    handText(800, 2135, "RMgX + H<sub>2</sub>O (or ROH / RNH<sub>2</sub>)  →  R—H (alkane!) + Mg(OH)X", 163.0, 3.6, { size: 27, align: "center", weight: 700 });
    handText(800, 2185, "Reacts with ANY proton source—even traces of moisture destroy it!", 167.5, 3.4, { size: 25, color: "#5c6370", align: "center" });

    // === SCENE 5: Wurtz Reaction ===
    handText(2650, 1910, "Wurtz Reaction (Chain Doubling!)", 196.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handBox(2220, 1990, 860, 120, 199.0, 1.2, { color: "#1d6f42", width: 2.5 });
    handText(2650, 2025, "2 R—X  +  2 Na  —(dry ether)→  R—R  +  2 NaX", 200.8, 3.6, { size: 32, color: "#1d6f42", align: "center", weight: 700 });
    handText(2650, 2145, "Produces symmetrical alkanes with DOUBLE the carbon atoms!", 206.0, 3.6, { size: 27, align: "center" });
    handText(2650, 2200, "e.g. 2 CH<sub>3</sub>CH<sub>2</sub>Br + 2 Na → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> (Butane) + 2 NaBr", 210.5, 3.8, { size: 26, color: "#b8252a", align: "center", weight: 700 });
  }
});