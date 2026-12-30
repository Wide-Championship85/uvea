registerLecture({
  title: "Unit 6 — Lecture 3: Nature of C–X Bond & Methods of Preparation",
  audioSrc: "", // e.g. "audio/lecture-3.mp3"
  totalDuration: 300,
  camCues: [
    { t: 0,   cx: 800,  cy: 450,  w: 960,  h: 520, caption: "6.3 Nature of C–X Bond: Polarised δ+C—Xδ-. Going down group: size & bond length increase, bond enthalpy decreases. Trap: CH₃Cl has higher dipole moment than CH₃F!" },
    { t: 38,  cx: 2650, cy: 480,  w: 980,  h: 540, caption: "6.4.1 From Alcohols: HCl/ZnCl₂ (3° > 2° > 1°), NaBr/H₂SO₄, KI in 95% H₃PO₄ (never H₂SO₄!), PX₃, PCl₅, red P/X₂, and SOCl₂ (best—gaseous byproducts!)." },
    { t: 84,  cx: 2650, cy: 960,  w: 920,  h: 280, caption: "Exam Trap: Why can't phenols make aryl halides this way? C–O bond in phenol has partial double bond character—too strong to break!" },
    { t: 104, cx: 4600, cy: 480,  w: 980,  h: 540, caption: "6.4.2 From Hydrocarbons: (I) Free radical halogenation gives mixtures (Ex 6.3: 4 isomers!). (II) Alkenes + HX (Markovnikov) & Br₂/CCl₄ (test for double bond!)." },
    { t: 152, cx: 800,  cy: 2150, w: 960,  h: 500, caption: "6.4.3 Halogen Exchange: Finkelstein (NaI / dry acetone → R–I; NaCl/NaBr precipitates!) & Swarts (AgF/Hg₂F₂/CoF₂/SbF₃ → R–F)." },
    { t: 192, cx: 2650, cy: 2150, w: 980,  h: 540, caption: "6.5 Preparation of Haloarenes: (i) Electrophilic substitution (Fe/dark; I₂ needs HNO₃/HIO₄). (ii) Sandmeyer reaction (ArNH₂ → ArN₂⁺X⁻ → Cu₂X₂ or KI)." },
    { t: 244, cx: 4600, cy: 2150, w: 980,  h: 540, caption: "Example 6.4 (including Peroxide anti-Markovnikov!) & Intext Questions 6.2–6.5." }
  ],
  build({ handLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handHighlight, handBox, handText }) {
    // === SCENE 1: 6.3 Nature of C–X Bond & Table 6.2 ===
    handText(800, 195, "6.3 Nature of C—X Bond", 0.3, 1.8, { size: 44, title: true, color: "#185a94", align: "center" });
    handText(800, 260, "—C<sup>δ+</sup> — X<sup>δ−</sup>   (Halogen is more electronegative)", 2.2, 2.2, { size: 32, color: "#b8252a", align: "center", weight: 700 });
    handText(800, 315, "Down group (F → I):  Size ↑  |  Bond length ↑  |  Bond enthalpy ↓", 5.0, 2.8, { size: 27, align: "center" });

    handBox(380, 365, 840, 220, 8.5, 1.5, { color: "#185a94", width: 2 });
    handText(405, 375, "Bond       Length (pm)    Enthalpy (kJ/mol)    Dipole (D)", 10.2, 2.0, { size: 24, color: "#185a94", weight: 700 });
    handText(405, 418, "CH<sub>3</sub>—F         139               452                1.847", 12.6, 2.2, { size: 24 });
    handHighlight(400, 480, 800, 15.2, 0.8, "#fde047");
    handText(405, 458, "CH<sub>3</sub>—Cl        178               351                1.860  ← MAX!", 15.8, 2.5, { size: 24, color: "#b8252a", weight: 700 });
    handText(405, 498, "CH<sub>3</sub>—Br        193               293                1.830", 19.0, 2.0, { size: 24 });
    handText(405, 538, "CH<sub>3</sub>—I         214               234                1.636", 21.5, 2.0, { size: 24 });

    handText(800, 610, "EXAM TRAP: CH<sub>3</sub>Cl > CH<sub>3</sub>F in dipole moment (bigger C–Cl distance wins!)", 25.0, 3.6, { size: 26, color: "#b8252a", align: "center", weight: 700 });

    // === SCENE 2: 6.4.1 From Alcohols ===
    handText(2650, 200, "6.4.1 Preparation from Alcohols (Best Route!)", 38.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(2220, 270, "• R—OH + HCl  —(ZnCl<sub>2</sub>)→  R—Cl + H<sub>2</sub>O   [Reactivity: 3° > 2° > 1°]", 40.5, 4.0, { size: 27 });
    handText(2240, 315, "(3° alcohol reacts just by shaking with conc. HCl at room temp!)", 45.0, 3.0, { size: 24, color: "#5c6370" });
    handText(2220, 365, "• R—OH + NaBr + H<sub>2</sub>SO<sub>4</sub>  →  R—Br + NaHSO<sub>4</sub> + H<sub>2</sub>O  (or 48% HBr)", 48.5, 3.6, { size: 27 });
    handText(2220, 415, "• R—OH + NaI / KI  —(95% H<sub>3</sub>PO<sub>4</sub>)→  R—I   (NEVER use H<sub>2</sub>SO<sub>4</sub>!)", 53.0, 3.8, { size: 27, color: "#b8252a", weight: 700 });
    handText(2220, 465, "• 3 R—OH + PX<sub>3</sub> → 3 R—X + H<sub>3</sub>PO<sub>3</sub>   |   R—OH + PCl<sub>5</sub> → R—Cl + POCl<sub>3</sub> + HCl", 57.5, 4.2, { size: 26 });
    handText(2220, 515, "• R—OH  —(red P / X<sub>2</sub>, X<sub>2</sub>=Br<sub>2</sub>,I<sub>2</sub>)→  R—X   (PX<sub>3</sub> made in situ)", 62.5, 3.5, { size: 27 });
    handHighlight(2220, 595, 860, 67.0, 0.9, "#bbf7d0");
    handText(2220, 570, "• R—OH + SOCl<sub>2</sub> → R—Cl + SO<sub>2</sub>↑ + HCl↑  (PREFERRED: pure R–Cl, gas byproducts escape!)", 67.8, 4.8, { size: 26, color: "#1d6f42", weight: 700 });

    handHighlight(2230, 965, 840, 84.5, 0.9, "#fecaca");
    handText(2650, 905, "TRAP: Why NOT Phenol → Aryl Halide using HX / SOCl<sub>2</sub>?", 85.2, 2.8, { size: 29, color: "#b8252a", align: "center", weight: 700 });
    handText(2650, 955, "C—O bond in phenol has partial double bond character → too strong to break!", 88.5, 3.8, { size: 27, align: "center" });

    // === SCENE 3: 6.4.2 From Hydrocarbons ===
    handText(4600, 210, "6.4.2 From Hydrocarbons", 104.2, 1.8, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(4180, 275, "(I) Alkanes (Cl<sub>2</sub>/UV): Free radical halogenation → hard-to-separate mixture!", 106.5, 3.8, { size: 26 });
    handText(4200, 325, "Ex 6.3: (CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>CH<sub>3</sub> + Cl<sub>2</sub>/hν → 4 monochloro isomers (4 unique H types)", 111.0, 4.2, { size: 25, color: "#5c6370" });

    handText(4180, 395, "(II) From Alkenes:", 116.5, 1.4, { size: 29, color: "#185a94", weight: 700 });
    handText(4200, 445, "(i) + HX (Markovnikov): CH<sub>3</sub>CH=CH<sub>2</sub> + HI → CH<sub>3</sub>CH(I)CH<sub>3</sub> (major) + CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>I", 118.5, 4.6, { size: 26 });
    handHighlight(4200, 540, 840, 124.5, 0.8, "#fde047");
    handText(4200, 515, "(ii) + Br<sub>2</sub> in CCl<sub>4</sub> → vic-dibromide (colourless!)", 125.2, 3.4, { size: 27, color: "#b8252a", weight: 700 });
    handText(4220, 565, "Lab test for C=C double bond: reddish-brown Br<sub>2</sub> colour disappears!", 129.5, 4.0, { size: 26, color: "#1d6f42" });

    // === SCENE 4: 6.4.3 Halogen Exchange ===
    handText(800, 1900, "6.4.3 Halogen Exchange (Named Reactions!)", 152.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handBox(350, 1970, 900, 130, 154.5, 1.2, { color: "#185a94", width: 2.5 });
    handText(375, 1985, "1. Finkelstein Reaction (Makes R—I):", 156.0, 2.0, { size: 29, color: "#185a94", weight: 700 });
    handText(375, 2035, "R—X + NaI  —(dry acetone)→  R—I + NaX↓   (X = Cl, Br)", 158.5, 3.5, { size: 27, weight: 700 });
    handText(375, 2075, "NaCl/NaBr precipitates → drives forward (Le Chatelier's Principle)", 162.5, 3.0, { size: 23, color: "#5c6370" });

    handBox(350, 2130, 900, 125, 167.0, 1.2, { color: "#1d6f42", width: 2.5 });
    handText(375, 2145, "2. Swarts Reaction (Makes R—F):", 168.5, 2.0, { size: 29, color: "#1d6f42", weight: 700 });
    handText(375, 2195, "H<sub>3</sub>C—Br + AgF  →  H<sub>3</sub>C—F + AgBr   (Also Hg<sub>2</sub>F<sub>2</sub>, CoF<sub>2</sub>, SbF<sub>3</sub>)", 171.0, 3.6, { size: 27, weight: 700 });

    handHighlight(360, 2305, 880, 176.5, 0.8, "#fecaca");
    handText(800, 2280, "MNEMONIC:  Fink-I-lstein → Iodide  |  Swarts → Fluorine (F)", 177.2, 3.6, { size: 28, color: "#b8252a", align: "center", weight: 700 });

    // === SCENE 5: 6.5 Preparation of Haloarenes ===
    handText(2650, 1900, "6.5 Preparation of Haloarenes", 192.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(2200, 1965, "(i) Electrophilic Substitution: Toluene + X<sub>2</sub> —(Fe, dark)→ o- & p-Halotoluene", 194.5, 4.2, { size: 26 });
    handText(2220, 2015, "• o/p separated easily (big m.p. gap)  |  I<sub>2</sub> reversible → needs HNO<sub>3</sub>/HIO<sub>4</sub>", 199.5, 4.2, { size: 24, color: "#5c6370" });
    handText(2220, 2055, "• Fluoroarenes NOT made this way (F<sub>2</sub> is too reactive!)", 204.2, 3.2, { size: 24, color: "#b8252a" });

    handText(2200, 2120, "(ii) Sandmeyer's Reaction (From Primary Aromatic Amine):", 209.0, 2.8, { size: 29, color: "#185a94", weight: 700 });
    handBenzene(2310, 2245, 44, 212.2, 1.6);
    handLine(2310, 2201, 2310, 2175, 213.8, 0.3); handText(2290, 2145, "NH<sub>2</sub>", 214.1, 0.4, { size: 24, weight: 700 });
    handArrow(2365, 2245, 2510, 2245, 215.0, 0.8);
    handText(2438, 2195, "NaNO<sub>2</sub>+HX", 215.4, 0.6, { size: 20, align: "center" });
    handText(2438, 2255, "273–278 K", 216.0, 0.6, { size: 20, align: "center" });

    handBenzene(2580, 2245, 44, 217.2, 1.5);
    handLine(2580, 2201, 2580, 2175, 218.7, 0.3); handText(2555, 2145, "N<sub>2</sub><sup>+</sup>X<sup>−</sup>", 219.0, 0.5, { size: 24, color: "#b8252a", weight: 700 });
    handArrow(2635, 2245, 2765, 2245, 220.2, 0.8);
    handText(2700, 2205, "Cu<sub>2</sub>X<sub>2</sub>", 220.6, 0.6, { size: 22, color: "#1d6f42", align: "center", weight: 700 });
    handBenzene(2830, 2245, 44, 221.5, 1.5);
    handLine(2830, 2201, 2830, 2175, 223.0, 0.3); handText(2820, 2145, "X", 223.3, 0.3, { size: 26, color: "#1d6f42", weight: 700 });
    handText(2895, 2228, "+ N<sub>2</sub>↑ (X=Cl,Br)", 223.8, 1.2, { size: 24 });

    handHighlight(2220, 2345, 840, 226.0, 0.8, "#fde047");
    handText(2650, 2320, "TRAP: To put Iodine on diazonium salt, NO Cu<sub>2</sub>X<sub>2</sub> needed—just shake with KI!", 226.6, 4.2, { size: 25, color: "#b8252a", align: "center", weight: 700 });

    // === SCENE 6: Ex 6.4 & Intext 6.2–6.5 ===
    handText(4600, 1900, "Example 6.4 & Intext 6.2–6.5 Quick Hits", 244.2, 2.0, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4180, 1965, "Ex 6.4(i) Styrene + HBr → 1-Bromo-1-phenylethane (Markovnikov!)", 246.8, 3.6, { size: 25 });
    handText(4180, 2015, "Ex 6.4(ii) But-1-ene + HCl → 2-Chlorobutane", 251.2, 3.0, { size: 25 });
    handHighlight(4180, 2090, 840, 255.0, 0.8, "#fecaca");
    handText(4180, 2065, "Ex 6.4(iii) Allylbenzene + HBr (Peroxide!) → 3-Bromo-1-phenylpropane (ANTI-Mark!)", 255.6, 4.4, { size: 25, color: "#b8252a", weight: 700 });

    handText(4180, 2135, "Intext 6.2: H<sub>2</sub>SO<sub>4</sub> not used with KI → oxidises HI to I<sub>2</sub>!", 261.0, 3.6, { size: 25, color: "#185a94", weight: 700 });
    handText(4180, 2185, "Intext 6.3 (C<sub>3</sub>H<sub>6</sub>Cl<sub>2</sub>): 4 isomers (1,3- ; 1,2- ; 1,1- ; 2,2-dichloropropane)", 265.5, 3.8, { size: 25 });
    handText(4180, 2235, "Intext 6.4 (C<sub>5</sub>H<sub>12</sub> monochlorides): 1 → neopentane | 3 → n-pentane | 4 → isopentane", 270.0, 4.4, { size: 25 });
    handText(4180, 2290, "Intext 6.5 Traps:", 275.5, 1.5, { size: 26, color: "#b8252a", weight: 700 });
    handText(4200, 2335, "• p-NO<sub>2</sub>-ethylbenzene + Br<sub>2</sub>/UV → Br goes on benzylic CH<sub>2</sub> (NOT ring!)", 277.5, 4.0, { size: 24 });
    handText(4200, 2380, "• p-HO-C<sub>6</sub>H<sub>4</sub>-CH<sub>2</sub>OH + HCl/heat → only CH<sub>2</sub>OH becomes CH<sub>2</sub>Cl (phenolic OH stays!)", 282.5, 4.5, { size: 24 });
  }
});