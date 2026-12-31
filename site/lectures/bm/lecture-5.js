/*
NARRATION SCRIPT — Unit 10 — Lecture 5: Nucleic Acids — DNA, RNA & Their Functions
Cue 1 (0 s):
Section 10.5 covers nucleic acids, which along with proteins form chromosomes inside the cell nucleus and control heredity. Nucleic acids are long polymers of nucleotides, called polynucleotides, of two types: D N A and R N A. James Watson, Francis Crick, and Maurice Wilkins won the 1962 Nobel Prize for discovering D N A's double helix. Complete hydrolysis yields three parts: a pentose sugar, phosphoric acid, and nitrogenous heterocyclic bases. Notice the sugar difference: D N A contains beta D 2 deoxyribose, missing oxygen at carbon 2, whereas R N A contains beta D ribose. Both D N A and R N A share three bases: adenine, guanine, and cytosine. For the fourth base, D N A has thymine, while R N A has uracil!
Cue 2 (44 s):
Let us build a nucleic acid step by step. Attaching a base to the 1 prime position of the pentose sugar forms a nucleoside; sugar carbons are numbered 1 prime, 2 prime, 3 prime, and so on. Linking phosphoric acid to the 5 prime position of a nucleoside gives a nucleotide. Nucleotides join together via a phosphodiester linkage between the 5 prime and 3 prime carbons of adjacent pentose sugars. The nucleotide sequence is the primary structure. In secondary structure, D N A has two complementary strands wound in a double helix held by hydrogen bonds between specific base pairs: adenine pairs with thymine, and guanine pairs with cytosine. R N A is a single-stranded helix that may fold back on itself, and exists as messenger R N A, ribosomal R N A, and transfer R N A.
Cue 3 (92 s):
Look at the sugars first. RNA contains beta D ribose, which has an OH group on carbon 2 prime. DNA contains beta D 2 deoxyribose, which has only a hydrogen there. A nitrogenous base attached at carbon 1 prime gives a nucleoside, and a phosphate group at carbon 5 prime makes it a nucleotide. Nucleotides join by phosphodiester links between the 5 prime and 3 prime carbons of neighbouring sugars. In DNA, adenine pairs with thymine through two hydrogen bonds, and guanine pairs with cytosine through three.
Cue 4 (132 s):
Nucleic acids perform two vital biological functions: D N A is the chemical basis of heredity, self-duplicating during cell division to pass identical copies to daughter cells, and D N A holds the coded message while R N A molecules synthesise proteins. Har Gobind Khorana shared the 1968 Nobel Prize with Nirenberg and Holley for cracking the genetic code. Also note D N A fingerprinting: unlike physical fingerprints which surgery can alter, a person's D N A base sequence is identical in every cell and unalterable, used in forensics, paternity testing, identifying accident victims, and studying racial evolution. Quick check of Intext 10.6 to 10.8: vitamin C cannot be stored because it is water-soluble and excreted in urine; hydrolysing a thymine D N A nucleotide gives thymine, 2 deoxyribose, and phosphoric acid; and R N A's unequal base ratios prove it is single-stranded!
*/
registerLecture({
title: "Unit 10 — Lecture 5: Nucleic Acids — DNA, RNA & Their Functions",
audioSrc: "",
totalDuration: 175,
camCues: [
{ t: 0, cx: 800, cy: 3400, w: 1120, h: 620, caption: "10.5 Nucleic Acids & 10.5.1 Composition: Watson & Crick (1962), β-D-2-deoxyribose (DNA) vs β-D-ribose (RNA), Bases A, G, C, T vs U." },
{ t: 44, cx: 2650, cy: 3400, w: 1120, h: 620, caption: "10.5.2 Structure: Nucleoside (Base+1' sugar) vs Nucleotide (+5' phosphate), 5'–3' Phosphodiester link, DNA helix (A=T, G≡C), RNA types." },
{ t: 92, cx: 8450, cy: 4640, w: 1250, h: 780, caption: "Ribose vs 2-deoxyribose; base at C1′ = nucleoside, phosphate at C5′ = nucleotide; phosphodiester link; A=T (2 H-bonds), G≡C (3 H-bonds)." },
{ t: 132, cx: 4600, cy: 3400, w: 1120, h: 620, caption: "10.5.3 Functions, Khorana (1968 Nobel), DNA Fingerprinting (forensics, paternity, evolution) + Intext 10.6–10.8." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
handHighlight(430, 3154, 740, 0.3, 0.8, "#fde047");
handText(800, 3128, "10.5 Nucleic Acids & 10.5.1 Composition", 0.2, 2.2, {"size": 44, "title": true, "align": "center"});
handText(280, 3198, "Chromosomes = Proteins + <b>Nucleic acids</b> (DNA &amp; RNA = <b>Polynucleotides</b>)", 3, 5, {"size": 24, "color": "#185a94"});
handText(280, 3248, "Watson, Crick &amp; Wilkins (<b>1962 Nobel</b>): DNA double helix (twisted ladder)", 8.8, 4.8, {"size": 24, "color": "#1d6f42"});
handText(280, 3300, "Complete hydrolysis → (1) Pentose sugar  +  (2) Phosphoric acid  +  (3) Heterocyclic bases", 14.5, 5.4, {"size": 24});
handText(280, 3360, "<b>Sugar Difference:</b> DNA = <b>β-D-2-deoxyribose</b> (no O at C2)  |  RNA = <b>β-D-ribose</b>", 21, 6.2, {"size": 25, "color": "#b8252a"});
handText(280, 3420, "<b>DNA Bases:</b> Adenine (A), Guanine (G), Cytosine (C), <b>Thymine (T)</b>", 28.5, 5.5, {"size": 25, "color": "#185a94"});
handText(280, 3475, "<b>RNA Bases:</b> Adenine (A), Guanine (G), Cytosine (C), <b>Uracil (U)</b>", 35, 5.5, {"size": 25, "color": "#1d6f42"});
handText(280, 3530, "<b>TRAP:</b> Thymine in DNA; Uracil replaces Thymine in RNA!", 41, 2.5, {"size": 25, "color": "#b8252a"});

handHighlight(2270, 3154, 760, 44.3, 0.8, "#fde047");
handText(2650, 3128, "10.5.2 Structure of Nucleic Acids", 44.2, 2, {"size": 44, "title": true, "align": "center"});
handText(2130, 3198, "<b>Nucleoside</b> = Base attached at <b>1'</b> of pentose sugar (numbered 1', 2', 3'...)", 47, 5.5, {"size": 25, "color": "#185a94"});
handText(2130, 3250, "<b>Nucleotide</b> = Nucleoside + Phosphoric acid at <b>5'</b> of sugar", 53.5, 5.2, {"size": 25, "color": "#1d6f42"});
handText(2130, 3305, "<b>Phosphodiester linkage:</b> joins <b>5' and 3'</b> carbons of pentose sugars", 59.8, 5.5, {"size": 25, "color": "#b8252a"});
handText(2130, 3365, "— Sugar — Phosphate — [Sugar(Base) — Phosphate]<sub>n</sub> — Sugar —   (<b>1° sequence</b>)", 66.2, 5.2, {"size": 24});
handText(2130, 3425, "<b>2° DNA:</b> Double helix, <b>complementary</b> strands: <b>A = T</b> (2 H-bonds), <b>G ≡ C</b> (3 H-bonds)", 72.5, 6.5, {"size": 24, "color": "#185a94"});
handText(2130, 3480, "<b>2° RNA:</b> Single-stranded helix (folds back on itself)", 80.2, 4.8, {"size": 25, "color": "#1d6f42"});
handText(2130, 3535, "3 Types of RNA: <b>m-RNA</b> (messenger), <b>r-RNA</b> (ribosomal), <b>t-RNA</b> (transfer)", 86, 5, {"size": 25});

handText(7700, 4285, "<b>Sugar, nucleoside, nucleotide</b>", 92.3, 2, {"size": 30, "color": "#185a94", "weight": 400});
handLine(8130, 4566, 8192, 4596, 95, 0.42, {"color": "#185a94", "width": 3});
handLine(8192, 4596, 8170, 4636, 95.4, 0.42, {"color": "#185a94", "width": 3});
handLine(8170, 4636, 8090, 4636, 95.7, 0.42, {"color": "#185a94", "width": 5.5});
handLine(8090, 4636, 8068, 4596, 96, 0.42, {"color": "#185a94", "width": 3});
handLine(8068, 4596, 8130, 4566, 96.4, 0.42, {"color": "#185a94", "width": 3});
handText(8130, 4549, "O", 96.8, 0.4, {"size": 24, "color": "#185a94", "weight": 700, "align": "center"});
handLine(8192, 4596, 8202, 4550, 97.6, 0.3, {"color": "#1e2430", "width": 2.6});
handText(8202, 4522, "Base", 97.8, 0.4, {"size": 22, "color": "#1d6f42", "weight": 600, "align": "center"});
handLine(8170, 4636, 8170, 4670, 98, 0.3, {"color": "#1e2430", "width": 2.6});
handText(8170, 4671, "OH", 98.2, 0.4, {"size": 22, "color": "#b8252a", "weight": 600, "align": "center"});
handLine(8090, 4636, 8090, 4670, 98.3, 0.3, {"color": "#1e2430", "width": 2.6});
handText(8090, 4671, "OH", 98.5, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handLine(8068, 4596, 8068, 4550, 98.7, 0.3, {"color": "#1e2430", "width": 2.6});
handText(8068, 4522, "HOCH<sub>2</sub>", 98.9, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handLine(8760, 4566, 8822, 4596, 100, 0.42, {"color": "#185a94", "width": 3});
handLine(8822, 4596, 8800, 4636, 100.3, 0.42, {"color": "#185a94", "width": 3});
handLine(8800, 4636, 8720, 4636, 100.7, 0.42, {"color": "#185a94", "width": 5.5});
handLine(8720, 4636, 8698, 4596, 101.1, 0.42, {"color": "#185a94", "width": 3});
handLine(8698, 4596, 8760, 4566, 101.4, 0.42, {"color": "#185a94", "width": 3});
handText(8760, 4549, "O", 101.8, 0.4, {"size": 24, "color": "#185a94", "weight": 700, "align": "center"});
handLine(8822, 4596, 8832, 4550, 102.6, 0.3, {"color": "#1e2430", "width": 2.6});
handText(8832, 4522, "Base", 102.8, 0.4, {"size": 22, "color": "#1d6f42", "weight": 600, "align": "center"});
handLine(8800, 4636, 8800, 4670, 102.9, 0.3, {"color": "#1e2430", "width": 2.6});
handText(8800, 4671, "H", 103.2, 0.4, {"size": 22, "color": "#b8252a", "weight": 600, "align": "center"});
handLine(8720, 4636, 8720, 4670, 103.3, 0.3, {"color": "#1e2430", "width": 2.6});
handText(8720, 4671, "OH", 103.6, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handLine(8698, 4596, 8698, 4550, 103.7, 0.3, {"color": "#1e2430", "width": 2.6});
handText(8698, 4522, "HOCH<sub>2</sub>", 103.9, 0.4, {"size": 22, "color": "#1e2430", "weight": 600, "align": "center"});
handText(8130, 4707, "β-D-ribose (RNA): 2′–OH", 100, 1, {"size": 21, "color": "#1e2430", "weight": 700, "align": "center"});
handText(8760, 4707, "β-D-2-deoxyribose (DNA): 2′–H", 105, 1, {"size": 21, "color": "#1e2430", "weight": 700, "align": "center"});
handText(7700, 4760, "Base at C1′ → <b>nucleoside</b>;  + phosphate at C5′ → <b>nucleotide</b>", 109, 5, {"size": 23, "color": "#1d6f42", "weight": 400});
handText(7700, 4806, "Chain: C3′–O–P(=O)(O<sup>–</sup>)–O–C5′  = <b>phosphodiester link</b>", 115, 5, {"size": 23, "color": "#185a94", "weight": 400});
handText(8100, 4874, "A", 122, 0.3, {"size": 26, "color": "#185a94", "weight": 700, "align": "center"});
handDoubleLine(8125, 4890, 8195, 4890, 122.3, 0.5, {"color": "#1e2430", "width": 2.4});
handText(8220, 4874, "T", 122.9, 0.3, {"size": 26, "color": "#185a94", "weight": 700, "align": "center"});
handText(8250, 4876, "2 H-bonds", 123.2, 1.2, {"size": 21, "color": "#1e2430", "weight": 400});
handText(8700, 4874, "G", 125, 0.3, {"size": 26, "color": "#185a94", "weight": 700, "align": "center"});
handLine(8725, 4883, 8795, 4883, 125.3, 0.3, {"color": "#1e2430", "width": 2.2});
handLine(8725, 4890, 8795, 4890, 125.5, 0.3, {"color": "#1e2430", "width": 2.2});
handLine(8725, 4897, 8795, 4897, 125.7, 0.3, {"color": "#1e2430", "width": 2.2});
handText(8820, 4874, "C", 126.2, 0.3, {"size": 26, "color": "#185a94", "weight": 700, "align": "center"});
handText(8850, 4876, "3 H-bonds (schematic)", 126.5, 1.8, {"size": 21, "color": "#1e2430", "weight": 400});

handHighlight(4220, 3154, 760, 132.3, 0.8, "#fde047");
handText(4600, 3128, "10.5.3 Functions & Intext 10.6–10.8", 132.2, 2, {"size": 44, "title": true, "align": "center"});
handText(4080, 3198, "<b>Functions:</b> (1) Heredity &amp; self-duplication of DNA   (2) Protein synthesis (DNA code → RNA)", 135, 5.5, {"size": 24, "color": "#185a94"});
handText(4080, 3250, "<b>Har Gobind Khorana</b> (<b>1968 Nobel</b> with Nirenberg &amp; Holley): cracked genetic code", 141.5, 5.2, {"size": 24, "color": "#1d6f42"});
handText(4080, 3305, "<b>DNA Fingerprinting:</b> Same in every cell, unalterable (forensics, paternity, evolution)", 147.5, 5.5, {"size": 24});
handBox(4080, 3370, 1040, 200, 153.8, 1, {"color": "#b8252a", "width": 2});
handText(4100, 3388, "<b>Intext 10.6:</b> Why is Vit C not stored? Water-soluble, readily excreted in urine!", 155.2, 5, {"size": 24});
handText(4100, 3440, "<b>Intext 10.7:</b> Hydrolysis of thymine DNA nucleotide → Thymine + 2-deoxyribose + H<sub>3</sub>PO<sub>4</sub>", 161, 5.2, {"size": 24, "color": "#1d6f42"});
handText(4100, 3492, "<b>Intext 10.8:</b> No base ratio in RNA → proves RNA is <b>single-stranded</b>!", 167, 4.2, {"size": 24, "color": "#b8252a"});

}
});
