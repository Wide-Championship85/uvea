/*
NARRATION SCRIPT — Unit 7 — Lecture 6: Halogens and Hydrogen Halides
Cue 1 (t = 0 to 42 s):
The halogens are Group Seventeen elements with the valence configuration n s two n p five. They
commonly occur as diatomic molecules, X two. Atomic size increases down the group. Oxidising
power decreases from fluorine to iodine because the heavier halogens accept electrons less
readily in aqueous comparisons. Bond dissociation enthalpy does not follow a simple monotonic
order. The fluorine to fluorine bond is unusually weak, so fluorine's small size does not make
its bond the strongest. Keep oxidising power and bond strength separate.

Cue 2 (t = 42 to 84 s):
Fluorine has several anomalous properties. It is the most electronegative element, but the
fluorine to fluorine bond is weaker than expected because the small atoms have strong lone pair
repulsions. In compounds, fluorine has oxidation state minus one. Unlike chlorine, bromine and
iodine, it forms only one common oxoacid, hypofluorous acid, with formula H O F. In that
molecule, the oxidation state of fluorine remains minus one. These are the important exceptions
to recall for fluorine.

Cue 3 (t = 84 to 126 s):
Hydrogen halides become more acidic down Group Seventeen. From hydrogen fluoride to hydrogen
iodide, the hydrogen to halogen bond becomes longer and its dissociation enthalpy decreases. The
weaker bond makes proton release easier, so acid strength increases from H F through H C l and H
B r to H I. Hydrogen fluoride is a weak acid in water despite fluorine's high electronegativity,
because the H to F bond is especially strong. Reducing character also increases down the series.

Cue 4 (t = 126 to 168 s):
Hydrogen chloride is a covalent gas that dissolves readily in water. In aqueous solution it
donates a proton to water, forming hydronium and chloride ions. Hydrogen chloride reacts with
ammonia to produce solid ammonium chloride, seen as white fumes when the gases meet. Chloride
ions form a white precipitate of silver chloride with silver nitrate solution. These
observations distinguish the gas, its acid behaviour in water and the common test for chloride
ions.

Cue 5 (t = 168 to 210 s):
Halogen displacement reactions follow the aqueous oxidising order. Fluorine can oxidise chloride
ions to chlorine. Chlorine can oxidise bromide ions to bromine, and bromine can oxidise iodide
ions to iodine. The reverse reactions do not occur spontaneously under the same conditions
because the lower halogen is the weaker oxidising agent. When you predict a displacement,
identify which halogen is more powerful, then show electron transfer from the halide ion to the
halogen molecule.

CHECK 1: Camera cue times increase from zero.
CHECK 2: The last cue starts before the lecture ends.
CHECK 3: Scene content is placed inside its camera view.
CHECK 4: The build uses only player drawing functions.
CHECK 5: Lecture 6 title and manifest entry agree.
*/
registerLecture({
  title: "Unit 7 — Lecture 6: Halogens and Hydrogen Halides",
  audioSrc: "",
  totalDuration: 260,
  camCues: [
    { t: 0, cx: 1000, cy: 500, w: 1500, h: 800, title: "Group 17: Trends", caption: "Halogens have ns²np⁵; oxidising power decreases from fluorine to iodine." },
    { t: 42, cx: 2800, cy: 500, w: 1500, h: 800, title: "Fluorine Anomaly", caption: "Fluorine is highly electronegative, has a weak F–F bond and remains at oxidation state −1." },
    { t: 84, cx: 4600, cy: 500, w: 1500, h: 800, title: "Hydrogen Halides", caption: "Hydrogen halide acid strength increases down the group as the H–X bond weakens." },
    { t: 126, cx: 1000, cy: 1500, w: 1500, h: 800, title: "Hydrogen Chloride", caption: "Hydrogen chloride is a covalent gas that gives an acidic solution in water." },
    { t: 168, cx: 2800, cy: 1500, w: 1500, h: 800, title: "Halogen Displacement", caption: "A more powerful halogen oxidises the halide ion of a less powerful halogen." },
  ],
  build({ handLine, handArrow, handBox, handHighlight, handText }) {
    // Scene 1: Group 17: Trends
    handHighlight(315, 196, 610, 0.4, 1.8);
    handText(315, 154, "Group 17: Trends", 0.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 265, "F, Cl, Br, I and At have ns<sup>2</sup>np<sup>5</sup>.", 4.0, 3.6, { size: 27 });
    handText(325, 311, "Molecules occur as X<sub>2</sub>.", 8.8, 3.6, { size: 27 });
    handText(325, 357, "Atomic size increases down the group.", 13.6, 3.6, { size: 27 });
    handText(325, 403, "Oxidising power: F<sub>2</sub> > Cl<sub>2</sub> > Br<sub>2</sub> > I<sub>2</sub>.", 18.4, 3.6, { size: 27 });
    handText(325, 449, "The X–X bond strength is not a smooth trend.", 23.2, 3.6, { size: 27 });
    handBox(315, 600, 1370, 155, 29, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 620, "The X–X bond strength is not a smooth trend.", 31, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1020, 830, 1500, 830, 36, 2.0, { color: "#b8252a", width: 3, head: 12 });

    // Scene 2: Fluorine Anomaly
    handHighlight(2115, 196, 610, 42.4, 1.8);
    handText(2115, 154, "Fluorine Anomaly", 42.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 265, "F has the highest electronegativity.", 46.0, 3.6, { size: 27 });
    handText(2125, 311, "The F–F bond is weaker than expected.", 50.8, 3.6, { size: 27 });
    handText(2125, 357, "Fluorine shows oxidation state −1 in compounds.", 55.6, 3.6, { size: 27 });
    handText(2125, 403, "HOF is its only common oxoacid.", 60.4, 3.6, { size: 27 });
    handText(2125, 449, "In HOF, oxygen is 0 and fluorine is −1.", 65.2, 3.6, { size: 27 });
    handBox(2115, 600, 1370, 155, 71, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 620, "In HOF, oxygen is 0 and fluorine is −1.", 73, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(3100, 810, 3240, 810, 77, 2.0, { color: "#185a94", width: 3 });
    handText(3140, 762, "E", 78, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 3: Hydrogen Halides
    handHighlight(3915, 196, 610, 84.4, 1.8);
    handText(3915, 154, "Hydrogen Halides", 84.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 265, "H–X bond length increases from HF to HI.", 88.0, 3.6, { size: 27 });
    handText(3925, 311, "Bond dissociation enthalpy decreases down the group.", 92.8, 3.6, { size: 27 });
    handText(3925, 357, "Acid strength: HF < HCl < HBr < HI.", 97.6, 3.6, { size: 27 });
    handText(3925, 403, "HF forms hydrogen bonds.", 102.4, 3.6, { size: 27 });
    handText(3925, 449, "Reducing character increases down the group.", 107.2, 3.6, { size: 27 });
    handBox(3915, 600, 1370, 155, 113, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 620, "Reducing character increases down the group.", 115, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(4620, 830, 5100, 830, 120, 2.0, { color: "#b8252a", width: 3, head: 12 });

    // Scene 4: Hydrogen Chloride
    handHighlight(315, 1196, 610, 126.4, 1.8);
    handText(315, 1154, "Hydrogen Chloride", 126.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 1265, "HCl dissolves readily in water.", 130.0, 3.6, { size: 27 });
    handText(325, 1311, "HCl + H<sub>2</sub>O → H<sub>3</sub>O<sup>+</sup> + Cl<sup>−</sup>.", 134.8, 3.6, { size: 27 });
    handText(325, 1357, "It reacts with ammonia to form NH<sub>4</sub>Cl.", 139.6, 3.6, { size: 27 });
    handText(325, 1403, "AgNO<sub>3</sub> gives a white AgCl precipitate.", 144.4, 3.6, { size: 27 });
    handText(325, 1449, "Chloride tests rely on AgCl formation.", 149.2, 3.6, { size: 27 });
    handBox(315, 1600, 1370, 155, 155, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 1620, "Chloride tests rely on AgCl formation.", 157, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(1370, 1815, "→", 162, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 5: Halogen Displacement
    handHighlight(2115, 1196, 610, 168.4, 1.8);
    handText(2115, 1154, "Halogen Displacement", 168.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 1265, "F<sub>2</sub> oxidises Cl<sup>−</sup> to Cl<sub>2</sub>.", 172.0, 3.6, { size: 27 });
    handText(2125, 1311, "Cl<sub>2</sub> oxidises Br<sup>−</sup> to Br<sub>2</sub>.", 176.8, 3.6, { size: 27 });
    handText(2125, 1357, "Br<sub>2</sub> oxidises I<sup>−</sup> to I<sub>2</sub>.", 181.6, 3.6, { size: 27 });
    handText(2125, 1403, "A less powerful halogen cannot reverse the reaction.", 186.4, 3.6, { size: 27 });
    handText(2125, 1449, "Use the aqueous oxidising order.", 191.2, 3.6, { size: 27 });
    handBox(2115, 1600, 1370, 155, 197, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 1620, "Use the aqueous oxidising order.", 199, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 1815, "→", 204, 1.5, { size: 36, color: "#b8252a", weight: 700 });

  }
});
