/*
NARRATION SCRIPT — Unit 7 — Lecture 1: Group 15 and Nitrogen
Cue 1 (t = 0 to 42 s):
Welcome to the p-Block Elements. In this lecture we begin with Group Fifteen. Its members are
nitrogen, phosphorus, arsenic, antimony and bismuth. Each has five valence electrons in the
configuration n s two n p three. Atomic size increases down the group, while first ionisation
enthalpy generally decreases. Metallic character increases from nitrogen and phosphorus through
arsenic and antimony to bismuth. The common oxidation states are minus three, plus three and
plus five. The plus three state becomes more stable down the group.

Cue 2 (t = 42 to 84 s):
Nitrogen differs from the larger Group Fifteen elements. Its small atoms allow effective overlap
between p orbitals, producing strong multiple bonds. The nitrogen triple bond makes the N two
molecule relatively unreactive at room temperature. By contrast, the single nitrogen to nitrogen
bond is comparatively weak. Nitrogen also cannot expand its octet, so it does not form a stable
pentahalide. These points explain why nitrogen chemistry differs from phosphorus chemistry and
why strong multiple bonds are especially important for nitrogen.

Cue 3 (t = 84 to 126 s):
Nitrogen forms several oxides in different oxidation states. Dinitrogen oxide has nitrogen in
the average plus one state, and nitrogen monoxide has nitrogen in the plus two state. Both are
neutral oxides. Dinitrogen trioxide and dinitrogen pentoxide are acidic. Nitrogen dioxide is a
brown bent radical with an unpaired electron. Two nitrogen dioxide molecules combine reversibly
to form dinitrogen tetroxide. Cooling favours the colourless dimer, while heating shifts the
equilibrium back towards nitrogen dioxide.

Cue 4 (t = 126 to 168 s):
Ammonia is a trigonal pyramidal molecule. Nitrogen has three N to H bonds and one lone pair.
That lone pair can accept a proton, so ammonia behaves as a Lewis base. In water, ammonia reacts
reversibly with water to form ammonium and hydroxide ions, making the solution weakly basic.
Ammonia molecules also form intermolecular hydrogen bonds. This association helps explain why
ammonia has a higher boiling point than phosphine, even though phosphine has the greater
molecular mass.

Cue 5 (t = 168 to 210 s):
The Haber process makes ammonia from nitrogen and hydrogen. One nitrogen molecule reacts with
three hydrogen molecules to produce two ammonia molecules. The forward reaction is exothermic
and reversible. Increasing pressure favours ammonia because the product side has fewer gas
molecules. A lower temperature also favours the exothermic forward reaction at equilibrium, but
makes the reaction too slow. Industry therefore uses a compromise temperature near seven hundred
kelvin, high pressure around twenty megapascals, and an iron catalyst.

Cue 6 (t = 210 to 260 s):
The Group Fifteen hydrides become less thermally stable down the group as the element to
hydrogen bonds weaken. Their basicity also decreases in the order ammonia, phosphine, arsine,
stibine and bismuthine. Reducing character increases down the group. Ammonia is an exception in
its physical behaviour because its molecules form hydrogen bonds. Phosphine does not show
comparable association, which is why ammonia boils at a higher temperature despite its lower
molecular mass. Remember to distinguish these separate trends.

CHECK 1: Camera cue times increase from zero.
CHECK 2: The last cue starts before the lecture ends.
CHECK 3: Scene content is placed inside its camera view.
CHECK 4: The build uses only player drawing functions.
CHECK 5: Lecture 1 title and manifest entry agree.
*/
registerLecture({
  title: "Unit 7 — Lecture 1: Group 15 and Nitrogen",
  audioSrc: "",
  totalDuration: 260,
  camCues: [
    { t: 0, cx: 1000, cy: 500, w: 1500, h: 800, title: "Group 15: Trends", caption: "Group 15 elements share ns²np³; size and metallic character increase down the group." },
    { t: 42, cx: 2800, cy: 500, w: 1500, h: 800, title: "Nitrogen: Anomaly", caption: "Small nitrogen forms strong multiple bonds, but N₂ is relatively unreactive." },
    { t: 84, cx: 4600, cy: 500, w: 1500, h: 800, title: "Nitrogen Oxides", caption: "Nitrogen forms oxides across several oxidation states; nitrogen dioxide dimerises on cooling." },
    { t: 126, cx: 1000, cy: 1500, w: 1500, h: 800, title: "Ammonia: Structure", caption: "Ammonia has a lone pair, a trigonal-pyramidal shape and weak basicity in water." },
    { t: 168, cx: 2800, cy: 1500, w: 1500, h: 800, title: "Haber Process", caption: "High pressure favours ammonia; iron catalyses a reversible, exothermic reaction near 700 K." },
    { t: 210, cx: 4600, cy: 1500, w: 1500, h: 800, title: "Group 15 Hydrides", caption: "Hydride stability and basicity decrease down Group 15; reducing character increases." },
  ],
  build({ handLine, handArrow, handBox, handHighlight, handText }) {
    // Scene 1: Group 15: Trends
    handHighlight(315, 196, 610, 0.4, 1.8);
    handText(315, 154, "Group 15: Trends", 0.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 265, "N, P, As, Sb and Bi share ns<sup>2</sup>np<sup>3</sup>.", 4.0, 3.6, { size: 27 });
    handText(325, 311, "Atomic size increases down the group.", 8.8, 3.6, { size: 27 });
    handText(325, 357, "First ionisation enthalpy generally decreases.", 13.6, 3.6, { size: 27 });
    handText(325, 403, "Metallic character rises from N and P to Bi.", 18.4, 3.6, { size: 27 });
    handText(325, 449, "Common oxidation states: −3, +3 and +5.", 23.2, 3.6, { size: 27 });
    handBox(315, 600, 1370, 155, 29, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 620, "Common oxidation states: −3, +3 and +5.", 31, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1020, 830, 1500, 830, 36, 2.0, { color: "#b8252a", width: 3, head: 12 });

    // Scene 2: Nitrogen: Anomaly
    handHighlight(2115, 196, 610, 42.4, 1.8);
    handText(2115, 154, "Nitrogen: Anomaly", 42.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 265, "Nitrogen's small size permits effective 2p–2p overlap.", 46.0, 3.6, { size: 27 });
    handText(2125, 311, "The N≡N bond is strong, so N<sub>2</sub> reacts slowly.", 50.8, 3.6, { size: 27 });
    handText(2125, 357, "The N–N single bond is comparatively weak.", 55.6, 3.6, { size: 27 });
    handText(2125, 403, "Nitrogen cannot expand its octet.", 60.4, 3.6, { size: 27 });
    handText(2125, 449, "It does not form a stable pentahalide.", 65.2, 3.6, { size: 27 });
    handBox(2115, 600, 1370, 155, 71, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 620, "It does not form a stable pentahalide.", 73, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(3100, 810, 3240, 810, 77, 2.0, { color: "#185a94", width: 3 });
    handText(3140, 762, "E", 78, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 3: Nitrogen Oxides
    handHighlight(3915, 196, 610, 84.4, 1.8);
    handText(3915, 154, "Nitrogen Oxides", 84.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 265, "Oxides span nitrogen oxidation states +1 to +5.", 88.0, 3.6, { size: 27 });
    handText(3925, 311, "N<sub>2</sub>O and NO are neutral oxides.", 92.8, 3.6, { size: 27 });
    handText(3925, 357, "N<sub>2</sub>O<sub>3</sub> and N<sub>2</sub>O<sub>5</sub> are acidic.", 97.6, 3.6, { size: 27 });
    handText(3925, 403, "NO<sub>2</sub> is a brown, bent radical.", 102.4, 3.6, { size: 27 });
    handText(3925, 449, "Cooling favours colourless N<sub>2</sub>O<sub>4</sub>.", 107.2, 3.6, { size: 27 });
    handBox(3915, 600, 1370, 155, 113, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 620, "Cooling favours colourless N<sub>2</sub>O<sub>4</sub>.", 115, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(4970, 815, "→", 120, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 4: Ammonia: Structure
    handHighlight(315, 1196, 610, 126.4, 1.8);
    handText(315, 1154, "Ammonia: Structure", 126.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 1265, "Three N–H bonds and one lone pair surround N.", 130.0, 3.6, { size: 27 });
    handText(325, 1311, "NH<sub>3</sub> is trigonal pyramidal.", 134.8, 3.6, { size: 27 });
    handText(325, 1357, "NH<sub>3</sub> + H<sub>2</sub>O ⇌ NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup>.", 139.6, 3.6, { size: 27 });
    handText(325, 1403, "The lone pair accepts a proton.", 144.4, 3.6, { size: 27 });
    handText(325, 1449, "Intermolecular hydrogen bonds raise its boiling point.", 149.2, 3.6, { size: 27 });
    handBox(315, 1600, 1370, 155, 155, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 1620, "Intermolecular hydrogen bonds raise its boiling point.", 157, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(1300, 1810, 1440, 1810, 161, 2.0, { color: "#185a94", width: 3 });
    handText(1340, 1762, "E", 162, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 5: Haber Process
    handHighlight(2115, 1196, 610, 168.4, 1.8);
    handText(2115, 1154, "Haber Process", 168.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 1265, "N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>.", 172.0, 3.6, { size: 27 });
    handText(2125, 1311, "The forward reaction is exothermic.", 176.8, 3.6, { size: 27 });
    handText(2125, 1357, "High pressure favours the side with fewer gas molecules.", 181.6, 3.6, { size: 27 });
    handText(2125, 1403, "Iron catalyst; about 700 K and 20 MPa.", 186.4, 3.6, { size: 27 });
    handText(2125, 1449, "Temperature balances yield against reaction rate.", 191.2, 3.6, { size: 27 });
    handBox(2115, 1600, 1370, 155, 197, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 1620, "Temperature balances yield against reaction rate.", 199, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(3050, 1835, 3410, 1835, 204, 2.0, { color: "#185a94", width: 3, head: 12 });

    // Scene 6: Group 15 Hydrides
    handHighlight(3915, 1196, 610, 210.4, 1.8);
    handText(3915, 1154, "Group 15 Hydrides", 210.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 1265, "Thermal stability: NH<sub>3</sub> > PH<sub>3</sub> > AsH<sub>3</sub>.", 214.0, 3.6, { size: 27 });
    handText(3925, 1311, "Basicity decreases from NH<sub>3</sub> to BiH<sub>3</sub>.", 218.8, 3.6, { size: 27 });
    handText(3925, 1357, "Reducing character increases down the group.", 223.6, 3.6, { size: 27 });
    handText(3925, 1403, "N–H bonds are strongest among these hydrides.", 228.4, 3.6, { size: 27 });
    handText(3925, 1449, "Ammonia hydrogen-bonds; phosphine does not similarly associate.", 233.2, 3.6, { size: 27 });
    handBox(3915, 1600, 1370, 155, 239, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 1620, "Ammonia hydrogen-bonds; phosphine does not similarly associate.", 241, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(4620, 1830, 5100, 1830, 246, 2.0, { color: "#b8252a", width: 3, head: 12 });

  }
});
