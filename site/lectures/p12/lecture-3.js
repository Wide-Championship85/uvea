/*
NARRATION SCRIPT — Unit 7 — Lecture 3: Phosphorus and Its Compounds
Cue 1 (t = 0 to 42 s):
Phosphorus occurs in several allotropes. White phosphorus contains discrete tetrahedral P four
molecules. Their phosphorus to phosphorus to phosphorus bond angles are sixty degrees, so the
small rings are strained and white phosphorus is very reactive. Red phosphorus has an extended
polymeric structure and is less reactive. Black phosphorus also has an extended structure and is
the most stable common allotrope under ordinary conditions. The allotropes share the same
element but differ in bonding arrangement, physical properties and chemical reactivity.

Cue 2 (t = 42 to 84 s):
Phosphine is the hydride of phosphorus. It can be prepared by hydrolysing calcium phosphide. The
balanced equation forms calcium hydroxide and phosphine. Like ammonia, phosphine has a trigonal
pyramidal molecular shape, but it is a much weaker base. Phosphine is less thermally stable than
ammonia, reflecting the weaker phosphorus to hydrogen bond. This example ties the preparation of
a Group Fifteen hydride to the trends in stability and basicity. Treat the displayed equation as
a balanced reaction.

Cue 3 (t = 84 to 126 s):
Phosphorus forms both trichloride and pentachloride. Phosphorus trichloride has three bonding
pairs and one lone pair, so its molecular shape is trigonal pyramidal. Gaseous phosphorus
pentachloride has a trigonal bipyramidal shape. Its axial phosphorus to chlorine bonds are
longer than its equatorial bonds. Phosphorus pentachloride hydrolyses to phosphoric acid and
hydrogen chloride. In the solid state, it exists as tetrachlorophosphonium and
hexachlorophosphate ions. Always specify the physical state when describing its structure.

Cue 4 (t = 126 to 168 s):
For phosphorus oxoacids, count the hydroxyl groups bonded to phosphorus to determine basicity.
Hypophosphorous acid has one phosphorus to hydroxyl group, so it is monobasic. Phosphorous acid
has two and is dibasic. Phosphoric acid has three and is tribasic. The number of ionisable
hydrogen atoms is not the total number of hydrogen atoms in the formula. Phosphorus to hydrogen
bonds can account for reducing character. Condensed acids such as pyrophosphoric acid contain
phosphorus to oxygen to phosphorus bridges.

Cue 5 (t = 168 to 210 s):
When phosphorous acid is heated, it disproportionates. Four molecules of H three P O three form
three molecules of H three P O four and one molecule of phosphine. Phosphorus begins at plus
three. Some phosphorus atoms are oxidised to plus five in phosphoric acid, while another
phosphorus atom is reduced to minus three in phosphine. Because the same element is both
oxidised and reduced, this is a disproportionation reaction. Balance the equation and track
phosphorus oxidation states together.

CHECK 1: Camera cue times increase from zero.
CHECK 2: The last cue starts before the lecture ends.
CHECK 3: Scene content is placed inside its camera view.
CHECK 4: The build uses only player drawing functions.
CHECK 5: Lecture 3 title and manifest entry agree.
*/
registerLecture({
  title: "Unit 7 — Lecture 3: Phosphorus and Its Compounds",
  audioSrc: "",
  totalDuration: 260,
  camCues: [
    { t: 0, cx: 1000, cy: 500, w: 1500, h: 800, title: "Phosphorus Allotropes", caption: "White P₄ is strained and reactive; red and black phosphorus have extended structures." },
    { t: 42, cx: 2800, cy: 500, w: 1500, h: 800, title: "Phosphine: PH₃", caption: "Phosphine is a weak base, less stable than ammonia, and can be prepared from phosphides." },
    { t: 84, cx: 4600, cy: 500, w: 1500, h: 800, title: "Phosphorus Halides", caption: "PCl₃ has a lone pair; gaseous PCl₅ is trigonal bipyramidal and hydrolyses readily." },
    { t: 126, cx: 1000, cy: 1500, w: 1500, h: 800, title: "Phosphorus Oxoacids", caption: "The number of P–OH groups gives basicity; P–H bonds provide reducing character." },
    { t: 168, cx: 2800, cy: 1500, w: 1500, h: 800, title: "Phosphorous Acid Disproportionation", caption: "On heating, H₃PO₃ disproportionates to H₃PO₄ and PH₃." },
  ],
  build({ handLine, handArrow, handBox, handHighlight, handText }) {
    // Scene 1: Phosphorus Allotropes
    handHighlight(315, 196, 610, 0.4, 1.8);
    handText(315, 154, "Phosphorus Allotropes", 0.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 265, "White phosphorus contains tetrahedral P<sub>4</sub> molecules.", 4.0, 3.6, { size: 27 });
    handText(325, 311, "P–P–P angles of 60° create strain.", 8.8, 3.6, { size: 27 });
    handText(325, 357, "Red phosphorus is polymeric and less reactive.", 13.6, 3.6, { size: 27 });
    handText(325, 403, "Black phosphorus is the most stable common form.", 18.4, 3.6, { size: 27 });
    handText(325, 449, "The allotropes differ in structure and properties.", 23.2, 3.6, { size: 27 });
    handBox(315, 600, 1370, 155, 29, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 620, "The allotropes differ in structure and properties.", 31, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(1300, 810, 1440, 810, 35, 2.0, { color: "#185a94", width: 3 });
    handText(1340, 762, "E", 36, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 2: Phosphine: PH₃
    handHighlight(2115, 196, 610, 42.4, 1.8);
    handText(2115, 154, "Phosphine: PH₃", 42.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 265, "Calcium phosphide hydrolysis releases PH<sub>3</sub>.", 46.0, 3.6, { size: 27 });
    handText(2125, 311, "Ca<sub>3</sub>P<sub>2</sub> + 6H<sub>2</sub>O → 3Ca(OH)<sub>2</sub> + 2PH<sub>3</sub>.", 50.8, 3.6, { size: 27 });
    handText(2125, 357, "PH<sub>3</sub> is trigonal pyramidal.", 55.6, 3.6, { size: 27 });
    handText(2125, 403, "Basicity is lower than NH<sub>3</sub>.", 60.4, 3.6, { size: 27 });
    handText(2125, 449, "Thermal stability decreases down the group.", 65.2, 3.6, { size: 27 });
    handBox(2115, 600, 1370, 155, 71, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 620, "Thermal stability decreases down the group.", 73, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(3100, 810, 3240, 810, 77, 2.0, { color: "#185a94", width: 3 });
    handText(3140, 762, "E", 78, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 3: Phosphorus Halides
    handHighlight(3915, 196, 610, 84.4, 1.8);
    handText(3915, 154, "Phosphorus Halides", 84.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 265, "PCl<sub>3</sub> is trigonal pyramidal.", 88.0, 3.6, { size: 27 });
    handText(3925, 311, "PCl<sub>5</sub> gas has trigonal-bipyramidal geometry.", 92.8, 3.6, { size: 27 });
    handText(3925, 357, "Axial P–Cl bonds are longer than equatorial bonds.", 97.6, 3.6, { size: 27 });
    handText(3925, 403, "PCl<sub>5</sub> + 4H<sub>2</sub>O → H<sub>3</sub>PO<sub>4</sub> + 5HCl.", 102.4, 3.6, { size: 27 });
    handText(3925, 449, "Solid PCl<sub>5</sub>: [PCl<sub>4</sub>]<sup>+</sup>[PCl<sub>6</sub>]<sup>−</sup>.", 107.2, 3.6, { size: 27 });
    handBox(3915, 600, 1370, 155, 113, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 620, "Solid PCl<sub>5</sub>: [PCl<sub>4</sub>]<sup>+</sup>[PCl<sub>6</sub>]<sup>−</sup>.", 115, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(4900, 810, 5040, 810, 119, 2.0, { color: "#185a94", width: 3 });
    handText(4940, 762, "E", 120, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 4: Phosphorus Oxoacids
    handHighlight(315, 1196, 610, 126.4, 1.8);
    handText(315, 1154, "Phosphorus Oxoacids", 126.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 1265, "H<sub>3</sub>PO<sub>2</sub> has one P–OH group.", 130.0, 3.6, { size: 27 });
    handText(325, 1311, "H<sub>3</sub>PO<sub>3</sub> has two P–OH groups.", 134.8, 3.6, { size: 27 });
    handText(325, 1357, "H<sub>3</sub>PO<sub>4</sub> has three P–OH groups.", 139.6, 3.6, { size: 27 });
    handText(325, 1403, "P–H bonds can give reducing character.", 144.4, 3.6, { size: 27 });
    handText(325, 1449, "P–O–P bridges occur in condensed acids.", 149.2, 3.6, { size: 27 });
    handBox(315, 1600, 1370, 155, 155, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 1620, "P–O–P bridges occur in condensed acids.", 157, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(1370, 1815, "→", 162, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 5: Phosphorous Acid Disproportionation
    handHighlight(2115, 1196, 610, 168.4, 1.8);
    handText(2115, 1154, "Phosphorous Acid Disproportionation", 168.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 1265, "4H<sub>3</sub>PO<sub>3</sub> → 3H<sub>3</sub>PO<sub>4</sub> + PH<sub>3</sub>.", 172.0, 3.6, { size: 27 });
    handText(2125, 1311, "P starts at oxidation state +3.", 176.8, 3.6, { size: 27 });
    handText(2125, 1357, "Some P becomes +5 in H<sub>3</sub>PO<sub>4</sub>.", 181.6, 3.6, { size: 27 });
    handText(2125, 1403, "The rest becomes −3 in PH<sub>3</sub>.", 186.4, 3.6, { size: 27 });
    handText(2125, 1449, "One element is oxidised and reduced.", 191.2, 3.6, { size: 27 });
    handBox(2115, 1600, 1370, 155, 197, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 1620, "One element is oxidised and reduced.", 199, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 1815, "→", 204, 1.5, { size: 36, color: "#b8252a", weight: 700 });

  }
});
