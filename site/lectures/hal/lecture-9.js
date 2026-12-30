registerLecture({
  title: "Unit 6 — Lecture 9: Polyhalogen Compounds & NCERT Exercise Traps",
  audioSrc: "",
  totalDuration: 300,
  camCues: [
    { t: 0,   cx: 800,  cy: 450,  w: 960, h: 520, caption: "6.8.1 Dichloromethane (CH₂Cl₂) & 6.8.2 Chloroform (CHCl₃): Uses, CNS toxicity, and the PHOSGENE trap (stored in dark, filled bottles!)." },
    { t: 62,  cx: 2650, cy: 460,  w: 960, h: 520, caption: "6.8.3 Iodoform (CHI₃ — free I₂ is antiseptic!) & 6.8.4 Carbon tetrachloride (CCl₄ — liver cancer, fire extinguisher, ozone depletion)." },
    { t: 120, cx: 4600, cy: 460,  w: 980, h: 540, caption: "6.8.5 Freons (Freon 12 = CCl₂F₂ via Swarts; stratospheric radical ozone depletion) & 6.8.6 DDT (Paul Muller 1948, fat-soluble bioaccumulation)." },
    { t: 184, cx: 800,  cy: 2150, w: 980, h: 540, caption: "Exercises 6.4–6.13 Highlights: Highest dipole = CH₂Cl₂; C₅H₁₀ single monochloride = Cyclopentane; Chlorobenzene dipole < cyclohexyl chloride." },
    { t: 240, cx: 2650, cy: 2150, w: 980, h: 540, caption: "Exercises 6.14–6.22 Must-Know Conversions & Puzzle 6.21 (Isobutyl bromide → 2-methylpropene → t-BuBr → 2,5-dimethylhexane!)." }
  ],
  build({ handHighlight, handBox, handText }) {
    // === SCENE 1: DCM & Chloroform ===
    handText(800, 190, "6.8 Polyhalogen Compounds: DCM & Chloroform", 0.3, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(360, 265, "6.8.1 Dichloromethane (CH<sub>2</sub>Cl<sub>2</sub>, Methylene chloride):", 3.0, 2.8, { size: 27, color: "#185a94", weight: 700 });
    handText(380, 310, "• Paint remover, aerosol propellant, drug solvent, metal cleaning; harms CNS / burns cornea", 6.2, 4.2, { size: 24 });

    handText(360, 375, "6.8.2 Trichloromethane (CHCl<sub>3</sub>, Chloroform):", 11.5, 2.6, { size: 27, color: "#185a94", weight: 700 });
    handText(380, 420, "• Modern use: making Freon R-22 (once anaesthetic, replaced by ether); liver/kidney damage", 14.5, 4.4, { size: 24 });

    handHighlight(360, 505, 860, 20.5, 0.9, "#fecaca");
    handText(800, 478, "PHOSGENE EXAM TRAP:  2 CHCl<sub>3</sub> + O<sub>2</sub> —(light)→ 2 COCl<sub>2</sub> (Phosgene!) + 2 HCl", 21.4, 4.4, { size: 25, color: "#b8252a", align: "center", weight: 700 });
    handText(800, 535, "Stored in CLOSED, DARK-COLOURED, COMPLETELY FILLED bottles (blocks air + light!)", 26.5, 4.0, { size: 24, color: "#1d6f42", align: "center", weight: 700 });

    // === SCENE 2: Iodoform & CCl4 ===
    handText(2650, 195, "6.8.3 Iodoform & 6.8.4 Carbon Tetrachloride", 62.2, 2.0, { size: 40, title: true, color: "#185a94", align: "center" });
    handHighlight(2210, 290, 860, 65.0, 0.8, "#fde047");
    handText(2210, 265, "6.8.3 Iodoform (CHI<sub>3</sub>): Antiseptic action is due to FREE IODINE (I<sub>2</sub>), NOT CHI<sub>3</sub>!", 65.6, 4.2, { size: 26, color: "#b8252a", weight: 700 });
    handText(2230, 315, "(Replaced by better iodine formulations due to its bad smell)", 70.5, 3.0, { size: 24, color: "#5c6370" });

    handText(2210, 385, "6.8.4 Tetrachloromethane (CCl<sub>4</sub>):", 75.0, 2.0, { size: 28, color: "#185a94", weight: 700 });
    handText(2230, 430, "• Feedstock for CFCs, pharma/solvent; earlier cleaning fluid & fire extinguisher", 77.5, 4.0, { size: 25 });
    handText(2230, 480, "• Hazards: liver cancer, nerve damage, irregular heartbeat, OZONE DEPLETION (↑ UV)", 82.2, 4.4, { size: 25, color: "#b8252a" });

    // === SCENE 3: Freons & DDT ===
    handText(4600, 195, "6.8.5 Freons & 6.8.6 DDT", 120.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(4180, 265, "6.8.5 Freons (CFCs of CH<sub>4</sub> & C<sub>2</sub>H<sub>6</sub>):", 123.0, 2.4, { size: 28, color: "#185a94", weight: 700 });
    handText(4200, 310, "• Stable, unreactive, non-toxic, easily liquefiable. Freon-12 (CCl<sub>2</sub>F<sub>2</sub>) via Swarts reaction!", 126.0, 4.4, { size: 25 });
    handText(4200, 358, "• Diffuses unchanged to stratosphere → initiates radical chain reactions destroying O<sub>3</sub>.", 131.0, 4.2, { size: 24, color: "#b8252a" });

    handText(4180, 425, "6.8.6 p,p'-Dichlorodiphenyltrichloroethane (DDT):", 136.5, 2.6, { size: 28, color: "#1d6f42", weight: 700 });
    handText(4200, 470, "• Made 1873; insecticide discovered 1939 by Paul Muller (1948 Nobel Prize)", 139.8, 4.0, { size: 24 });
    handText(4200, 515, "• Problems: insect resistance, toxic to fish, fat-soluble → BIOACCUMULATES!", 144.5, 4.2, { size: 25, color: "#b8252a", weight: 700 });

    // === SCENE 4: Exercises 6.4–6.13 ===
    handText(800, 1890, "NCERT Exercise High-Yield Questions (6.4–6.13)", 184.2, 2.2, { size: 38, title: true, color: "#185a94", align: "center" });
    handText(370, 1960, "• Ex 6.4 Highest dipole moment (CH<sub>2</sub>Cl<sub>2</sub>, CHCl<sub>3</sub>, CCl<sub>4</sub>):  CH<sub>2</sub>Cl<sub>2</sub>! (CCl<sub>4</sub> = 0)", 187.0, 4.0, { size: 25, color: "#b8252a", weight: 700 });
    handText(370, 2015, "• Ex 6.5 C<sub>5</sub>H<sub>10</sub> (no dark rxn, 1 monochloride in sunlight):  Cyclopentane!", 192.0, 4.0, { size: 25, color: "#1d6f42", weight: 700 });
    handText(370, 2070, "• Ex 6.10 Major alkenes: 1-Br-1-methylcyclohexane → 1-methylcyclohexene;", 197.0, 3.8, { size: 24 });
    handText(395, 2110, "2-Cl-2-methylbutane → 2-methylbut-2-ene; 2,2,3-triMe-3-Br-pentane → 3,4,4-triMe-pent-2-ene", 201.5, 4.2, { size: 23 });
    handText(370, 2165, "• Ex 6.12(i) μ(chlorobenzene) < μ(cyclohexyl chloride): sp² C more electronegative + C=Cl resonance", 206.8, 4.4, { size: 24 });

    // === SCENE 5: Conversions & Ex 6.21 Puzzle ===
    handText(2650, 1890, "Key Conversions & Exercise 6.21 Puzzle", 240.2, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(2210, 1960, "• Ethanol → But-1-yne: EtOH + SOCl<sub>2</sub> → EtCl + NaC≡CH → CH<sub>3</sub>CH<sub>2</sub>C≡CH", 243.0, 4.2, { size: 24 });
    handText(2210, 2010, "• Propene → 1-Nitropropane: + HBr/peroxide → 1-Br-propane + AgNO<sub>2</sub> → 1-Nitropropane", 248.0, 4.4, { size: 24 });
    handText(2210, 2060, "• Aniline → Phenylisocyanide: CHCl<sub>3</sub> + alc. KOH (Carbylamine reaction!)", 253.2, 3.8, { size: 24, color: "#185a94", weight: 700 });

    handBox(2210, 2120, 880, 155, 258.0, 1.2, { color: "#b8252a", width: 2.5 });
    handText(2230, 2135, "Ex 6.21 Puzzle (C<sub>4</sub>H<sub>9</sub>Br (a) + Na ≠ n-octane!):", 259.6, 2.6, { size: 25, color: "#b8252a", weight: 700 });
    handText(2230, 2180, "(a) = Isobutyl bromide [(CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>Br]  —(alc. KOH)→  (b) = 2-Methylpropene", 262.8, 4.0, { size: 23 });
    handText(2230, 2222, "(b) + HBr → (c) = tert-Butyl bromide  |  (a) + Na → (d) = 2,5-Dimethylhexane!", 267.5, 4.0, { size: 23, color: "#1d6f42", weight: 700 });
  }
});