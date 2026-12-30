registerLecture({
  title: "Unit 6 — Lecture 6: Stereochemical Aspects of SN1 & SN2",
  audioSrc: "",
  totalDuration: 280,
  camCues: [
    { t: 0,   cx: 800,  cy: 450,  w: 960, h: 520, caption: "Optical Activity: Nicol prism produces plane polarised light; polarimeter measures rotation. (+) = dextro/clockwise; (-) = laevo/anticlockwise." },
    { t: 48,  cx: 2650, cy: 460,  w: 960, h: 520, caption: "Chirality (Van't Hoff & Le Bel, 1874): Asymmetric C (4 different groups) → non-superimposable mirror image (Chiral, active) vs Achiral (inactive)." },
    { t: 102, cx: 4600, cy: 460,  w: 980, h: 540, caption: "Propan-2-ol (achiral: 180° flip superimposes) vs Butan-2-ol (chiral!). Enantiomers, Racemic mixture (± or dl, 0° rotation), & Ex 6.8." },
    { t: 168, cx: 800,  cy: 2150, w: 960, h: 520, caption: "Retention of configuration: No bond to stereocentre breaks! Trap: (-)-2-methylbutan-1-ol → (+)-1-chloro-2-methylbutane (same config, sign flips!)." },
    { t: 222, cx: 2650, cy: 2150, w: 980, h: 540, caption: "SN2 of chiral halide = Inversion ((-)-2-bromooctane → (+)-octan-2-ol). SN1 of chiral halide = Racemisation (planar sp² carbocation → (±)-butan-2-ol)." }
  ],
  build({ handLine, handArrow, handCircle, handHighlight, handBox, handText }) {
    // === SCENE 1: Optical Activity ===
    handText(800, 195, "Stereochemistry: (i) Optical Activity", 0.3, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(380, 275, "• Ordinary light → [Nicol Prism] → Plane polarised light", 2.5, 3.0, { size: 28 });
    handText(380, 330, "• Measured using a Polarimeter", 6.2, 2.0, { size: 28, color: "#5c6370" });
    handBox(380, 385, 400, 145, 9.0, 1.0, { color: "#185a94", width: 2 });
    handText(580, 405, "Clockwise (Right)", 10.2, 1.4, { size: 28, color: "#185a94", align: "center", weight: 700 });
    handText(580, 455, "Dextrorotatory: d-form / (+)", 12.0, 1.8, { size: 26, align: "center" });

    handBox(820, 385, 400, 145, 14.5, 1.0, { color: "#b8252a", width: 2 });
    handText(1020, 405, "Anticlockwise (Left)", 15.7, 1.4, { size: 28, color: "#b8252a", align: "center", weight: 700 });
    handText(1020, 455, "Laevorotatory: l-form / (−)", 17.5, 1.8, { size: 26, align: "center" });

    handText(800, 575, "Louis Pasteur (1848): Mirror-image crystals rotate light equally, opposite sign!", 21.0, 3.8, { size: 26, color: "#1d6f42", align: "center", weight: 700 });

    // === SCENE 2: Chirality & Asymmetric Carbon ===
    handText(2650, 195, "(ii) Molecular Asymmetry & Chirality", 48.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(2650, 255, "Van't Hoff & Le Bel (1874): Tetrahedral C with 4 DIFFERENT groups = Asymmetric C (Stereocentre)", 50.6, 3.8, { size: 25, align: "center" });

    handBox(2220, 325, 410, 200, 55.5, 1.0, { color: "#1d6f42", width: 2.5 });
    handText(2425, 345, "CHIRAL (Hands)", 56.8, 1.4, { size: 30, color: "#1d6f42", align: "center", weight: 700 });
    handText(2425, 395, "Non-superimposable", 58.6, 1.4, { size: 26, align: "center" });
    handText(2425, 435, "mirror images", 60.2, 1.2, { size: 26, align: "center" });
    handText(2425, 480, "→ OPTICALLY ACTIVE", 61.8, 1.4, { size: 26, color: "#b8252a", align: "center", weight: 700 });

    handBox(2670, 325, 410, 200, 64.5, 1.0, { color: "#5c6370", width: 2.5 });
    handText(2875, 345, "ACHIRAL (Sphere/Cube)", 65.8, 1.4, { size: 30, color: "#5c6370", align: "center", weight: 700 });
    handText(2875, 395, "Superimposable", 67.6, 1.4, { size: 26, align: "center" });
    handText(2875, 435, "mirror images", 69.2, 1.2, { size: 26, align: "center" });
    handText(2875, 480, "→ OPTICALLY INACTIVE", 70.8, 1.4, { size: 26, align: "center", weight: 700 });

    handText(2650, 575, "Chiral examples: Butan-2-ol, 2-chlorobutane, 2,3-dihydroxypropanal, BrClCHI, 2-bromopropanoic acid", 74.0, 4.4, { size: 24, color: "#185a94", align: "center" });

    // === SCENE 3: Enantiomers, Racemic Mixture & Ex 6.8 ===
    handText(4600, 195, "Enantiomers, Racemic Mixture & Ex 6.8", 102.2, 2.0, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4180, 265, "• Propan-2-ol: 2 identical CH<sub>3</sub> groups → 180° rotation superimposes (ACHIRAL)", 104.5, 3.6, { size: 25 });
    handText(4180, 315, "• Butan-2-ol: 4 different groups (H, OH, CH<sub>3</sub>, C<sub>2</sub>H<sub>5</sub>) → CHIRAL!", 109.0, 3.4, { size: 25, color: "#1d6f42", weight: 700 });
    handText(4180, 365, "• Enantiomers: Non-superimposable mirror images; SAME m.p., b.p., refractive index; OPPOSITE light rotation.", 113.5, 4.4, { size: 24 });

    handHighlight(4180, 445, 840, 119.0, 0.8, "#fecaca");
    handText(4180, 420, "TRAP: Sign (+ / −) does NOT tell you absolute configuration!", 119.6, 3.2, { size: 26, color: "#b8252a", weight: 700 });
    handText(4180, 475, "• Racemic mixture (± or dl): 50:50 enantiomers → 0° rotation (external cancellation)", 124.0, 3.8, { size: 25 });
    handText(4180, 530, "Ex 6.8 Chiral vs Achiral: CH<sub>3</sub>CH(OH)Br(H) (chiral) vs CH<sub>3</sub>CHBr<sub>2</sub> (achiral); 2-bromobutane (chiral) vs 1-bromobutane (achiral)", 129.0, 4.8, { size: 23, color: "#185a94" });

    // === SCENE 4: Retention & Sign Flip Trap ===
    handText(800, 1890, "(iii) Retention of Configuration", 168.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(800, 1955, "If NO bond to the stereocentre breaks → spatial arrangement is preserved!", 170.5, 3.2, { size: 27, align: "center" });
    handText(380, 2035, "(−)-2-Methylbutan-1-ol  +  HCl  —(heat)→  (+)-1-Chloro-2-methylbutane  +  H<sub>2</sub>O", 175.0, 4.2, { size: 26, weight: 700 });
    handHighlight(380, 2135, 840, 180.5, 0.8, "#fde047");
    handText(800, 2105, "BIG EXAM TRAP: Configuration stayed the SAME (retention),", 181.2, 2.8, { size: 28, color: "#b8252a", align: "center", weight: 700 });
    handText(800, 2150, "yet optical rotation flipped from (−) to (+)! Different compounds = different signs.", 184.5, 3.6, { size: 26, color: "#b8252a", align: "center" });

    // === SCENE 5: SN2 Inversion vs SN1 Racemisation ===
    handText(2650, 1890, "S<sub>N</sub>2 = Inversion   |   S<sub>N</sub>1 = Racemisation", 222.2, 2.2, { size: 42, title: true, color: "#185a94", align: "center" });
    handBox(2210, 1965, 880, 130, 225.0, 1.2, { color: "#185a94", width: 2.5 });
    handText(2235, 1980, "S<sub>N</sub>2 (Optically active halide) → 100% INVERSION:", 226.5, 2.4, { size: 28, color: "#185a94", weight: 700 });
    handText(2235, 2030, "(−)-2-Bromooctane + OH<sup>−</sup>  →  (+)-Octan-2-ol + Br<sup>−</sup>  (backside attack!)", 229.5, 3.6, { size: 26 });

    handBox(2210, 2125, 880, 155, 235.0, 1.2, { color: "#1d6f42", width: 2.5 });
    handText(2235, 2140, "S<sub>N</sub>1 (Optically active halide) → RACEMISATION:", 236.5, 2.4, { size: 28, color: "#1d6f42", weight: 700 });
    handText(2235, 2188, "2-Bromobutane  →  planar sp<sup>2</sup> carbocation (achiral!)  +  OH<sup>−</sup> (front OR back)", 239.5, 3.8, { size: 25 });
    handText(2235, 2232, "→ (±)-Butan-2-ol  (50% same + 50% inverted)", 244.0, 3.2, { size: 26, color: "#b8252a", weight: 700 });
  }
});