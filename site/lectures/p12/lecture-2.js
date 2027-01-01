/*
NARRATION SCRIPT — Unit 7 — Lecture 2: Nitric Acid
Cue 1 (t = 0 to 42 s):
Nitric acid is manufactured by the Ostwald process. First, ammonia is catalytically oxidised to
nitrogen monoxide. The nitrogen monoxide is then oxidised to nitrogen dioxide. Absorption of
nitrogen dioxide in water produces nitric acid and more nitrogen monoxide. That nitrogen
monoxide is oxidised again and recycled. In the laboratory, a nitrate is heated with
concentrated sulphuric acid. Nitric acid distils because it is more volatile than sulphuric
acid. Keep the laboratory preparation distinct from the three industrial oxidation and
absorption stages.

Cue 2 (t = 42 to 84 s):
Nitric acid is a strong acid and a powerful oxidising agent. Copper illustrates how acid
concentration affects the reduction product. With dilute nitric acid, copper forms nitrogen
monoxide. The balanced equation has three copper atoms reacting with eight nitric acid molecules
to form copper nitrate, two nitrogen monoxide molecules and four water molecules. Concentrated
nitric acid gives nitrogen dioxide instead. Cold concentrated nitric acid can passivate iron,
chromium and aluminium by forming a protective surface layer. Do not treat nitric acid like a
non-oxidising acid.

Cue 3 (t = 84 to 126 s):
Nitric acid oxidises several non-metals. Carbon is oxidised to carbon dioxide, sulphur to
sulphuric acid, and phosphorus to phosphoric acid. Iodine is oxidised to iodic acid. For these
concentrated acid reactions, nitrogen dioxide is a common reduction product. The product depends
on the starting material and reaction conditions, so balance each equation with care. The key
learning point is the oxidising action of nitric acid, rather than assuming that every reaction
with an acid releases hydrogen gas.

Cue 4 (t = 126 to 168 s):
The brown ring test identifies nitrate ions. In acidic solution, iron two ions reduce nitrate to
nitrogen monoxide. Concentrated sulphuric acid is carefully layered beneath the aqueous
solution. The brown ring appears at the boundary between the two liquid layers. The coloured
complex contains a nitrosyl ligand coordinated to iron. The location of the ring matters: it
forms at the interface. This is a qualitative test, so use the colour observation to identify
nitrate rather than to measure its amount.

Cue 5 (t = 168 to 210 s):
Here is the short revision route. In the Ostwald process, ammonia becomes nitrogen monoxide,
then nitrogen dioxide, and finally nitric acid on absorption in water. Nitric acid is also an
oxidising acid. With copper, dilute nitric acid produces nitrogen monoxide, while concentrated
nitric acid produces nitrogen dioxide. In the brown ring test, nitrate is reduced to nitrogen
monoxide, and the brown nitrosyl iron complex forms at the interface. These distinctions cover
the process, the acid reaction, and the qualitative test.

CHECK 1: Camera cue times increase from zero.
CHECK 2: The last cue starts before the lecture ends.
CHECK 3: Scene content is placed inside its camera view.
CHECK 4: The build uses only player drawing functions.
CHECK 5: Lecture 2 title and manifest entry agree.
*/
registerLecture({
  title: "Unit 7 — Lecture 2: Nitric Acid",
  audioSrc: "",
  totalDuration: 260,
  camCues: [
    { t: 0, cx: 1000, cy: 500, w: 1500, h: 800, title: "Nitric Acid: Preparation", caption: "The Ostwald process oxidises ammonia, then absorbs nitrogen dioxide in water." },
    { t: 42, cx: 2800, cy: 500, w: 1500, h: 800, title: "Oxidising Acid", caption: "Nitric acid oxidises metals; copper gives different nitrogen oxides with dilute and concentrated acid." },
    { t: 84, cx: 4600, cy: 500, w: 1500, h: 800, title: "Non-metal Oxidation", caption: "Nitric acid oxidises carbon, sulphur, phosphorus and iodine to their higher oxo-compounds." },
    { t: 126, cx: 1000, cy: 1500, w: 1500, h: 800, title: "Brown Ring Test", caption: "Fe²⁺ reduces nitrate to NO; a nitrosyl iron complex forms the brown ring." },
    { t: 168, cx: 2800, cy: 1500, w: 1500, h: 800, title: "Nitric Acid: Recall", caption: "Recall the Ostwald sequence, concentration-dependent copper products and the nitrate test." },
  ],
  build({ handLine, handArrow, handBox, handHighlight, handText }) {
    // Scene 1: Nitric Acid: Preparation
    handHighlight(315, 196, 610, 0.4, 1.8);
    handText(315, 154, "Nitric Acid: Preparation", 0.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 265, "NH<sub>3</sub> is oxidised to NO.", 4.0, 3.6, { size: 27 });
    handText(325, 311, "NO is further oxidised to NO<sub>2</sub>.", 8.8, 3.6, { size: 27 });
    handText(325, 357, "3NO<sub>2</sub> + H<sub>2</sub>O → 2HNO<sub>3</sub> + NO.", 13.6, 3.6, { size: 27 });
    handText(325, 403, "The NO is recycled through oxidation.", 18.4, 3.6, { size: 27 });
    handText(325, 449, "The laboratory route displaces HNO<sub>3</sub> from a nitrate.", 23.2, 3.6, { size: 27 });
    handBox(315, 600, 1370, 155, 29, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 620, "The laboratory route displaces HNO<sub>3</sub> from a nitrate.", 31, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1250, 835, 1610, 835, 36, 2.0, { color: "#185a94", width: 3, head: 12 });

    // Scene 2: Oxidising Acid
    handHighlight(2115, 196, 610, 42.4, 1.8);
    handText(2115, 154, "Oxidising Acid", 42.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 265, "Dilute HNO<sub>3</sub>: 3Cu → 2NO.", 46.0, 3.6, { size: 27 });
    handText(2125, 311, "3Cu + 8HNO<sub>3</sub> → 3Cu(NO<sub>3</sub>)<sub>2</sub> + 2NO + 4H<sub>2</sub>O.", 50.8, 3.6, { size: 27 });
    handText(2125, 357, "Concentrated HNO<sub>3</sub> gives NO<sub>2</sub>.", 55.6, 3.6, { size: 27 });
    handText(2125, 403, "Cu + 4HNO<sub>3</sub> → Cu(NO<sub>3</sub>)<sub>2</sub> + 2NO<sub>2</sub> + 2H<sub>2</sub>O.", 60.4, 3.6, { size: 27 });
    handText(2125, 449, "Iron, chromium and aluminium can become passive.", 65.2, 3.6, { size: 27 });
    handBox(2115, 600, 1370, 155, 71, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 620, "Iron, chromium and aluminium can become passive.", 73, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 815, "→", 78, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 3: Non-metal Oxidation
    handHighlight(3915, 196, 610, 84.4, 1.8);
    handText(3915, 154, "Non-metal Oxidation", 84.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(3925, 265, "Carbon forms CO<sub>2</sub>.", 88.0, 3.6, { size: 27 });
    handText(3925, 311, "Sulphur forms H<sub>2</sub>SO<sub>4</sub>.", 92.8, 3.6, { size: 27 });
    handText(3925, 357, "Phosphorus forms H<sub>3</sub>PO<sub>4</sub>.", 97.6, 3.6, { size: 27 });
    handText(3925, 403, "Iodine forms HIO<sub>3</sub>.", 102.4, 3.6, { size: 27 });
    handText(3925, 449, "Concentrated acid commonly reduces to NO<sub>2</sub>.", 107.2, 3.6, { size: 27 });
    handBox(3915, 600, 1370, 155, 113, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(3938, 620, "Concentrated acid commonly reduces to NO<sub>2</sub>.", 115, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(4970, 815, "→", 120, 1.5, { size: 36, color: "#b8252a", weight: 700 });

    // Scene 4: Brown Ring Test
    handHighlight(315, 1196, 610, 126.4, 1.8);
    handText(315, 1154, "Brown Ring Test", 126.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(325, 1265, "Acidic Fe<sup>2+</sup> reduces nitrate to NO.", 130.0, 3.6, { size: 27 });
    handText(325, 1311, "Carefully layer concentrated sulphuric acid below.", 134.8, 3.6, { size: 27 });
    handText(325, 1357, "The ring forms at the liquid interface.", 139.6, 3.6, { size: 27 });
    handText(325, 1403, "The coloured species contains an NO ligand.", 144.4, 3.6, { size: 27 });
    handText(325, 1449, "This is a qualitative nitrate test.", 149.2, 3.6, { size: 27 });
    handBox(315, 1600, 1370, 155, 155, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(338, 1620, "This is a qualitative nitrate test.", 157, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handArrow(1250, 1835, 1610, 1835, 162, 2.0, { color: "#185a94", width: 3, head: 12 });

    // Scene 5: Nitric Acid: Recall
    handHighlight(2115, 1196, 610, 168.4, 1.8);
    handText(2115, 1154, "Nitric Acid: Recall", 168.4, 2.4, { size: 44, title: true, color: "#185a94" });
    handText(2125, 1265, "Ostwald: NH<sub>3</sub> → NO → NO<sub>2</sub> → HNO<sub>3</sub>.", 172.0, 3.6, { size: 27 });
    handText(2125, 1311, "Dilute acid with Cu gives NO.", 176.8, 3.6, { size: 27 });
    handText(2125, 1357, "Concentrated acid with Cu gives NO<sub>2</sub>.", 181.6, 3.6, { size: 27 });
    handText(2125, 1403, "The brown ring forms at the interface.", 186.4, 3.6, { size: 27 });
    handText(2125, 1449, "HNO<sub>3</sub> is an oxidising acid.", 191.2, 3.6, { size: 27 });
    handBox(2115, 1600, 1370, 155, 197, 2.4, { color: "#1d6f42", width: 2.5 });
    handText(2138, 1620, "HNO<sub>3</sub> is an oxidising acid.", 199, 4.0, { size: 24, color: "#1d6f42", weight: 700 });
    handText(3170, 1815, "→", 204, 1.5, { size: 36, color: "#b8252a", weight: 700 });

  }
});
