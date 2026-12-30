registerLecture({
  title: "Unit 6 — Lecture 1: Introduction & Classification",
  audioSrc: "",
  totalDuration: 245,
  camCues: [
    { t: 0,   cx: 800,  cy: 340,  w: 880, h: 400, caption: "Unit 6: Replacing H in aliphatic/aromatic hydrocarbons with halogen gives haloalkanes or haloarenes." },
    { t: 10,  cx: 800,  cy: 640,  w: 920, h: 420, caption: "Haloalkanes have halogen on an sp³ carbon; haloarenes have halogen on an sp² carbon of an aromatic ring." },
    { t: 24,  cx: 2650, cy: 310,  w: 880, h: 340, caption: "Uses: solvents for non-polar compounds and starting materials for organic synthesis." },
    { t: 33,  cx: 2650, cy: 610,  w: 960, h: 470, caption: "Clinical drugs: Chloramphenicol (typhoid), Thyroxine (goiter), Chloroquine (malaria), Halothane (anaesthetic), Fluorinated blood substitutes." },
    { t: 52,  cx: 2650, cy: 870,  w: 920, h: 300, caption: "Trap: ChloroQUINE (Malaria) vs Chloramphenicol (Typhoid). Halogenated compounds persist—soil bacteria can't break them down!" },
    { t: 65,  cx: 4600, cy: 400,  w: 940, h: 360, caption: "6.1.1 Classification by halogen count: Mono-, Di-, and Polyhalogen (tri-, tetra-) haloalkanes..." },
    { t: 76,  cx: 4600, cy: 680,  w: 940, h: 360, caption: "...and Mono-, Di-, Trihaloarenes." },
    { t: 87,  cx: 800,  cy: 1850, w: 920, h: 380, caption: "6.1.2 sp³ C—X bond: (a) Alkyl halides (CₙH₂ₙ₊₁X) — Primary (1°), Secondary (2°), Tertiary (3°)." },
    { t: 115, cx: 2650, cy: 2000, w: 940, h: 480, caption: "(b) Allylic halides: Halogen on sp³ carbon ADJACENT to C=C (open chain & cyclohexene)." },
    { t: 139, cx: 4600, cy: 2000, w: 940, h: 480, caption: "(c) Benzylic halides: Halogen on sp³ carbon attached to aromatic ring — Trap: can be 1°, 2°, OR 3°!" },
    { t: 167, cx: 800,  cy: 3450, w: 940, h: 480, caption: "6.1.3 sp² C—X bond: (a) Vinylic halides — halogen DIRECTLY on sp² carbon of C=C." },
    { t: 191, cx: 2650, cy: 3450, w: 940, h: 480, caption: "(b) Aryl halides — halogen DIRECTLY on sp² carbon of an aromatic ring." },
    { t: 213, cx: 4600, cy: 3470, w: 980, h: 520, caption: "Mnemonics: Allylic (Adjacent sp³) vs Vinylic (Very-on C=C sp²); Benzylic (sp³ spacer) vs Aryl (direct on ring)." }
  ],
  build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
    handHighlight(460, 198, 670, 0.4, 0.9, "#fde047");
    handText(800, 165, "Unit 6: Haloalkanes & Haloarenes", 0.2, 1.8, { size: 52, title: true, align: "center" });
    handText(400, 285, "Hydrocarbon (R—H / Ar—H)", 2.8, 2.0, { size: 32 });
    handArrow(765, 310, 910, 310, 4.8, 1.0, { color: "#1d6f42", width: 3 });
    handText(805, 268, "-H, +X", 5.0, 0.9, { size: 24, color: "#1d6f42" });
    handText(925, 285, "R—X / Ar—X", 6.0, 1.6, { size: 33, color: "#b8252a", weight: 700 });

    handText(580, 470, "Haloalkane (Alkyl halide)", 10.2, 1.5, { size: 32, color: "#185a94", align: "center", weight: 700 });
    handLine(510, 585, 665, 585, 11.8, 0.9);
    handText(572, 560, "C", 12.2, 0.4, { size: 34, weight: 700 });
    handText(672, 560, "X", 12.8, 0.4, { size: 34, color: "#1d6f42", weight: 700 });
    handCircle(582, 582, 24, 24, 13.4, 0.7, { color: "#b8252a", width: 2.5 });
    handText(580, 660, "sp<sup>3</sup> carbon", 14.2, 1.4, { size: 30, color: "#b8252a", align: "center" });

    handText(1030, 470, "Haloarene (Aryl halide)", 16.5, 1.5, { size: 32, color: "#185a94", align: "center", weight: 700 });
    handBenzene(990, 585, 50, 18.0, 2.0);
    handLine(1034, 560, 1085, 535, 20.0, 0.5, { color: "#1d6f42", width: 3.5 });
    handText(1090, 512, "X", 20.5, 0.4, { size: 34, color: "#1d6f42", weight: 700 });
    handCircle(1034, 560, 18, 18, 21.0, 0.6, { color: "#b8252a", width: 2.5 });
    handText(1030, 660, "sp<sup>2</sup> carbon", 21.8, 1.4, { size: 30, color: "#b8252a", align: "center" });

    handText(2260, 190, "Applications & Clinical Examples:", 24.2, 1.8, { size: 38, title: true, color: "#185a94" });
    handText(2270, 255, "• Solvents for non-polar compounds | Synthesis starting materials", 26.2, 3.0, { size: 28 });
    handText(2260, 425, "1. Chloramphenicol (microbes) → Typhoid fever", 34.0, 2.8, { size: 29 });
    handText(2260, 480, "2. Thyroxine (I-hormone) → deficiency = Goiter", 37.5, 2.8, { size: 29 });
    handText(2260, 535, "3. Chloroquine (synthetic) → Malaria", 41.0, 2.5, { size: 29 });
    handText(2260, 590, "4. Halothane → Surgical anaesthetic", 44.2, 2.4, { size: 29 });
    handText(2260, 645, "5. Fully fluorinated compds → Blood substitutes", 47.2, 2.6, { size: 29 });
    handHighlight(2260, 815, 760, 52.2, 0.8, "#fecaca");
    handText(2265, 785, "TRAP: ChloroQUINE (Q=Queen mosquito→Malaria) vs Chloramphenicol (Typhoid)", 53.0, 3.8, { size: 27, color: "#b8252a", weight: 700 });
    handText(2265, 850, "Persistence: Resist breakdown by soil bacteria!", 57.5, 3.2, { size: 28, color: "#1d6f42", weight: 700 });

    handText(4600, 215, "6.1.1 By Number of Halogen Atoms", 65.2, 1.8, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4300, 320, "C<sub>2</sub>H<sub>5</sub>X (Mono)", 67.5, 1.5, { size: 30, align: "center" });
    handText(4600, 320, "CH<sub>2</sub>X—CH<sub>2</sub>X (Di)", 70.0, 1.8, { size: 30, align: "center" });
    handText(4900, 320, "CH<sub>2</sub>X—CHX—CH<sub>2</sub>X (Tri)", 72.5, 2.0, { size: 28, align: "center" });
    handBenzene(4290, 620, 44, 76.2, 1.6); handLine(4328, 598, 4365, 580, 77.8, 0.3); handText(4370, 560, "X", 78.1, 0.3, { size: 26, color: "#1d6f42", weight: 700 });
    handText(4300, 690, "Monohaloarene", 78.5, 1.0, { size: 25, align: "center" });
    handBenzene(4590, 620, 44, 79.8, 1.6); handLine(4590, 576, 4590, 545, 81.4, 0.3); handText(4582, 518, "X", 81.6, 0.2, { size: 26, color: "#1d6f42", weight: 700 });
    handLine(4628, 598, 4662, 580, 81.8, 0.3); handText(4666, 560, "X", 82.0, 0.2, { size: 26, color: "#1d6f42", weight: 700 });
    handText(4600, 690, "Dihaloarene", 82.2, 1.0, { size: 25, align: "center" });
    handBenzene(4890, 620, 44, 83.4, 1.6); handText(4900, 690, "Trihaloarene (1,2,3-X)", 85.0, 1.2, { size: 25, align: "center" });

    handText(800, 1690, "6.1.2 sp<sup>3</sup> C—X: (a) Alkyl Halides (C<sub>n</sub>H<sub>2n+1</sub>X)", 87.2, 2.0, { size: 38, title: true, color: "#185a94", align: "center" });
    handText(490, 1840, "R'—CH<sub>2</sub>—X", 91.0, 1.4, { size: 32, align: "center", weight: 700 }); handText(490, 1895, "Primary (1°)", 92.6, 1.0, { size: 28, color: "#185a94", align: "center" });
    handText(800, 1840, "R'R''CH—X", 95.0, 1.4, { size: 32, align: "center", weight: 700 }); handText(800, 1895, "Secondary (2°)", 96.6, 1.0, { size: 28, color: "#185a94", align: "center" });
    handText(1110, 1840, "R'R''R'''C—X", 99.0, 1.4, { size: 32, align: "center", weight: 700 }); handText(1110, 1895, "Tertiary (3°)", 100.6, 1.0, { size: 28, color: "#185a94", align: "center" });

    handText(2650, 1790, "(b) Allylic Halides (sp<sup>3</sup> C ADJACENT to C=C)", 115.2, 2.2, { size: 36, title: true, color: "#185a94", align: "center" });
    handDoubleLine(2280, 2000, 2360, 1960, 119.0, 1.0, { color: "#b8252a", width: 3 });
    handLine(2360, 1960, 2440, 2000, 120.2, 0.8);
    handText(2446, 1982, "CH<sub>2</sub>X", 121.0, 0.9, { size: 32, color: "#1d6f42", weight: 700 });
    handCyclohexene(2830, 2020, 56, 1, 125.0, 2.4);
    handLine(2830, 1964, 2830, 1918, 127.5, 0.5, { color: "#1d6f42", width: 3.5 });
    handText(2820, 1885, "X", 128.0, 0.4, { size: 32, color: "#1d6f42", weight: 700 });
    handArrow(2940, 1940, 2845, 1965, 129.0, 0.9, { color: "#185a94", width: 2.5 });
    handText(2950, 1920, "Allylic carbon", 130.0, 1.2, { size: 26, color: "#185a94" });

    handText(4600, 1770, "(c) Benzylic Halides (sp<sup>3</sup> C attached to ring)", 139.2, 2.2, { size: 36, title: true, color: "#185a94", align: "center" });
    handBenzene(4320, 1950, 48, 143.0, 1.8); handLine(4362, 1926, 4406, 1926, 144.8, 0.5);
    handText(4412, 1904, "CH<sub>2</sub>X (1°)", 145.4, 1.2, { size: 29, color: "#1d6f42", weight: 700 });
    handBenzene(4700, 1950, 48, 148.0, 1.8);
    handText(4765, 1900, "C(R')(R'')X  → 2° or 3°!", 150.0, 2.2, { size: 29, color: "#b8252a", weight: 700 });
    handHighlight(4220, 2120, 760, 155.0, 0.8, "#fecaca");
    handText(4600, 2095, "TRAP: Benzylic is NOT always 1°! Can be 1°, 2°, or 3°.", 155.8, 2.6, { size: 28, color: "#b8252a", align: "center", weight: 700 });

    handText(800, 3230, "6.1.3 sp<sup>2</sup> C—X: (a) Vinylic (Direct on C=C)", 167.2, 2.2, { size: 38, title: true, color: "#185a94", align: "center" });
    handDoubleLine(460, 3440, 540, 3440, 171.0, 1.0, { color: "#b8252a", width: 3 });
    handLine(540, 3440, 595, 3490, 172.2, 0.6, { color: "#1d6f42", width: 3.5 });
    handText(600, 3475, "X", 172.8, 0.4, { size: 34, color: "#1d6f42", weight: 700 });
    handCyclohexene(960, 3470, 56, 0, 176.0, 2.2);
    handLine(1008, 3442, 1055, 3418, 178.2, 0.5, { color: "#1d6f42", width: 3.5 });
    handText(1062, 3396, "X", 178.7, 0.4, { size: 34, color: "#1d6f42", weight: 700 });

    handText(2650, 3250, "(b) Aryl Halides (Direct on sp<sup>2</sup> aromatic C)", 191.2, 2.2, { size: 38, title: true, color: "#185a94", align: "center" });
    handBenzene(2450, 3470, 54, 195.0, 2.0); handLine(2496, 3444, 2545, 3420, 197.0, 0.5, { color: "#1d6f42", width: 3.5 });
    handText(2552, 3398, "X", 197.5, 0.4, { size: 34, color: "#1d6f42", weight: 700 });
    handText(2730, 3480, "H<sub>3</sub>C—", 200.0, 0.8, { size: 28 });
    handBenzene(2865, 3470, 54, 201.0, 2.0); handLine(2911, 3444, 2960, 3420, 203.0, 0.5, { color: "#1d6f42", width: 3.5 });
    handText(2967, 3398, "X", 203.5, 0.4, { size: 34, color: "#1d6f42", weight: 700 });

    handText(4600, 3230, "Zero-Confusion Mnemonics", 213.2, 1.8, { size: 42, title: true, color: "#b8252a", align: "center" });
    handBox(4180, 3315, 840, 145, 215.5, 1.4, { color: "#185a94", width: 2.5 });
    handText(4205, 3330, "Allylic vs Vinylic:", 217.0, 1.2, { size: 31, color: "#185a94", weight: 700 });
    handText(4215, 3380, "A = Adjacent (sp³ next to C=C)  |  V = Very-on (sp² on C=C)", 218.4, 3.6, { size: 28 });
    handBox(4180, 3500, 840, 155, 224.5, 1.4, { color: "#1d6f42", width: 2.5 });
    handText(4205, 3515, "Benzylic vs Aryl:", 226.0, 1.2, { size: 31, color: "#1d6f42", weight: 700 });
    handText(4215, 3565, "Benzylic = sp³ spacer C (1°, 2°, 3°)  |  Aryl = direct on ring (sp²)", 227.4, 3.8, { size: 28 });
  }
});