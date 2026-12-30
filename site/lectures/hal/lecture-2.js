registerLecture({
  title: "Unit 6 — Lecture 2: Nomenclature (Common, IUPAC, gem/vic & Isomers)",
  audioSrc: "", // e.g. "audio/lecture-2.mp3"
  totalDuration: 270,
  camCues: [
    { t: 0,   cx: 800,  cy: 340,  w: 920,  h: 440, caption: "6.2 Nomenclature: Common names use [alkyl + halide]; IUPAC uses [halo + hydrocarbon]. Let's compare monohaloalkanes." },
    { t: 24,  cx: 800,  cy: 710,  w: 960,  h: 390, caption: "Benzene derivatives: Monohalo is identical in both systems. Dihalo uses o-, m-, p- (common) vs 1,2; 1,3; 1,4 (IUPAC)." },
    { t: 46,  cx: 2650, cy: 480,  w: 960,  h: 500, caption: "Dihaloalkanes: gem-dihalides (alkylidene, SAME C) vs vic-dihalides (alkylene, ADJACENT C). Mnemonic: GEM = Gemini twins!" },
    { t: 74,  cx: 4600, cy: 480,  w: 980,  h: 540, caption: "Table 6.1 (Part 1): sec-Butyl, neo-Pentyl, tert-Butyl, Vinyl, and Allyl bromide (Trap: Allyl bromide = 3-bromopropene, double bond gets 1!)." },
    { t: 106, cx: 4600, cy: 1020, w: 980,  h: 520, caption: "Table 6.1 (Part 2): o-Chlorotoluene, Benzyl chloride (Chlorophenylmethane!), CH₂Cl₂, CHCl₃, CHBr₃, CCl₄, and n-Propyl fluoride." },
    { t: 138, cx: 800,  cy: 2150, w: 980,  h: 540, caption: "Example 6.1: All 8 structural isomers of C₅H₁₁Br using the skeleton method (5-C chain → 4-C branched → 3-C branched)." },
    { t: 184, cx: 2650, cy: 2150, w: 980,  h: 540, caption: "Example 6.2: Naming 6 bromoalkenes. Golden rule: double bond gets lowest locant; tie-breaker gives lowest number to substituents." },
    { t: 226, cx: 4600, cy: 2150, w: 980,  h: 540, caption: "Intext 6.1: Drawing structures from IUPAC names + Trap: sec-butyl vs tert-butyl vs isobutyl." }
  ],
  build({ handLine, handDoubleLine, handBenzene, handCyclohexane, handHighlight, handBox, handText }) {
    // === SCENE 1: Monohalo & Benzene Naming ===
    handHighlight(460, 175, 680, 0.3, 0.8, "#fde047");
    handText(800, 145, "6.2 Nomenclature of Halo Compounds", 0.2, 1.8, { size: 46, title: true, align: "center" });
    handText(800, 215, "Common: Alkyl + Halide   |   IUPAC: Halo + Hydrocarbon", 2.2, 2.5, { size: 28, color: "#185a94", align: "center", weight: 700 });

    handText(380, 275, "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Br", 5.2, 1.0, { size: 28, weight: 700 });
    handText(680, 275, "n-Propyl bromide  →  1-Bromopropane", 6.4, 2.0, { size: 27 });

    handText(380, 330, "CH<sub>3</sub>—CH(Cl)—CH<sub>3</sub>", 9.0, 1.1, { size: 28, weight: 700 });
    handText(680, 330, "Isopropyl chloride  →  2-Chloropropane", 10.2, 2.0, { size: 27 });

    handText(380, 385, "(CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>Cl", 12.8, 1.1, { size: 28, weight: 700 });
    handText(680, 385, "Isobutyl chloride  →  1-Chloro-2-methylpropane", 14.0, 2.2, { size: 27 });

    handText(380, 440, "H<sub>3</sub>C—C(CH<sub>3</sub>)<sub>2</sub>—CH<sub>2</sub>Cl", 16.8, 1.2, { size: 28, weight: 700 });
    handText(720, 440, "IUPAC: 1-Chloro-2,2-dimethylpropane", 18.2, 2.2, { size: 27, color: "#1d6f42" });

    // Benzene Derivatives
    handText(800, 540, "Benzene Halides: Common (o-, m-, p-) vs IUPAC (1,2; 1,3; 1,4)", 24.2, 2.4, { size: 29, color: "#185a94", align: "center", weight: 700 });
    handBenzene(470, 675, 44, 27.0, 1.8);
    handLine(508, 653, 545, 635, 28.8, 0.4, { color: "#1d6f42", width: 3 });
    handText(550, 616, "Br", 29.2, 0.3, { size: 24, color: "#1d6f42", weight: 700 });
    handText(470, 745, "Bromobenzene (Both!)", 29.7, 1.2, { size: 24, align: "center" });

    handBenzene(790, 675, 44, 32.0, 1.8);
    handLine(790, 631, 790, 600, 33.8, 0.3, { color: "#1d6f42", width: 3 });
    handText(780, 574, "Br", 34.1, 0.3, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(828, 697, 862, 715, 34.4, 0.3, { color: "#1d6f42", width: 3 });
    handText(866, 704, "Br", 34.7, 0.3, { size: 24, color: "#1d6f42", weight: 700 });
    handText(790, 745, "m-Dibromobenzene", 35.2, 1.0, { size: 23, color: "#5c6370", align: "center" });
    handText(790, 778, "1,3-Dibromobenzene", 36.2, 1.2, { size: 24, align: "center", weight: 700 });

    handBenzene(1100, 675, 44, 38.5, 1.8);
    handLine(1100, 631, 1100, 600, 40.3, 0.3, { color: "#1d6f42", width: 3 });
    handText(1090, 574, "Br", 40.6, 0.2, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(1138, 697, 1170, 715, 40.8, 0.2, { color: "#1d6f42", width: 3 });
    handText(1174, 704, "Br", 41.0, 0.2, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(1062, 697, 1030, 715, 41.2, 0.2, { color: "#1d6f42", width: 3 });
    handText(1002, 704, "Br", 41.4, 0.2, { size: 24, color: "#1d6f42", weight: 700 });
    handText(1100, 745, "sym-Tribromobenzene", 41.8, 1.0, { size: 23, color: "#5c6370", align: "center" });
    handText(1100, 778, "1,3,5-Tribromobenzene", 42.8, 1.2, { size: 24, align: "center", weight: 700 });

    // === SCENE 2: gem vs vic Dihalides ===
    handText(2650, 255, "Geminal (gem) vs Vicinal (vic) Dihalides", 46.2, 2.0, { size: 42, title: true, color: "#185a94", align: "center" });
    handBox(2220, 325, 400, 220, 48.5, 1.2, { color: "#185a94", width: 2.5 });
    handText(2420, 340, "H<sub>3</sub>C—CHCl<sub>2</sub>", 50.0, 1.2, { size: 32, align: "center", weight: 700 });
    handText(2420, 395, "Both halogens on SAME C", 51.4, 1.8, { size: 24, color: "#b8252a", align: "center" });
    handText(2420, 440, "Ethylidene chloride (gem)", 53.4, 1.6, { size: 25, align: "center" });
    handText(2420, 482, "IUPAC: 1,1-Dichloroethane", 55.2, 1.5, { size: 25, color: "#1d6f42", align: "center", weight: 700 });

    handBox(2680, 325, 400, 220, 57.5, 1.2, { color: "#1d6f42", width: 2.5 });
    handText(2880, 340, "ClCH<sub>2</sub>—CH<sub>2</sub>Cl", 59.0, 1.2, { size: 32, align: "center", weight: 700 });
    handText(2880, 395, "Halogens on ADJACENT C's", 60.4, 1.8, { size: 24, color: "#b8252a", align: "center" });
    handText(2880, 440, "Ethylene dichloride (vic)", 62.4, 1.6, { size: 25, align: "center" });
    handText(2880, 482, "IUPAC: 1,2-Dichloroethane", 64.2, 1.5, { size: 25, color: "#1d6f42", align: "center", weight: 700 });

    handHighlight(2240, 615, 820, 66.5, 0.9, "#fecaca");
    handText(2650, 588, "MNEMONIC: GEM = Gemini Twins (same C)  |  VIC = Vicinity/Neighbours (adjacent C)", 67.4, 3.8, { size: 26, color: "#b8252a", align: "center", weight: 700 });
    handText(2650, 635, "Watch endings: -ylidene = gem (1,1)   vs   -ylene = vic (1,2)!", 71.4, 2.2, { size: 25, color: "#1e2430", align: "center" });

    // === SCENE 3: Table 6.1 (Part 1 & 2) ===
    handText(4600, 230, "Table 6.1: High-Yield Common vs IUPAC Names", 74.2, 2.0, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4200, 295, "1. CH<sub>3</sub>CH<sub>2</sub>CH(Cl)CH<sub>3</sub> :  sec-Butyl chloride  →  2-Chlorobutane", 76.5, 3.2, { size: 26 });
    handText(4200, 350, "2. (CH<sub>3</sub>)<sub>3</sub>CCH<sub>2</sub>Br :  neo-Pentyl bromide  →  1-Bromo-2,2-dimethylpropane", 80.5, 3.5, { size: 26 });
    handText(4200, 405, "3. (CH<sub>3</sub>)<sub>3</sub>CBr :  tert-Butyl bromide  →  2-Bromo-2-methylpropane", 84.8, 3.2, { size: 26 });
    handText(4200, 460, "4. CH<sub>2</sub>=CHCl :  Vinyl chloride  →  Chloroethene", 89.0, 2.8, { size: 26 });
    handHighlight(4200, 540, 790, 92.8, 0.8, "#fecaca");
    handText(4200, 515, "5. CH<sub>2</sub>=CHCH<sub>2</sub>Br :  Allyl bromide  →  3-Bromopropene  (TRAP: C=C is C-1!)", 93.5, 4.2, { size: 26, color: "#b8252a", weight: 700 });

    handText(4200, 775, "6. o-Chlorotoluene  →  1-Chloro-2-methylbenzene (or 2-Chlorotoluene)", 106.5, 3.6, { size: 26 });
    handHighlight(4200, 860, 760, 111.0, 0.8, "#fde047");
    handText(4200, 835, "7. Benzyl chloride (C<sub>6</sub>H<sub>5</sub>CH<sub>2</sub>Cl)  →  Chlorophenylmethane  (EXAM FAV!)", 111.6, 3.8, { size: 26, color: "#b8252a", weight: 700 });
    handText(4200, 895, "8. CH<sub>2</sub>Cl<sub>2</sub> : Methylene chloride → Dichloromethane", 116.2, 2.8, { size: 26 });
    handText(4200, 950, "9. CHCl<sub>3</sub> : Chloroform → Trichloromethane   |   10. CHBr<sub>3</sub> : Bromoform", 120.0, 3.4, { size: 26 });
    handText(4200, 1005, "11. CCl<sub>4</sub> : Carbon tetrachloride  →  Tetrachloromethane", 124.5, 2.8, { size: 26 });
    handText(4200, 1060, "12. CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>F : n-Propyl fluoride  →  1-Fluoropropane", 128.5, 2.8, { size: 26 });

    // === SCENE 4: Example 6.1 (8 Isomers of C5H11Br) ===
    handText(800, 1900, "Example 6.1: All 8 Isomers of C<sub>5</sub>H<sub>11</sub>Br", 138.2, 2.2, { size: 42, title: true, color: "#185a94", align: "center" });
    handText(350, 1970, "5-Carbon Chain:", 141.0, 1.0, { size: 26, color: "#1d6f42", weight: 700 });
    handText(370, 2010, "1) CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>Br → 1-Bromopentane (1°)", 142.2, 3.2, { size: 24 });
    handText(370, 2050, "2) CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH(Br)CH<sub>3</sub> → 2-Bromopentane (2°)", 146.0, 3.2, { size: 24 });
    handText(370, 2090, "3) CH<sub>3</sub>CH<sub>2</sub>CH(Br)CH<sub>2</sub>CH<sub>3</sub> → 3-Bromopentane (2°)", 149.8, 3.2, { size: 24 });

    handText(350, 2145, "4-Carbon Chain + 1 Methyl:", 154.0, 1.2, { size: 26, color: "#1d6f42", weight: 700 });
    handText(370, 2185, "4) (CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>CH<sub>2</sub>Br → 1-Bromo-3-methylbutane (1°)", 155.5, 3.2, { size: 24 });
    handText(370, 2225, "5) (CH<sub>3</sub>)<sub>2</sub>CHCH(Br)CH<sub>3</sub> → 2-Bromo-3-methylbutane (2°)", 159.5, 3.2, { size: 24 });
    handText(370, 2265, "6) (CH<sub>3</sub>)<sub>2</sub>C(Br)CH<sub>2</sub>CH<sub>3</sub> → 2-Bromo-2-methylbutane (3° ONLY!)", 163.5, 3.5, { size: 24, color: "#b8252a", weight: 700 });
    handText(370, 2305, "7) CH<sub>3</sub>CH<sub>2</sub>CH(CH<sub>3</sub>)CH<sub>2</sub>Br → 1-Bromo-2-methylbutane (1°)", 167.8, 3.2, { size: 24 });

    handText(350, 2355, "3-Carbon Chain + 2 Methyls:", 172.0, 1.2, { size: 26, color: "#1d6f42", weight: 700 });
    handText(370, 2395, "8) (CH<sub>3</sub>)<sub>3</sub>CCH<sub>2</sub>Br → 1-Bromo-2,2-dimethylpropane (1°)", 173.5, 3.4, { size: 24 });

    // === SCENE 5: Example 6.2 (6 Alkene Bromides) ===
    handText(2650, 1900, "Example 6.2: Alkene Bromides (C=C Beats Br!)", 184.2, 2.2, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(2220, 1975, "(i)  CH<sub>3</sub>—CH=CH—CH(Br)CH<sub>3</sub>  →  4-Bromopent-2-ene", 187.0, 4.2, { size: 27 });
    handText(2220, 2035, "(ii) CH<sub>2</sub>=C(CH<sub>3</sub>)—CH(Br)CH<sub>3</sub>  →  3-Bromo-2-methylbut-1-ene", 192.2, 4.4, { size: 27 });
    handText(2220, 2095, "(iii) CH<sub>3</sub>—CH=C(CH<sub>3</sub>)—CH(Br)CH<sub>3</sub> → 4-Bromo-3-methylpent-2-ene", 197.6, 4.6, { size: 26 });
    handHighlight(2220, 2180, 840, 203.2, 0.8, "#fde047");
    handText(2220, 2155, "(iv) BrCH<sub>2</sub>—C(CH<sub>3</sub>)=CH—CH<sub>3</sub>  →  1-Bromo-2-methylbut-2-ene (Tie-break: 1,2 < 3,4)", 204.0, 4.8, { size: 26, color: "#b8252a", weight: 700 });
    handText(2220, 2220, "(v)  BrCH<sub>2</sub>—CH=CH—CH<sub>3</sub>  →  1-Bromobut-2-ene", 210.0, 4.0, { size: 27 });
    handText(2220, 2280, "(vi) CH<sub>2</sub>=C(CH<sub>3</sub>)—CH<sub>2</sub>Br  →  3-Bromo-2-methylpropene", 215.0, 4.0, { size: 27 });

    // === SCENE 6: Intext 6.1 ===
    handText(4600, 1900, "Intext 6.1: Names → Structures", 226.2, 1.8, { size: 40, title: true, color: "#185a94", align: "center" });
    handText(4180, 1970, "(i)  2-Chloro-3-methylpentane:  CH<sub>3</sub>CH(Cl)CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>3</sub>", 228.5, 4.0, { size: 26 });
    handText(4180, 2035, "(ii) 1-Chloro-4-ethylcyclohexane:", 233.5, 2.2, { size: 26 });
    handCyclohexane(4760, 2055, 34, 236.0, 1.4);
    handLine(4760, 2021, 4760, 1995, 237.4, 0.3); handText(4752, 1968, "Cl", 237.7, 0.3, { size: 22, color: "#1d6f42", weight: 700 });
    handLine(4760, 2089, 4760, 2115, 238.0, 0.3); handText(4740, 2112, "C<sub>2</sub>H<sub>5</sub>", 238.3, 0.4, { size: 22 });

    handText(4180, 2145, "(iii) 4-tert-Butyl-3-iodoheptane:  CH<sub>3</sub>CH<sub>2</sub>CH(I)CH(C(CH<sub>3</sub>)<sub>3</sub>)C<sub>3</sub>H<sub>7</sub>", 240.0, 4.5, { size: 25 });
    handText(4180, 2205, "(iv) 1,4-Dibromobut-2-ene:  BrCH<sub>2</sub>—CH=CH—CH<sub>2</sub>Br", 245.5, 4.0, { size: 26 });
    handText(4180, 2265, "(v) 1-Bromo-4-sec-butyl-2-methylbenzene (Ring: 1-Br, 2-CH<sub>3</sub>, 4-CH(CH<sub>3</sub>)C<sub>2</sub>H<sub>5</sub>)", 250.5, 4.5, { size: 25 });

    handHighlight(4180, 2350, 840, 256.2, 0.8, "#fecaca");
    handText(4190, 2325, "TRAP: sec-butyl [-CH(CH<sub>3</sub>)C<sub>2</sub>H<sub>5</sub>]  vs  tert-butyl [-C(CH<sub>3</sub>)<sub>3</sub>]  vs  isobutyl [-CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>]", 257.0, 4.8, { size: 24, color: "#b8252a", weight: 700 });
  }
});