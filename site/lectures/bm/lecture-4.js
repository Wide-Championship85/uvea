/*
NARRATION SCRIPT — Unit 10 — Lecture 4: Denaturation, Enzymes & Vitamins
Cue 1 (0 s):
A protein in a biological system with a unique 3D shape and activity is a native protein. Changing temperature or pH breaks hydrogen bonds, uncoils helices, unfolds globules, and destroys biological activity; this is denaturation. Crucially, denaturation destroys secondary and tertiary structures, while primary structure stays intact! Examples are boiling egg white, where water gets absorbed into coagulated protein, and curdling of milk by bacterial lactic acid. This also answers Intext 10.4 and 10.5: amino acids melt higher and dissolve better than halo acids due to salt-like zwitter ions. Section 10.3 covers enzymes, biocatalysts that are almost all globular proteins, highly specific, and named with ending ase after their substrate, like maltase, or reaction, like oxidoreductase. Enzymes lower activation energy: sucrose hydrolysis drops from 6.22 kilojoules per mole with acid to 2.15 with sucrase!
Cue 2 (46 s):
Section 10.4 covers vitamins, organic compounds needed in small amounts in the diet whose deficiency causes specific diseases. Most cannot be made by our body, though plants make nearly all and gut bacteria make some. Taking excess vitamin pills without a doctor is harmful. The word comes from vital plus amine; the letter e was dropped later because most lacked amino groups. Vitamins fall into two classes by solubility. Fat-soluble vitamins A, D, E, and K dissolve in fats and oils, not water, and are stored in liver and adipose tissue. Water-soluble vitamins are the B group and vitamin C; they are readily excreted in urine and must be eaten regularly because they cannot be stored in the body. Big exam exception: vitamin B 12 is water-soluble yet CAN be stored in the body!
Cue 3 (88 s):
Let us lock in Table 10.3 on vitamin sources and deficiency diseases, a favourite exam topic. Vitamin A from fish liver oil, carrots, butter, and milk: deficiency causes xerophthalmia, hardening of the cornea, and night blindness. Vitamin B 1, thiamine, from yeast, milk, green vegetables, and cereals: deficiency causes beri beri. Vitamin B 2, riboflavin, from milk, eggwhite, liver, and kidney: causes cheilosis, fissuring at mouth corners and lips, plus digestive disorders and burning skin. Vitamin B 6, pyridoxine, from yeast, milk, egg yolk, cereals, and grams: causes convulsions. Vitamin B 12 from meat, fish, egg, and curd: causes pernicious anaemia, R B Cs deficient in haemoglobin. Vitamin C, ascorbic acid, from citrus fruits and amla: causes scurvy. Vitamin D from sunlight, fish, and egg yolk: causes rickets in children and osteomalacia in adults. Vitamin E from vegetable oils causes R B C fragility and muscle weakness. Vitamin K from green leafy vegetables increases blood clotting time!
*/
registerLecture({
title: "Unit 10 — Lecture 4: Denaturation, Enzymes & Vitamins",
audioSrc: "",
totalDuration: 139,
camCues: [
{ t: 0, cx: 4600, cy: 2400, w: 1120, h: 620, caption: "10.2.4 Denaturation (destroys 2° & 3°, 1° intact; egg white, curdling milk), Intext 10.4–10.5, & 10.3 Enzymes (lower Ea: 6.22 → 2.15 kJ/mol)." },
{ t: 46, cx: 6550, cy: 2400, w: 1120, h: 620, caption: "10.4 Vitamins: Vital+amine history, Fat-soluble (A, D, E, K in liver/adipose) vs Water-soluble (B, C; Trap: B₁₂ IS stored!)." },
{ t: 88, cx: 8500, cy: 2400, w: 1120, h: 620, caption: "Table 10.3 Vitamins, Sources & Deficiency Diseases (A, B₁, B₂, B₆, B₁₂, C, D, E, K)." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
handHighlight(4220, 2154, 760, 0.3, 0.8, "#fde047");
handText(4600, 2128, "10.2.4 Denaturation & 10.3 Enzymes", 0.2, 2.2, {"size": 44, "title": true, "align": "center"});
handText(4080, 2198, "<b>Denaturation:</b> Temp or pH change breaks H-bonds → unfolds &amp; loses biological activity", 3, 5.8, {"size": 24, "color": "#185a94"});
handText(4080, 2252, "<b>TRAP: 2° &amp; 3° structures destroyed, 1° structure INTACT!</b> (Boiled egg, curdled milk)", 9.8, 6, {"size": 25, "color": "#b8252a"});
handText(4080, 2308, "<b>Intext 10.4 &amp; 10.5:</b> Zwitter ion → high m.p./solubility; boiled egg water trapped via H-bonds", 16.8, 5.8, {"size": 24});
handText(4080, 2365, "<b>10.3 Enzymes:</b> Biocatalysts, almost all <b>globular proteins</b>, specific, end in <b>-ase</b>", 23.5, 5.5, {"size": 25, "color": "#185a94"});
handText(4080, 2418, "Maltose —(<b>Maltase</b>)→ 2 Glucose   |   Redox enzymes = <b>Oxidoreductase</b>", 29.8, 5, {"size": 24});
handText(4080, 2475, "<b>10.3.1 Action:</b> Lowers activation energy E<sub>a</sub>:", 35.5, 3.8, {"size": 25, "color": "#1d6f42"});
handText(4100, 2528, "Sucrose hydrolysis E<sub>a</sub>: Acid = <b>6.22 kJ mol<sup>−1</sup></b>  →  Sucrase enzyme = <b>2.15 kJ mol<sup>−1</sup></b>!", 39.8, 5.2, {"size": 25, "color": "#1d6f42"});

handHighlight(6170, 2154, 760, 46.3, 0.8, "#fde047");
handText(6550, 2128, "10.4 Vitamins & Classification", 46.2, 2, {"size": 44, "title": true, "align": "center"});
handText(6030, 2200, "Organic compounds needed in small diet amounts; plants make most, gut bacteria make some", 49, 5.5, {"size": 24});
handText(6030, 2255, "Excess vitamins are harmful! Coined <b>vital + amine</b> (dropped 'e' → vitamin)", 55.5, 5.2, {"size": 24, "color": "#185a94"});
handBox(6030, 2315, 500, 175, 61.5, 1, {"color": "#1d6f42", "width": 2.5});
handText(6280, 2335, "<b>Fat-Soluble: A, D, E, K</b>", 63, 2.8, {"size": 28, "color": "#1d6f42", "align": "center"});
handText(6280, 2390, "Insoluble in water;", 66.2, 2.4, {"size": 24, "align": "center"});
handText(6280, 2435, "Stored in liver &amp; adipose tissue", 69, 2.8, {"size": 24, "align": "center"});
handBox(6565, 2315, 505, 175, 72.5, 1, {"color": "#185a94", "width": 2.5});
handText(6817, 2335, "<b>Water-Soluble: B group &amp; C</b>", 74, 2.8, {"size": 28, "color": "#185a94", "align": "center"});
handText(6817, 2390, "Excreted in urine; needed daily", 77.2, 2.8, {"size": 24, "align": "center"});
handText(6817, 2435, "Cannot be stored in body*", 80.2, 2.4, {"size": 24, "align": "center"});
handText(6550, 2525, "<b>BIG TRAP:</b> Water-soluble vitamins aren't stored — <b>EXCEPT Vitamin B<sub>12</sub></b>!", 83.2, 4, {"size": 26, "color": "#b8252a", "align": "center"});

handHighlight(8130, 2154, 740, 88.3, 0.8, "#fde047");
handText(8500, 2128, "Table 10.3: Vitamins & Deficiency Diseases", 88.2, 2.2, {"size": 44, "title": true, "align": "center"});
handText(7980, 2195, "1. <b>Vit A</b> (fish oil, carrots, milk) → <b>Xerophthalmia</b> (hard cornea), <b>Night blindness</b>", 91, 5.2, {"size": 24});
handText(7980, 2245, "2. <b>Vit B<sub>1</sub> (Thiamine)</b> (yeast, milk, cereals) → <b>Beri beri</b> (retarded growth)", 97, 4.8, {"size": 24, "color": "#185a94"});
handText(7980, 2295, "3. <b>Vit B<sub>2</sub> (Riboflavin)</b> (milk, eggwhite, liver) → <b>Cheilosis</b> (mouth/lip fissures)", 102.5, 5, {"size": 24});
handText(7980, 2345, "4. <b>Vit B<sub>6</sub> (Pyridoxine)</b> (yeast, egg yolk, grams) → <b>Convulsions</b>", 108.2, 4.5, {"size": 24, "color": "#185a94"});
handText(7980, 2395, "5. <b>Vit B<sub>12</sub></b> (meat, fish, egg, curd) → <b>Pernicious anaemia</b> (RBC low Hb)", 113.5, 5, {"size": 24, "color": "#b8252a"});
handText(7980, 2445, "6. <b>Vit C (Ascorbic acid)</b> (citrus, amla) → <b>Scurvy</b> (bleeding gums)", 119.2, 4.5, {"size": 24, "color": "#1d6f42"});
handText(7980, 2495, "7. <b>Vit D</b> (sunlight, egg yolk) → <b>Rickets</b> (children) &amp; <b>Osteomalacia</b> (adults)", 124.5, 4.8, {"size": 24});
handText(7980, 2545, "8. <b>Vit E</b> (veg oils) → RBC fragility   |   9. <b>Vit K</b> (leafy veg) → <b>Slow blood clotting!</b>", 130, 5, {"size": 24, "color": "#b8252a"});

}
});
