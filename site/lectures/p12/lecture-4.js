/*
NARRATION SCRIPT — Unit 7 — Lecture 4: Group 16: Oxygen and Sulphur
Cue 1 (t = 0 to 42 s):
Group Sixteen contains oxygen, sulphur, selenium, tellurium and polonium. Their valence-shell
configuration is n s two n p four. Atomic size increases down the group, and electronegativity
generally decreases. The elements show several oxidation states, including minus two, plus two,
plus four and plus six. Metallic character also increases down the group. Oxygen is unusual
among the members because its small size and high electronegativity give it distinctive bonding
and physical behaviour. We will use those exceptions to explain its compounds.

Cue 2 (t = 42 to 84 s):
Dioxygen is paramagnetic because its molecular orbital configuration includes unpaired
electrons. Ozone has a bent structure and is represented by resonance forms with equivalent
oxygen to oxygen bonds. It is a powerful oxidising agent. In the stratosphere, ozone absorbs
ultraviolet radiation and protects life at Earth's surface from much of that radiation. Certain
radicals can catalytically destroy ozone, reducing this protective layer. Keep the structure and
the environmental role together: ozone is both a reactive oxidant and an important ultraviolet
absorber.

Cue 3 (t = 84 to 126 s):
Unlike oxygen, ordinary solid sulphur consists mainly of puckered eight-membered rings. Rhombic
sulphur is stable below about three hundred and sixty-nine kelvin. Above that transition
temperature, monoclinic sulphur is stable. The change is reversible as temperature changes.
Sulphur's larger ring molecules experience stronger intermolecular attractions than the small
oxygen molecules. This helps explain why oxygen is a gas under ordinary conditions whereas
sulphur is a solid. The crystal form and the molecular ring structure are separate levels of
description.

Cue 4 (t = 126 to 168 s):
The Group Sixteen hydrides are water, hydrogen sulphide, hydrogen selenide and hydrogen
telluride. Water has an unusually high boiling point because its molecules form hydrogen bonds.
Down the group, the element to hydrogen bond becomes weaker. Hydride acidity increases, so water
is much less acidic than hydrogen sulphide, hydrogen selenide or hydrogen telluride. Reducing
character also increases down the group. Do not confuse the boiling point exception of water
with the regular down-group trend in bond strength and acidity.

Cue 5 (t = 168 to 210 s):
Sulphur dioxide is formed when sulphur burns in oxygen. It is an angular molecule represented by
resonance contributors. In many reactions it acts as a reducing agent, and its reducing action
is used in bleaching. Oxidation converts sulphur dioxide to sulphur trioxide. That reaction is
the central conversion stage in the Contact process for manufacturing sulphuric acid. Keep the
roles separate: sulphur dioxide is a pollutant at high atmospheric concentrations, but it is
also an important industrial starting material.

CHECK 1: Camera cue times increase from zero.
CHECK 2: The last cue starts before the lecture ends.
CHECK 3: Scene content is placed inside its camera view.
CHECK 4: The build uses only player drawing functions.
CHECK 5: Lecture 4 title and manifest entry agree.
*/
registerLecture({
  title: "Unit 7 — Lecture 4: Group 16: Oxygen and Sulphur",
  audioSrc: "",
  totalDuration: 260,
  camCues: [
    { t: 0, cx: 1000, cy: 500, w: 1500, h: 800, title: "Group 16: Trends", caption: "Group 16 has ns²np⁴; metallic character increases as electronegativity decreases down the group." },
    { t: 42, cx: 2800, cy: 500, w: 1500, h: 800, title: "Oxygen and Ozone", caption: "O₂ is paramagnetic; ozone is bent, oxidising and absorbs ultraviolet radiation." },
    { t: 84, cx: 4600, cy: 500, w: 1500, h: 800, title: "Sulphur Allotropy", caption: "Sulphur commonly forms S₈ rings; rhombic and monoclinic forms differ in crystal structure." },
    { t: 126, cx: 1000, cy: 1500, w: 1500, h: 800, title: "Group 16 Hydrides", caption: "Hydride acidity and reducing character increase down Group 16; water alone has a high boiling point." },
    { t: 168, cx: 2800, cy: 1500, w: 1500, h: 800, title: "Sulphur Oxides", caption: "SO₂ is angular, a reducing agent in reactions, and a precursor to sulphuric acid." },
  ],
  build({ handLine, handArrow, handBox, handHighlight, handText }) {
    // Scene 1: Group 16: Trends
    handHighlight(315, 196, 610, 0.4, 1.8);
    handText(315, 154, "Group 16: Trends", 0.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 265, "O, S, Se, Te and Po have ns<sup>2</sup>np<sup>4</sup>.", 4.0, 3.6, { size: 27 });
    handText(325, 311, "Atomic size increases down the group.", 8.8, 3.6, { size: 27 });
    handText(325, 357, "Electronegativity generally decreases.", 13.6, 3.6, { size: 27 });
    handText(325, 403, "Common states include −2, +2, +4 and +6.", 18.4, 3.6, { size: 27 });
    handText(325, 449, "Metallic character increases down the group.", 23.2, 3.6, { size: 27 });
    handBox(315, 600, 1370, 155, 29, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 620, "Metallic character increases down the group.", 31, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1020, 830, 1500, 830, 36, 2.0, { color: "#b8252a", width: 3, head: 12 });

    // Scene 2: Oxygen and Ozone
    handHighlight(2115, 196, 610, 42.4, 1.8);
    handText(2115, 154, "Oxygen and Ozone", 42.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 265, "O<sub>2</sub> has unpaired electrons and is paramagnetic.", 46.0, 3.6, { size: 27 });
    handText(2125, 311, "O<sub>3</sub> is a bent resonance hybrid.", 50.8, 3.6, { size: 27 });
    handText(2125, 357, "Ozone is a powerful oxidising agent.", 55.6, 3.6, { size: 27 });
    handText(2125, 403, "Stratospheric ozone absorbs ultraviolet radiation.", 60.4, 3.6, { size: 27 });
    handText(2125, 449, "Ozone depletion reduces this protective absorption.", 65.2, 3.6, { size: 27 });
    handBox(2115, 600, 1370, 155, 71, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 620, "Ozone depletion reduces this protective absorption.", 73, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(3100, 810, 3240, 810, 77, 2.0, { color: "#185a94", width: 3 });
    handText(3140, 762, "E", 78, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 3: Sulphur Allotropy
    handHighlight(3915, 196, 610, 84.4, 1.8);
    handText(3915, 154, "Sulphur Allotropy", 84.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 265, "Ordinary sulphur contains puckered S<sub>8</sub> rings.", 88.0, 3.6, { size: 27 });
    handText(3925, 311, "Rhombic sulphur is stable below 369 K.", 92.8, 3.6, { size: 27 });
    handText(3925, 357, "Monoclinic sulphur is stable above 369 K.", 97.6, 3.6, { size: 27 });
    handText(3925, 403, "The transition is reversible.", 102.4, 3.6, { size: 27 });
    handText(3925, 449, "Larger S<sub>8</sub> molecules make sulphur a solid.", 107.2, 3.6, { size: 27 });
    handBox(3915, 600, 1370, 155, 113, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 620, "Larger S<sub>8</sub> molecules make sulphur a solid.", 115, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(4900, 810, 5040, 810, 119, 2.0, { color: "#185a94", width: 3 });
    handText(4940, 762, "E", 120, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 4: Group 16 Hydrides
    handHighlight(315, 1196, 610, 126.4, 1.8);
    handText(315, 1154, "Group 16 Hydrides", 126.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 1265, "H<sub>2</sub>O has an unusually high boiling point.", 130.0, 3.6, { size: 27 });
    handText(325, 1311, "Hydrogen bonding associates water molecules.", 134.8, 3.6, { size: 27 });
    handText(325, 1357, "H–E bond strength falls down the group.", 139.6, 3.6, { size: 27 });
    handText(325, 1403, "Acid strength increases: H<sub>2</sub>O < H<sub>2</sub>S < H<sub>2</sub>Se.", 144.4, 3.6, { size: 27 });
    handText(325, 1449, "Reducing character increases down the group.", 149.2, 3.6, { size: 27 });
    handBox(315, 1600, 1370, 155, 155, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 1620, "Reducing character increases down the group.", 157, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1020, 1830, 1500, 1830, 162, 2.0, { color: "#b8252a", width: 3, head: 12 });

    // Scene 5: Sulphur Oxides
    handHighlight(2115, 1196, 610, 168.4, 1.8);
    handText(2115, 1154, "Sulphur Oxides", 168.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 1265, "Sulphur burns in oxygen to give SO<sub>2</sub>.", 172.0, 3.6, { size: 27 });
    handText(2125, 1311, "SO<sub>2</sub> is an angular resonance hybrid.", 176.8, 3.6, { size: 27 });
    handText(2125, 1357, "It acts as a reducing agent in many reactions.", 181.6, 3.6, { size: 27 });
    handText(2125, 1403, "It can bleach by reduction.", 186.4, 3.6, { size: 27 });
    handText(2125, 1449, "Oxidation to SO<sub>3</sub> feeds the Contact process.", 191.2, 3.6, { size: 27 });
    handBox(2115, 1600, 1370, 155, 197, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 1620, "Oxidation to SO<sub>3</sub> feeds the Contact process.", 199, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 1815, "→", 204, 1.5, { size: 36, color: "#b8252a", weight: 700 });

  }
});
