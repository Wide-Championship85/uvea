registerLecture({
  title: "Unit 6 — Lecture 4: Physical Properties (B.P., M.P., Density, Solubility)",
  audioSrc: "",
  totalDuration: 225,
  camCues: [
    { t: 0,   cx: 800,  cy: 430,  w: 940, h: 480, caption: "6.6 Physical Properties: Pure alkyl halides are colourless, but R–Br and R–I develop colour in light! Volatile ones have a sweet smell." },
    { t: 36,  cx: 2650, cy: 460,  w: 960, h: 520, caption: "Boiling points: Polarity + higher mass → higher b.p. than hydrocarbons. Same alkyl group: RI > RBr > RCl > RF (van der Waals forces ↑)." },
    { t: 82,  cx: 4600, cy: 460,  w: 960, h: 520, caption: "Branching lowers b.p. (375 K → 364 K → 346 K). Dihalobenzenes: similar b.p., but p-isomer has MUCH higher m.p. (323 K) due to crystal symmetry!" },
    { t: 136, cx: 800,  cy: 2100, w: 960, h: 520, caption: "Density (Table 6.3): Bromo, iodo & polychloro alkanes are heavier than water. Density ↑ with C atoms, halogen count & halogen atomic mass." },
    { t: 178, cx: 2650, cy: 2100, w: 960, h: 520, caption: "Solubility & Intext 6.6: Very slightly soluble in water (can't beat H₂O H-bonds), completely soluble in organic solvents!" }
  ],
  build({ handLine, handBenzene, handHighlight, handBox, handText }) {
    // === SCENE 1: State, Colour, & B.P. Basics ===
    handText(800, 195, "6.6 Physical Properties", 0.3, 1.8, { size: 44, title: true, color: "#185a94", align: "center" });
    handText(380, 275, "• Pure alkyl halides = colourless; volatile ones have sweet smell", 2.4, 3.0, { size: 28 });
    handHighlight(380, 355, 820, 6.2, 0.8, "#fde047");
    handText(380, 330, "• R—Br and R—I develop COLOUR when exposed to light!", 7.0, 3.2, { size: 29, color: "#b8252a", weight: 700 });
    handText(380, 395, "• CH<sub>3</sub>Cl, CH<sub>3</sub>Br, C<sub>2</sub>H<sub>5</sub>Cl & some CFCs = gases at room temp", 11.2, 3.2, { size: 27 });
    handText(380, 450, "• Higher members = liquids or solids", 15.0, 2.2, { size: 27, color: "#5c6370" });
    handText(380, 515, "• B.P.(halide) >> B.P.(comparable hydrocarbon)", 18.2, 3.0, { size: 29, color: "#185a94", weight: 700 });
    handText(405, 565, "Why? Greater polarity + higher molar mass → stronger dipole-dipole & van der Waals!", 22.0, 4.2, { size: 25 });

    // === SCENE 2: B.P. Trend (Fig 6.1) ===
    handText(2650, 210, "Boiling Point Order (Same Alkyl Group)", 36.2, 2.0, { size: 40, title: true, color: "#185a94", align: "center" });
    handHighlight(2350, 320, 600, 39.0, 0.8, "#bbf7d0");
    handText(2650, 290, "R—I  >  R—Br  >  R—Cl  >  R—F", 39.6, 2.8, { size: 38, color: "#1d6f42", align: "center", weight: 700 });
    handText(2650, 365, "Size & mass of halogen ↑  →  more electrons → van der Waals forces ↑", 43.2, 3.6, { size: 27, align: "center" });

    // Mini visual bar sketch matching Fig 6.1
    handLine(2380, 620, 2920, 620, 48.0, 0.8);
    handLine(2380, 620, 2380, 430, 48.8, 0.7);
    handText(2330, 430, "B.P.", 49.5, 0.5, { size: 22 });
    handBox(2450, 520, 70, 100, 50.5, 0.6, { color: "#b8252a", width: 2.5 }); handText(2485, 630, "R–Cl", 51.2, 0.5, { size: 24, align: "center" });
    handBox(2590, 485, 70, 135, 52.0, 0.6, { color: "#185a94", width: 2.5 }); handText(2625, 630, "R–Br", 52.7, 0.5, { size: 24, align: "center" });
    handBox(2730, 445, 70, 175, 53.5, 0.6, { color: "#1d6f42", width: 2.5 }); handText(2765, 630, "R–I", 54.2, 0.5, { size: 24, align: "center" });
    handText(2650, 680, "TRAP: Don't guess R–F is highest because F is most polar—van der Waals wins!", 56.0, 4.0, { size: 25, color: "#b8252a", align: "center", weight: 700 });

    // === SCENE 3: Branching & Dihalobenzene M.P. ===
    handText(4600, 200, "Branching & Isomeric Dihalobenzenes", 82.2, 2.0, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4180, 270, "Branching ↑  →  Surface area ↓  →  Boiling Point ↓:", 84.5, 3.0, { size: 28, weight: 700 });
    handText(4200, 320, "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Br (375 K) > CH<sub>3</sub>CH<sub>2</sub>CH(Br)CH<sub>3</sub> (364 K) > (CH<sub>3</sub>)<sub>3</sub>CBr (346 K)", 88.0, 4.4, { size: 24, color: "#5c6370" });

    handText(4180, 395, "Dichlorobenzenes: similar b.p.; p-isomer higher m.p.", 94.0, 3.0, { size: 27, color: "#185a94", weight: 700 });
    function addChlorine(cx, cy, r, vertex, start) {
      var angle = -Math.PI / 2 + vertex * Math.PI / 3;
      var ux = Math.cos(angle), uy = Math.sin(angle);
      var x1 = cx + r * ux, y1 = cy + r * uy;
      var x2 = x1 + 24 * ux, y2 = y1 + 24 * uy;
      handLine(x1, y1, x2, y2, start, 0.5, { color: "#1e2430", width: 3 });
      handText(x2 + 15 * ux, y2 + 15 * uy - 11, "Cl", start + 0.5, 0.65, { size: 19, color: "#1d6f42", weight: 700, align: "center" });
    }
    handBenzene(4320, 518, 36, 98.0, 1.4);
    addChlorine(4320, 518, 36, 0, 99.4); addChlorine(4320, 518, 36, 1, 99.5);
    handBenzene(4600, 518, 36, 102.0, 1.4);
    addChlorine(4600, 518, 36, 0, 103.4); addChlorine(4600, 518, 36, 2, 103.5);
    handBenzene(4880, 518, 36, 106.0, 1.4);
    addChlorine(4880, 518, 36, 0, 107.4); addChlorine(4880, 518, 36, 3, 107.5);

    handText(4320, 608, "o-Dichlorobenzene (1,2)", 109.0, 1.2, { size: 19, color: "#185a94", align: "center", weight: 700 });
    handText(4600, 608, "m-Dichlorobenzene (1,3)", 109.0, 1.2, { size: 19, color: "#185a94", align: "center", weight: 700 });
    handText(4880, 608, "p-Dichlorobenzene (1,4)", 109.0, 1.2, { size: 19, color: "#185a94", align: "center", weight: 700 });
    handText(4320, 634, "b.p. 453 K", 110.2, 1.0, { size: 19, align: "center" });
    handText(4600, 634, "b.p. 446 K", 110.2, 1.0, { size: 19, align: "center" });
    handText(4880, 634, "b.p. 448 K", 110.2, 1.0, { size: 19, align: "center" });
    handText(4320, 658, "m.p. 256 K", 111.2, 1.0, { size: 19, align: "center" });
    handText(4600, 658, "m.p. 249 K", 111.2, 1.0, { size: 19, align: "center" });
    handHighlight(4788, 676, 184, 111.5, 0.7, "#fde047");
    handText(4880, 658, "m.p. 323 K", 112.2, 1.0, { size: 19, color: "#b8252a", align: "center", weight: 700 });
    handText(4600, 691, "Para symmetry allows more efficient crystal-lattice packing.", 116.0, 3.2, { size: 21, color: "#1d6f42", align: "center", weight: 700 });

    // === SCENE 4: Density (Table 6.3) ===
    handText(800, 1870, "Density (Table 6.3)", 136.2, 1.8, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(380, 1940, "• Bromo, iodo & polychloro derivatives are HEAVIER than water (> 1 g/mL)", 138.4, 3.6, { size: 27, color: "#b8252a", weight: 700 });
    handText(380, 1995, "• Density ↑ with: (1) No. of C atoms  (2) No. of halogens  (3) Atomic mass of X", 142.5, 4.0, { size: 26 });
    handBox(370, 2060, 860, 175, 147.2, 1.2, { color: "#185a94", width: 2 });
    handText(400, 2078, "n-C<sub>3</sub>H<sub>7</sub>Cl : 0.89 g/mL (< water!)    |    CH<sub>2</sub>Cl<sub>2</sub> : 1.336 g/mL", 149.0, 3.0, { size: 25 });
    handText(400, 2125, "n-C<sub>3</sub>H<sub>7</sub>Br : 1.335 g/mL                  |    CHCl<sub>3</sub>  : 1.489 g/mL", 153.0, 3.0, { size: 25 });
    handText(400, 2172, "n-C<sub>3</sub>H<sub>7</sub>I  : 1.747 g/mL                  |    CCl<sub>4</sub>   : 1.595 g/mL", 157.0, 3.0, { size: 25 });

    // === SCENE 5: Solubility & Intext 6.6 ===
    handText(2650, 1870, "Solubility & Intext 6.6", 178.2, 1.8, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(2210, 1940, "• Water: Very slightly soluble!", 180.5, 2.0, { size: 29, color: "#b8252a", weight: 700 });
    handText(2230, 1990, "Energy needed to break H₂O H-bonds > energy released by new R–X···H₂O attractions", 183.0, 4.2, { size: 25 });
    handText(2210, 2050, "• Organic solvents: Soluble (new attractions ≈ old attractions in strength)", 188.0, 3.6, { size: 26, color: "#1d6f42", weight: 700 });

    handBox(2210, 2115, 880, 155, 193.0, 1.2, { color: "#185a94", width: 2 });
    handText(2230, 2130, "Intext 6.6 (Increasing Boiling Point):", 194.5, 2.0, { size: 27, color: "#185a94", weight: 700 });
    handText(2230, 2175, "(i)  CH<sub>3</sub>Cl < CH<sub>3</sub>Br < CH<sub>2</sub>Br<sub>2</sub> < CHBr<sub>3</sub>  (Molar mass ↑)", 197.0, 3.6, { size: 25 });
    handText(2230, 2220, "(ii) Isopropyl chloride < 1-Chloropropane < 1-Chlorobutane  (Branching ↓ b.p.)", 201.5, 4.0, { size: 25 });
  }
});
