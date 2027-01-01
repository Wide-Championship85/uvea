/*
NARRATION SCRIPT — Unit 7 — Lecture 5: Sulphuric Acid and Industrial Chemistry
Cue 1 (t = 0 to 42 s):
The Contact process begins by producing sulphur dioxide, either by burning sulphur or roasting
sulphide ores. Sulphur dioxide is oxidised reversibly to sulphur trioxide over vanadium
pentoxide catalyst, at about seven hundred and twenty kelvin and two bar. Sulphur trioxide is
absorbed in concentrated sulphuric acid to form oleum. Oleum is then diluted carefully with
water to produce sulphuric acid. Directly adding water to sulphur trioxide makes an acid mist,
so absorption into concentrated acid is used first.

Cue 2 (t = 42 to 84 s):
Sulphuric acid is a strong dibasic acid in aqueous solution. Concentrated sulphuric acid has a
strong affinity for water, so it acts as a dehydrating agent. It can remove water from compounds
such as carbohydrates. Under suitable conditions, concentrated acid also acts as an oxidising
agent, oxidising copper or sulphur while being reduced, commonly to sulphur dioxide. Dilution
releases considerable heat. The safe laboratory order is to add acid slowly to water with
stirring, allowing the heat to dissipate.

Cue 3 (t = 84 to 126 s):
Sulphur forms several oxoacids. Sulphurous acid contains sulphur in the plus four oxidation
state, while sulphuric acid contains sulphur in the plus six state. Pyrosulphuric acid, also
called disulphuric acid, has an oxygen bridge between its two sulphur atoms. Peroxodisulphuric
acid contains an oxygen to oxygen bond. That bond distinguishes it from ordinary sulphuric acid
and is a useful structural feature to remember when comparing the oxoacid formulas.

Cue 4 (t = 126 to 168 s):
Sulphur dioxide acts as a reducing agent in aqueous reactions. It reduces acidified permanganate
ions, which are purple, to manganese two ions. The permanganate solution loses its colour as the
sulphur dioxide is oxidised to sulphate. Sulphur dioxide also reacts with chlorine to form
sulphuryl chloride under the appropriate catalytic conditions. These reactions illustrate why
sulphur dioxide can bleach and why it is classified as a reducing oxide. The reaction conditions
determine which product forms.

Cue 5 (t = 168 to 210 s):
To review the industrial chemistry, remember the converter reaction: two sulphur dioxide
molecules and one oxygen molecule form two sulphur trioxide molecules over vanadium pentoxide.
The stated conditions are near seven hundred and twenty kelvin and two bar. Absorbing sulphur
trioxide in concentrated sulphuric acid forms oleum, which is diluted to the required acid. For
properties, concentrated sulphuric acid can dehydrate and oxidise, while sulphur dioxide often
acts as a reducing agent. Those roles are different and should not be mixed up.

CHECK 1: Camera cue times increase from zero.
CHECK 2: The last cue starts before the lecture ends.
CHECK 3: Scene content is placed inside its camera view.
CHECK 4: The build uses only player drawing functions.
CHECK 5: Lecture 5 title and manifest entry agree.
*/
registerLecture({
  title: "Unit 7 — Lecture 5: Sulphuric Acid and Industrial Chemistry",
  audioSrc: "",
  totalDuration: 260,
  camCues: [
    { t: 0, cx: 1000, cy: 500, w: 1500, h: 800, title: "Sulphuric Acid: Contact Process", caption: "The Contact process oxidises SO₂ over V₂O₅ and absorbs SO₃ to form oleum." },
    { t: 42, cx: 2800, cy: 500, w: 1500, h: 800, title: "Sulphuric Acid: Properties", caption: "Concentrated H₂SO₄ is a strong acid, dehydrating agent and oxidising agent." },
    { t: 84, cx: 4600, cy: 500, w: 1500, h: 800, title: "Sulphur Oxoacids", caption: "Sulphur oxoacids vary in oxidation state; peroxodisulphuric acid contains an O–O bond." },
    { t: 126, cx: 1000, cy: 1500, w: 1500, h: 800, title: "Sulphur Dioxide: Reactions", caption: "SO₂ reduces acidified permanganate and can decolourise the solution." },
    { t: 168, cx: 2800, cy: 1500, w: 1500, h: 800, title: "Industrial Recall", caption: "Contact process conditions, oleum formation and sulphuric acid's three roles." },
  ],
  build({ handLine, handArrow, handBox, handHighlight, handText }) {
    // Scene 1: Sulphuric Acid: Contact Process
    handHighlight(315, 196, 610, 0.4, 1.8);
    handText(315, 154, "Sulphuric Acid: Contact Process", 0.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 265, "Burn sulphur or roast sulphide ores to form SO<sub>2</sub>.", 4.0, 3.6, { size: 27 });
    handText(325, 311, "2SO<sub>2</sub> + O<sub>2</sub> ⇌ 2SO<sub>3</sub>.", 8.8, 3.6, { size: 27 });
    handText(325, 357, "V<sub>2</sub>O<sub>5</sub>; about 720 K and 2 bar.", 13.6, 3.6, { size: 27 });
    handText(325, 403, "Absorb SO<sub>3</sub> in concentrated H<sub>2</sub>SO<sub>4</sub>.", 18.4, 3.6, { size: 27 });
    handText(325, 449, "Dilute oleum carefully to make the acid.", 23.2, 3.6, { size: 27 });
    handBox(315, 600, 1370, 155, 29, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 620, "Dilute oleum carefully to make the acid.", 31, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1250, 835, 1610, 835, 36, 2.0, { color: "#185a94", width: 3, head: 12 });

    // Scene 2: Sulphuric Acid: Properties
    handHighlight(2115, 196, 610, 42.4, 1.8);
    handText(2115, 154, "Sulphuric Acid: Properties", 42.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 265, "H<sub>2</sub>SO<sub>4</sub> is dibasic in water.", 46.0, 3.6, { size: 27 });
    handText(2125, 311, "Concentrated acid has a strong affinity for water.", 50.8, 3.6, { size: 27 });
    handText(2125, 357, "It dehydrates many compounds.", 55.6, 3.6, { size: 27 });
    handText(2125, 403, "It oxidises copper and sulphur under suitable conditions.", 60.4, 3.6, { size: 27 });
    handText(2125, 449, "Dilution releases heat; add acid to water.", 65.2, 3.6, { size: 27 });
    handBox(2115, 600, 1370, 155, 71, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 620, "Dilution releases heat; add acid to water.", 73, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 815, "→", 78, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 3: Sulphur Oxoacids
    handHighlight(3915, 196, 610, 84.4, 1.8);
    handText(3915, 154, "Sulphur Oxoacids", 84.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 265, "H<sub>2</sub>SO<sub>3</sub> and H<sub>2</sub>SO<sub>4</sub> are familiar oxoacids.", 88.0, 3.6, { size: 27 });
    handText(3925, 311, "Sulphur is +4 in H<sub>2</sub>SO<sub>3</sub>.", 92.8, 3.6, { size: 27 });
    handText(3925, 357, "Sulphur is +6 in H<sub>2</sub>SO<sub>4</sub>.", 97.6, 3.6, { size: 27 });
    handText(3925, 403, "H<sub>2</sub>S<sub>2</sub>O<sub>7</sub> has an S–O–S bridge.", 102.4, 3.6, { size: 27 });
    handText(3925, 449, "H<sub>2</sub>S<sub>2</sub>O<sub>8</sub> contains an O–O bond.", 107.2, 3.6, { size: 27 });
    handBox(3915, 600, 1370, 155, 113, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 620, "H<sub>2</sub>S<sub>2</sub>O<sub>8</sub> contains an O–O bond.", 115, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handLine(4900, 810, 5040, 810, 119, 2.0, { color: "#185a94", width: 3 });
    handText(4940, 762, "E", 120, 1.4, { size: 25, color: "#b8252a", weight: 700 });

    // Scene 4: Sulphur Dioxide: Reactions
    handHighlight(315, 1196, 610, 126.4, 1.8);
    handText(315, 1154, "Sulphur Dioxide: Reactions", 126.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 1265, "SO<sub>2</sub> can be oxidised to sulphate.", 130.0, 3.6, { size: 27 });
    handText(325, 1311, "It reduces acidified MnO<sub>4</sub><sup>−</sup>.", 134.8, 3.6, { size: 27 });
    handText(325, 1357, "The purple permanganate solution decolourises.", 139.6, 3.6, { size: 27 });
    handText(325, 1403, "SO<sub>2</sub> also reacts with chlorine.", 144.4, 3.6, { size: 27 });
    handText(325, 1449, "The reaction can produce sulphuryl chloride.", 149.2, 3.6, { size: 27 });
    handBox(315, 1600, 1370, 155, 155, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 1620, "The reaction can produce sulphuryl chloride.", 157, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(1370, 1815, "→", 162, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 5: Industrial Recall
    handHighlight(2115, 1196, 610, 168.4, 1.8);
    handText(2115, 1154, "Industrial Recall", 168.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 1265, "SO<sub>2</sub> oxidation uses V<sub>2</sub>O<sub>5</sub>.", 172.0, 3.6, { size: 27 });
    handText(2125, 1311, "The converter operates near 720 K and 2 bar.", 176.8, 3.6, { size: 27 });
    handText(2125, 1357, "SO<sub>3</sub> absorption gives oleum.", 181.6, 3.6, { size: 27 });
    handText(2125, 1403, "Concentrated acid dehydrates and oxidises.", 186.4, 3.6, { size: 27 });
    handText(2125, 1449, "SO<sub>2</sub> can act as a reducing agent.", 191.2, 3.6, { size: 27 });
    handBox(2115, 1600, 1370, 155, 197, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 1620, "SO<sub>2</sub> can act as a reducing agent.", 199, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 1815, "→", 204, 1.5, { size: 36, color: "#b8252a", weight: 700 });

  }
});
