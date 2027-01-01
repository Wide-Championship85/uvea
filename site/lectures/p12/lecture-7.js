/*
NARRATION SCRIPT — Unit 7 — Lecture 7: Halogen Oxoacids and Interhalogens
Cue 1 (t = 0 to 42 s):
Chlorine, bromine and iodine form a series of oxoacids. Hypohalous acids have the formula H X O,
with the halogen in the plus one oxidation state. The halous acids H X O two have the halogen at
plus three. The halic acids H X O three have it at plus five, and the perhalic acids H X O four
have it at plus seven. Fluorine is the exception: it remains at minus one in hypofluorous acid.
Check the formula before assigning the oxidation state.

Cue 2 (t = 42 to 84 s):
For oxoacids of the same halogen, acid strength generally increases with the number of oxygen
atoms. For chlorine, hypochlorous acid is weaker than chlorous acid, which is weaker than
chloric acid, which is weaker than perchloric acid. Additional oxygen atoms help stabilise the
conjugate base through electron withdrawal and delocalisation. This comparison is reliable when
the central halogen stays the same. Do not use the simple oxygen-count rule to compare acids
with different central atoms without considering other factors.

Cue 3 (t = 84 to 126 s):
Interhalogen compounds contain two different halogens. Their common stoichiometries are X Y, X Y
three, X Y five and X Y seven. Examples include chlorine monofluoride, iodine monochloride,
chlorine trifluoride, bromine pentafluoride and iodine heptafluoride. In this notation, X is
generally the larger and less electronegative halogen, while Y is the smaller and more
electronegative one. The ratio of the atoms determines the shape, together with the lone pairs
on the central atom.

Cue 4 (t = 126 to 168 s):
The molecular shapes follow from V S E P R theory. Interhalogen X Y molecules are linear. X Y
three molecules have a T-shaped geometry. X Y five molecules are square pyramidal, and iodine
heptafluoride is pentagonal bipyramidal. Interhalogens are often more reactive than the
corresponding halogens because the bond between different halogen atoms is weaker than the bond
between two identical atoms. For a shape question, count bonding pairs and lone pairs around the
central halogen.

Cue 5 (t = 168 to 210 s):
Use these four checks to revise the halogen chapter. Oxidising power decreases from fluorine to
iodine, whereas hydrogen halide acid strength increases from hydrogen fluoride to hydrogen
iodide. Fluorine forms only hypofluorous acid and remains at minus one there. For chlorine,
bromine and iodine oxoacids, the common oxidation states step from plus one to plus three, plus
five and plus seven. Interhalogen shapes follow V S E P R. Keep the trends, exceptions, formulas
and shapes in separate groups.

CHECK 1: Camera cue times increase from zero.
CHECK 2: The last cue starts before the lecture ends.
CHECK 3: Scene content is placed inside its camera view.
CHECK 4: The build uses only player drawing functions.
CHECK 5: Lecture 7 title and manifest entry agree.
*/
registerLecture({
  title: "Unit 7 — Lecture 7: Halogen Oxoacids and Interhalogens",
  audioSrc: "",
  totalDuration: 260,
  camCues: [
    { t: 0, cx: 1000, cy: 500, w: 1500, h: 800, title: "Halogen Oxoacids", caption: "Cl, Br and I form oxoacids; oxidation states rise from +1 through +7." },
    { t: 42, cx: 2800, cy: 500, w: 1500, h: 800, title: "Oxoacid Strength", caption: "For the same halogen, more oxygen atoms generally correspond to a stronger oxoacid." },
    { t: 84, cx: 4600, cy: 500, w: 1500, h: 800, title: "Interhalogen Formulas", caption: "Interhalogens follow XY, XY₃, XY₅ and XY₇ formulas, with one larger central atom." },
    { t: 126, cx: 1000, cy: 1500, w: 1500, h: 800, title: "Interhalogen Shapes", caption: "VSEPR predicts linear, T-shaped, square-pyramidal and pentagonal-bipyramidal shapes." },
    { t: 168, cx: 2800, cy: 1500, w: 1500, h: 800, title: "Halogen Review", caption: "Review oxidising power, hydrogen halide acidity, oxoacid states and interhalogen shapes." },
  ],
  build({ handLine, handArrow, handBox, handHighlight, handText }) {
    // Scene 1: Halogen Oxoacids
    handHighlight(315, 196, 610, 0.4, 1.8);
    handText(315, 154, "Halogen Oxoacids", 0.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 265, "Hypohalous acids: HXO; X is +1.", 4.0, 3.6, { size: 27 });
    handText(325, 311, "Halous acids: HXO<sub>2</sub>; X is +3.", 8.8, 3.6, { size: 27 });
    handText(325, 357, "Halous acids: HXO<sub>3</sub>; X is +5.", 13.6, 3.6, { size: 27 });
    handText(325, 403, "Perhalic acids: HXO<sub>4</sub>; X is +7.", 18.4, 3.6, { size: 27 });
    handText(325, 449, "Fluorine remains at −1 in HOF.", 23.2, 3.6, { size: 27 });
    handBox(315, 600, 1370, 155, 29, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 620, "Fluorine remains at −1 in HOF.", 31, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1020, 830, 1500, 830, 36, 2.0, { color: "#b8252a", width: 3, head: 12 });

    // Scene 2: Oxoacid Strength
    handHighlight(2115, 196, 610, 42.4, 1.8);
    handText(2115, 154, "Oxoacid Strength", 42.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 265, "For chlorine: HClO < HClO<sub>2</sub>.", 46.0, 3.6, { size: 27 });
    handText(2125, 311, "HClO<sub>2</sub> < HClO<sub>3</sub> < HClO<sub>4</sub>.", 50.8, 3.6, { size: 27 });
    handText(2125, 357, "More oxygen stabilises the conjugate base.", 55.6, 3.6, { size: 27 });
    handText(2125, 403, "Keep the central halogen fixed when comparing.", 60.4, 3.6, { size: 27 });
    handText(2125, 449, "Do not apply this as a cross-group shortcut.", 65.2, 3.6, { size: 27 });
    handBox(2115, 600, 1370, 155, 71, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 620, "Do not apply this as a cross-group shortcut.", 73, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(2820, 830, 3300, 830, 78, 2.0, { color: "#b8252a", width: 3, head: 12 });

    // Scene 3: Interhalogen Formulas
    handHighlight(3915, 196, 610, 84.4, 1.8);
    handText(3915, 154, "Interhalogen Formulas", 84.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 265, "XY: ClF and ICl.", 88.0, 3.6, { size: 27 });
    handText(3925, 311, "XY<sub>3</sub>: ClF<sub>3</sub> and BrF<sub>3</sub>.", 92.8, 3.6, { size: 27 });
    handText(3925, 357, "XY<sub>5</sub>: ClF<sub>5</sub> and BrF<sub>5</sub>.", 97.6, 3.6, { size: 27 });
    handText(3925, 403, "XY<sub>7</sub>: IF<sub>7</sub>.", 102.4, 3.6, { size: 27 });
    handText(3925, 449, "X is usually the larger, less electronegative halogen.", 107.2, 3.6, { size: 27 });
    handBox(3915, 600, 1370, 155, 113, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 620, "X is usually the larger, less electronegative halogen.", 115, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(4970, 815, "→", 120, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 4: Interhalogen Shapes
    handHighlight(315, 1196, 610, 126.4, 1.8);
    handText(315, 1154, "Interhalogen Shapes", 126.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 1265, "XY is linear.", 130.0, 3.6, { size: 27 });
    handText(325, 1311, "XY<sub>3</sub> is T-shaped.", 134.8, 3.6, { size: 27 });
    handText(325, 1357, "XY<sub>5</sub> is square pyramidal.", 139.6, 3.6, { size: 27 });
    handText(325, 1403, "IF<sub>7</sub> is pentagonal bipyramidal.", 144.4, 3.6, { size: 27 });
    handText(325, 1449, "Interhalogens are often more reactive than X<sub>2</sub>.", 149.2, 3.6, { size: 27 });
    handBox(315, 1600, 1370, 155, 155, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 1620, "Interhalogens are often more reactive than X<sub>2</sub>.", 157, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(1300, 1810, 1440, 1810, 161, 2.0, { color: "#185a94", width: 3 });
    handText(1340, 1762, "E", 162, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 5: Halogen Review
    handHighlight(2115, 1196, 610, 168.4, 1.8);
    handText(2115, 1154, "Halogen Review", 168.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 1265, "Oxidising power falls F<sub>2</sub> → I<sub>2</sub>.", 172.0, 3.6, { size: 27 });
    handText(2125, 1311, "Hydrogen halide acidity rises HF → HI.", 176.8, 3.6, { size: 27 });
    handText(2125, 1357, "HOF is fluorine's oxoacid exception.", 181.6, 3.6, { size: 27 });
    handText(2125, 1403, "Oxoacid oxidation states: +1, +3, +5, +7.", 186.4, 3.6, { size: 27 });
    handText(2125, 1449, "Interhalogen geometry follows VSEPR.", 191.2, 3.6, { size: 27 });
    handBox(2115, 1600, 1370, 155, 197, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 1620, "Interhalogen geometry follows VSEPR.", 199, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 1815, "→", 204, 1.5, { size: 36, color: "#b8252a", weight: 700 });

  }
});
