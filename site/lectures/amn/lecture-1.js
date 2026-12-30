registerLecture({
  title: "Unit 9 — Lecture 1: Structure, Classification & Nomenclature of Amines",
  audioSrc: "",
  totalDuration: 208,
  camCues: [
    { t: 0, cx: 800, cy: 400, w: 1100, h: 620, caption: "Amines are derivatives of ammonia: replace H by alkyl or aryl groups. They occur in proteins, vitamins, alkaloids and hormones, and are used in medicines and dyes." },
    { t: 51, cx: 2900, cy: 390, w: 1300, h: 650, caption: "Classify by number of H replaced: 1 H → primary (1°), 2 H → secondary (2°), 3 H → tertiary (3°). Simple = same groups, mixed = different groups." },
    { t: 95, cx: 4680, cy: 410, w: 1250, h: 700, caption: "Common: alkyl + amine, one word. IUPAC: alkanamine (drop the e of alkane, add amine). Substituents on N get the locant N." },
    { t: 145, cx: 900, cy: 1040, w: 1100, h: 620, caption: "Aniline = C6H5NH2 (benzenamine). Diamines: ethane-1,2-diamine keeps the e. N,N-dimethylaniline is a tertiary arylamine." },
    { t: 175, cx: 2850, cy: 1080, w: 1300, h: 650, caption: "Classify: 1-naphthylamine (1°), N,N-dimethyl-1-naphthylamine (3°), (C2H5)2CHNH2 (1°), (C2H5)2NH (2°). C4H11N has 8 isomers: 4 primary, 3 secondary, 1 tertiary." }
  ],
  build({ handLine, handDoubleLine, handArrow, handBenzene, handCircle, handHighlight, handBox, handText }) {
    // === SCENE 1: Amines: where, and what they look like ===
    handHighlight(460, 175, 640, 0.3, 0.8, "#fde047");
    handText(800, 145, "9. Amines", 3.3, 0.7, { size: 46, title: true, align: "center" });
    handText(800, 215, "NH<sub>3</sub>  →  replace H by R / Ar", 6.2, 1.8, { size: 30, color: "#185a94", align: "center", weight: 700 });
    handText(380, 290, "Found in: proteins, vitamins, alkaloids, hormones", 13.0, 3.3, { size: 27 });
    handText(380, 340, "Used in: medicines, dyes, nylon-6,6", 16.9, 2.3, { size: 27 });
    handText(380, 420, "Structure of amine:  N is <b>sp<sup>3</sup></b>", 24.0, 1.9, { size: 28, color: "#1d6f42", weight: 700 });
    handText(380, 470, "3 sp<sup>3</sup> orbitals → 3 bonds;  4th holds the <b>lone pair</b>", 27.7, 3.3, { size: 27 });
    handText(380, 540, "Pyramidal shape;  C–N–C angle in (CH<sub>3</sub>)<sub>3</sub>N = <b>108°</b>", 34.6, 3.1, { size: 27 });
    handCircle(897, 556, 44, 26, 38.2, 0.8, { color: "#b8252a", width: 3 });
    handText(380, 590, "lone pair repels more  →  angle &lt; 109.5°", 41.9, 2.9, { size: 26, color: "#b8252a" });
    // === SCENE 2: Classification: primary, secondary, tertiary ===
    handHighlight(2200, 175, 900, 51.2, 0.8, "#fde047");
    handText(2650, 145, "9.2 Classification", 53.1, 1.2, { size: 44, title: true, align: "center" });
    handText(2200, 275, "1° : R–NH<sub>2</sub>", 56.6, 0.7, { size: 30, color: "#185a94", weight: 700 });
    handText(2200, 325, "e.g. CH<sub>3</sub>NH<sub>2</sub>", 59.8, 0.7, { size: 27 });
    handText(2200, 400, "2° : R<sub>2</sub>NH", 65.8, 0.7, { size: 30, color: "#185a94", weight: 700 });
    handText(2200, 450, "e.g. (CH<sub>3</sub>)<sub>2</sub>NH", 68.7, 0.9, { size: 27 });
    handText(2200, 525, "3° : R<sub>3</sub>N", 74.2, 0.7, { size: 30, color: "#185a94", weight: 700 });
    handText(2200, 575, "e.g. (CH<sub>3</sub>)<sub>3</sub>N", 77.1, 0.8, { size: 27 });
    handText(2900, 400, "Same groups → <b>simple</b>", 82.6, 1.3, { size: 26, color: "#1d6f42" });
    handText(2900, 450, "(C<sub>2</sub>H<sub>5</sub>)<sub>2</sub>NH", 84.6, 0.7, { size: 26 });
    handText(2900, 525, "Different groups → <b>mixed</b>", 86.6, 1.6, { size: 26, color: "#1d6f42" });
    handText(2900, 575, "C<sub>2</sub>H<sub>5</sub>NHCH<sub>3</sub>", 88.6, 0.7, { size: 26 });
    // === SCENE 3: Nomenclature ===
    handHighlight(4150, 175, 900, 94.9, 0.8, "#fde047");
    handText(4600, 145, "9.3 Nomenclature", 98.0, 1.1, { size: 44, title: true, align: "center" });
    handText(4120, 280, "Common: alkyl + <b>amine</b> (one word)", 101.2, 2.1, { size: 28, color: "#185a94", weight: 700 });
    handText(4120, 350, "IUPAC: alkane – e + <b>amine</b>", 108.5, 1.7, { size: 28, color: "#185a94", weight: 700 });
    handText(4120, 400, "CH<sub>3</sub>CH<sub>2</sub>NH<sub>2</sub> → ethanamine", 111.1, 1.5, { size: 27 });
    handText(4120, 450, "CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>NH<sub>2</sub> → propan-1-amine", 113.8, 1.9, { size: 27 });
    handText(4120, 520, "(CH<sub>3</sub>)<sub>2</sub>CHNH<sub>2</sub> → propan-2-amine (isopropylamine)", 119.9, 3.0, { size: 27 });
    handText(4120, 600, "Largest R = parent; other groups get locant <b>N</b>", 128.3, 3.0, { size: 27, color: "#b8252a", weight: 700 });
    handText(4120, 650, "N-methylethanamine;  N,N-dimethylmethanamine", 133.9, 2.9, { size: 27 });
    // === SCENE 4: Arylamines, diamines and the naming trap ===
    handHighlight(350, 905, 900, 145.4, 0.8, "#fde047");
    handText(800, 875, "Arylamines & diamines", 146.4, 1.4, { size: 44, title: true, align: "center" });
    handBenzene(520, 1040, 50, 147.4, 1.8);
    handLine(558, 1018, 610, 995, 148.5, 0.5, { color: "#1d6f42", width: 3 });
    handText(620, 965, "NH<sub>2</sub>", 149.5, 0.7, { size: 26, color: "#1d6f42", weight: 700 });
    handText(520, 1120, "Aniline = benzenamine", 150.5, 1.4, { size: 26, align: "center" });
    handText(800, 1000, "o-toluidine = 2-methylaniline", 154.2, 1.9, { size: 26 });
    handText(800, 1050, "C<sub>6</sub>H<sub>5</sub>N(CH<sub>3</sub>)<sub>2</sub> = N,N-dimethylaniline", 158.5, 2.2, { size: 26 });
    handText(800, 1130, "Diamines keep the <b>e</b>:  ethane-1,2-diamine", 166.5, 2.7, { size: 27, color: "#b8252a", weight: 700 });
    handText(800, 1180, "hexane-1,6-diamine (hexamethylenediamine)", 169.4, 2.7, { size: 26 });
    // === SCENE 5: Intext questions and isomers of C4H11N ===
    handHighlight(2200, 905, 900, 175.7, 0.8, "#fde047");
    handText(2650, 875, "Intext 9.1 and 9.2", 176.8, 1.2, { size: 44, title: true, align: "center" });
    handText(2180, 990, "1-naphthylamine → <b>1°</b>", 177.8, 1.3, { size: 27 });
    handText(2180, 1040, "N,N-dimethyl-1-naphthylamine → <b>3°</b>", 178.8, 2.2, { size: 27 });
    handText(2180, 1110, "(C<sub>2</sub>H<sub>5</sub>)<sub>2</sub>CHNH<sub>2</sub> → <b>1°</b> (N has one C)", 181.5, 2.1, { size: 27, color: "#b8252a" });
    handText(2180, 1160, "(C<sub>2</sub>H<sub>5</sub>)<sub>2</sub>NH → <b>2°</b>", 185.7, 0.9, { size: 27 });
    handText(2180, 1260, "C<sub>4</sub>H<sub>11</sub>N → <b>8 isomers</b>:  4 primary, 3 secondary, 1 tertiary", 193.4, 3.7, { size: 27, color: "#1d6f42", weight: 700 });
    handBox(2170, 1252, 1050, 66, 197.1, 1.2, { color: "#1d6f42", width: 3 });
  }
});
