/*
NARRATION SCRIPT — Unit 7 — Lecture 8: Noble Gases and Xenon
Cue 1 (t = 0 to 42 s):
The noble gases are helium, neon, argon, krypton, xenon and radon. Helium has a filled one s two
shell. The others have filled n s two n p six valence shells. Noble gases are monatomic and
colourless. Their ionisation enthalpies decrease down the group as atomic size increases. Their
boiling points rise down the group because dispersion forces become stronger, but all have low
boiling points compared with many other substances. The filled valence shell explains their
generally low chemical reactivity.

Cue 2 (t = 42 to 84 s):
For many years noble gases were considered chemically inert. Neil Bartlett compared the first
ionisation enthalpies of xenon and molecular oxygen and recognised that they were similar. That
observation suggested xenon might form compounds. Xenon does react with fluorine under
controlled conditions, producing xenon difluoride, tetrafluoride and hexafluoride. The lesson is
that noble gases are generally unreactive, not absolutely incapable of forming compounds. Xenon
chemistry provides the best-known examples in this group.

Cue 3 (t = 84 to 126 s):
V S E P R theory explains the shapes of xenon fluorides. Xenon difluoride has two bonding pairs
and three lone pairs. Its molecular shape is linear. Xenon tetrafluoride has four bonding pairs
and two opposite lone pairs, giving a square planar molecule. Xenon hexafluoride has six bonding
pairs and one lone pair, so its shape is distorted octahedral. When answering, distinguish the
electron-pair arrangement from the shape formed by the atoms. The lone pairs are not counted as
visible atoms in the molecular shape.

Cue 4 (t = 126 to 168 s):
Hydrolysis of xenon hexafluoride can be partial or complete. One stage forms xenon
oxytetrafluoride and hydrogen fluoride. Further hydrolysis gives xenon dioxydifluoride. Complete
hydrolysis has the balanced equation xenon hexafluoride plus three water molecules produces
xenon trioxide plus six hydrogen fluoride molecules. Xenon is in the plus six oxidation state in
xenon hexafluoride, the oxyfluorides and xenon trioxide. Since its oxidation state does not
change in hydrolysis, these reactions are not redox reactions.

Cue 5 (t = 168 to 210 s):
Xenon trioxide has a trigonal pyramidal shape because xenon has three bonding regions and one
lone pair. Xenon oxytetrafluoride has a square pyramidal shape, with a lone pair completing the
electron-pair arrangement. Xenon is in the plus six oxidation state in both compounds. Xenon
tetroxide is tetrahedral and contains xenon in the plus eight state. When comparing these oxygen
compounds, first write each formula clearly and then calculate the oxidation state using the
usual values for oxygen and fluorine.

Cue 6 (t = 210 to 260 s):
To close the p-Block series, recall that filled valence shells explain the low reactivity of
noble gases, while xenon forms several well-characterised compounds. Xenon difluoride is linear,
xenon tetrafluoride square planar, and xenon hexafluoride distorted octahedral. Xenon trioxide
is trigonal pyramidal. Helium is used for low-temperature cooling and balloons, neon in
discharge signs, and argon as an inert atmosphere in some processes. Use each property to
connect the compound's structure, reactivity or application.

CHECK 1: Camera cue times increase from zero.
CHECK 2: The last cue starts before the lecture ends.
CHECK 3: Scene content is placed inside its camera view.
CHECK 4: The build uses only player drawing functions.
CHECK 5: Lecture 8 title and manifest entry agree.
*/
registerLecture({
  title: "Unit 7 — Lecture 8: Noble Gases and Xenon",
  audioSrc: "",
  totalDuration: 260,
  camCues: [
    { t: 0, cx: 1000, cy: 500, w: 1500, h: 800, title: "Group 18: Trends", caption: "Noble gases have filled shells, high ionisation enthalpies and low boiling points." },
    { t: 42, cx: 2800, cy: 500, w: 1500, h: 800, title: "Xenon Forms Compounds", caption: "Bartlett's comparison of Xe and O₂ ionisation enthalpies inspired xenon chemistry." },
    { t: 84, cx: 4600, cy: 500, w: 1500, h: 800, title: "Xenon Fluoride Shapes", caption: "Lone-pair counts explain the linear, square-planar and distorted-octahedral xenon fluorides." },
    { t: 126, cx: 1000, cy: 1500, w: 1500, h: 800, title: "Xenon Oxyfluorides", caption: "Partial XeF₆ hydrolysis forms oxyfluorides; complete hydrolysis gives XeO₃." },
    { t: 168, cx: 2800, cy: 1500, w: 1500, h: 800, title: "Xenon Oxygen Compounds", caption: "XeO₃ is trigonal pyramidal and XeOF₄ square pyramidal; both contain xenon in +6." },
    { t: 210, cx: 4600, cy: 1500, w: 1500, h: 800, title: "Noble Gas Review", caption: "Recall the closed-shell trend, Bartlett's observation, xenon shapes and noble-gas uses." },
  ],
  build({ handLine, handArrow, handBox, handHighlight, handText }) {
    // Scene 1: Group 18: Trends
    handHighlight(315, 196, 610, 0.4, 1.8);
    handText(315, 154, "Group 18: Trends", 0.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 265, "He: 1s<sup>2</sup>; others: ns<sup>2</sup>np<sup>6</sup>.", 4.0, 3.6, { size: 27 });
    handText(325, 311, "Atoms are monatomic and colourless.", 8.8, 3.6, { size: 27 });
    handText(325, 357, "Ionisation enthalpy decreases down the group.", 13.6, 3.6, { size: 27 });
    handText(325, 403, "Boiling points increase down the group.", 18.4, 3.6, { size: 27 });
    handText(325, 449, "Weak dispersion forces keep boiling points low.", 23.2, 3.6, { size: 27 });
    handBox(315, 600, 1370, 155, 29, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 620, "Weak dispersion forces keep boiling points low.", 31, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1020, 830, 1500, 830, 36, 2.0, { color: "#b8252a", width: 3, head: 12 });

    // Scene 2: Xenon Forms Compounds
    handHighlight(2115, 196, 610, 42.4, 1.8);
    handText(2115, 154, "Xenon Forms Compounds", 42.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 265, "Xe ionisation enthalpy is near that of O<sub>2</sub>.", 46.0, 3.6, { size: 27 });
    handText(2125, 311, "This suggested that Xe might form compounds.", 50.8, 3.6, { size: 27 });
    handText(2125, 357, "Xe reacts with fluorine under controlled conditions.", 55.6, 3.6, { size: 27 });
    handText(2125, 403, "Known fluorides include XeF<sub>2</sub>, XeF<sub>4</sub> and XeF<sub>6</sub>.", 60.4, 3.6, { size: 27 });
    handText(2125, 449, "Noble-gas reactivity is low, not impossible.", 65.2, 3.6, { size: 27 });
    handBox(2115, 600, 1370, 155, 71, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 620, "Noble-gas reactivity is low, not impossible.", 73, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 815, "→", 78, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 3: Xenon Fluoride Shapes
    handHighlight(3915, 196, 610, 84.4, 1.8);
    handText(3915, 154, "Xenon Fluoride Shapes", 84.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 265, "XeF<sub>2</sub>: AX<sub>2</sub>E<sub>3</sub>, linear.", 88.0, 3.6, { size: 27 });
    handText(3925, 311, "XeF<sub>4</sub>: AX<sub>4</sub>E<sub>2</sub>, square planar.", 92.8, 3.6, { size: 27 });
    handText(3925, 357, "XeF<sub>6</sub>: AX<sub>6</sub>E, distorted octahedral.", 97.6, 3.6, { size: 27 });
    handText(3925, 403, "Lone pairs occupy positions to reduce repulsion.", 102.4, 3.6, { size: 27 });
    handText(3925, 449, "Use VSEPR, then state the molecular shape.", 107.2, 3.6, { size: 27 });
    handBox(3915, 600, 1370, 155, 113, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 620, "Use VSEPR, then state the molecular shape.", 115, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(4900, 810, 5040, 810, 119, 2.0, { color: "#185a94", width: 3 });
    handText(4940, 762, "E", 120, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 4: Xenon Oxyfluorides
    handHighlight(315, 1196, 610, 126.4, 1.8);
    handText(315, 1154, "Xenon Oxyfluorides", 126.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 1265, "XeF<sub>6</sub> + H<sub>2</sub>O → XeOF<sub>4</sub> + 2HF.", 130.0, 3.6, { size: 27 });
    handText(325, 1311, "Further hydrolysis forms XeO<sub>2</sub>F<sub>2</sub>.", 134.8, 3.6, { size: 27 });
    handText(325, 1357, "Complete hydrolysis: XeF<sub>6</sub> + 3H<sub>2</sub>O.", 139.6, 3.6, { size: 27 });
    handText(325, 1403, "Products: XeO<sub>3</sub> + 6HF.", 144.4, 3.6, { size: 27 });
    handText(325, 1449, "Xenon remains at oxidation state +6.", 149.2, 3.6, { size: 27 });
    handBox(315, 1600, 1370, 155, 155, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 1620, "Xenon remains at oxidation state +6.", 157, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(1370, 1815, "→", 162, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 5: Xenon Oxygen Compounds
    handHighlight(2115, 1196, 610, 168.4, 1.8);
    handText(2115, 1154, "Xenon Oxygen Compounds", 168.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 1265, "XeO<sub>3</sub> is trigonal pyramidal.", 172.0, 3.6, { size: 27 });
    handText(2125, 1311, "XeOF<sub>4</sub> is square pyramidal.", 176.8, 3.6, { size: 27 });
    handText(2125, 1357, "Xe has oxidation state +6 in both.", 181.6, 3.6, { size: 27 });
    handText(2125, 1403, "XeO<sub>4</sub> is tetrahedral; Xe is +8.", 186.4, 3.6, { size: 27 });
    handText(2125, 1449, "Balance hydrolysis before assigning redox.", 191.2, 3.6, { size: 27 });
    handBox(2115, 1600, 1370, 155, 197, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 1620, "Balance hydrolysis before assigning redox.", 199, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(3100, 1810, 3240, 1810, 203, 2.0, { color: "#185a94", width: 3 });
    handText(3140, 1762, "E", 204, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 6: Noble Gas Review
    handHighlight(3915, 1196, 610, 210.4, 1.8);
    handText(3915, 1154, "Noble Gas Review", 210.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 1265, "Filled shells explain low reactivity.", 214.0, 3.6, { size: 27 });
    handText(3925, 1311, "XeF<sub>2</sub> is linear; XeF<sub>4</sub> square planar.", 218.8, 3.6, { size: 27 });
    handText(3925, 1357, "XeF<sub>6</sub> is distorted octahedral.", 223.6, 3.6, { size: 27 });
    handText(3925, 1403, "XeO<sub>3</sub> is trigonal pyramidal.", 228.4, 3.6, { size: 27 });
    handText(3925, 1449, "He cooling; Ne signs; Ar inert atmospheres.", 233.2, 3.6, { size: 27 });
    handBox(3915, 1600, 1370, 155, 239, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 1620, "He cooling; Ne signs; Ar inert atmospheres.", 241, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(4970, 1815, "→", 246, 1.5, { size: 36, color: "#b8252a", weight: 700 });

  }
});
