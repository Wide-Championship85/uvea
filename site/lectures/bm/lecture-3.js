/*
NARRATION SCRIPT — Unit 10 — Lecture 3: Proteins — Amino Acids, Peptide Bond & Protein Structure
Cue 1 (0 s):
Section 10.2 introduces proteins, the most abundant biomolecules of living systems, from milk, cheese, pulses, peanuts, fish, and meat. The word protein comes from Greek proteios, meaning primary. All proteins are polymers of alpha amino acids, which contain amino N H 2 and carboxyl C O O H groups. Glycine is named from glykos meaning sweet, and tyrosine from tyros meaning cheese. Amino acids are acidic if carboxyl groups outnumber amino groups, like aspartic and glutamic acids; basic if amino groups outnumber carboxyl, like lysine, arginine, and histidine; and neutral if equal. Ten non-essential amino acids can be made in the body, while ten essential ones must come from diet: valine, leucine, isoleucine, arginine, lysine, threonine, methionine, phenylalanine, tryptophan, and histidine. Also note proline has a cyclic secondary amine structure.
Cue 2 (48 s):
Table 10.2 lists the twenty common natural amino acids with their side chains, three-letter symbols and one-letter symbols. The ten essential ones, marked with an asterisk, are valine, leucine, isoleucine, arginine, lysine, threonine, methionine, phenylalanine, tryptophan and histidine. Glycine is the simplest, with R equal to H, and it is the only achiral one. Remember proline too: its side chain closes back onto the nitrogen to make a ring.
Cue 3 (96 s):
Amino acids are colourless, crystalline, water-soluble, high-melting solids that behave like salts because in aqueous solution, C O O H loses a proton and N H 2 accepts it to form a dipolar zwitter ion. In zwitter ionic form, they are amphoteric, reacting with both acids and bases. Exam trap: except glycine, all natural alpha amino acids are optically active, and most have L configuration with N H 2 on the left! In proteins, amino acids join by a peptide linkage, C O N H, formed by eliminating water between C O O H and N H 2, such as glycylalanine. More than ten amino acids form a polypeptide. Usually over 100 residues with mass above 10,000 u is called a protein, but watch the exception: insulin has only 51 amino acids yet is a protein due to its well-defined conformation!
Cue 4 (144 s):
Here is the general structure of an alpha amino acid: an amino group, a carboxyl group, a hydrogen and a side chain R, all on the alpha carbon. In solution the carboxyl group gives its proton to the amino group, forming the dipolar zwitter ion, N H 3 plus and C O O minus. Two amino acids join when the carboxyl group of one reacts with the amino group of the next, with loss of water. The new C O N H link is the peptide bond; here glycine and alanine make glycylalanine.
Cue 5 (187 s):
By molecular shape, fibrous proteins have parallel chains held by hydrogen and disulphide bonds, are fibre-like, and are insoluble in water, like keratin in hair, wool, and silk, and myosin in muscles. Globular proteins coil into spheres and are usually water-soluble, like insulin and albumins. Protein structure has four levels. Primary structure is the specific amino acid sequence; changing it creates a new protein. Secondary structure is regular backbone folding by hydrogen bonding between C double-bond O and N H: alpha helix twists into a right-handed screw with intramolecular hydrogen bonds, while beta pleated sheet stretches chains side-by-side with intermolecular hydrogen bonds. Tertiary structure is overall folding into fibrous or globular shapes, stabilised by hydrogen bonds, disulphide linkages, van der Waals, and electrostatic forces. Quaternary structure is the arrangement of two or more polypeptide subunits, as in haemoglobin.
*/
registerLecture({
title: "Unit 10 — Lecture 3: Proteins — Amino Acids, Peptide Bond & Protein Structure",
audioSrc: "",
totalDuration: 238,
camCues: [
{ t: 0, cx: 8500, cy: 1400, w: 1120, h: 620, caption: "10.2 Proteins & 10.2.1 Amino Acids: Acidic/Basic/Neutral, Glycine & Tyrosine origins, 10 Essential vs Non-essential, Proline." },
{ t: 48, cx: 4800, cy: 4590, w: 1200, h: 700, caption: "Table 10.2: the 20 natural α-amino acids with 3-letter and 1-letter symbols and side chains; the ten starred amino acids are essential." },
{ t: 96, cx: 800, cy: 2400, w: 1120, h: 620, caption: "Zwitter ion (amphoteric salt), Glycine achiral trap, L-amino acids, Peptide bond (–CO–NH–), Polypeptide vs Protein (Insulin = 51 AA!)." },
{ t: 144, cx: 6550, cy: 4640, w: 1250, h: 780, caption: "α-amino acid and zwitter ion; peptide bond (–CO–NH–) formed with loss of water, e.g. glycylalanine." },
{ t: 187, cx: 2650, cy: 2400, w: 1120, h: 620, caption: "Fibrous (insoluble) vs Globular (soluble) proteins + 4 Structural Levels (1° sequence, 2° α-helix/β-sheet, 3° folding, 4° subunits)." }
],
build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
handHighlight(8130, 1154, 740, 0.3, 0.8, "#fde047");
handText(8500, 1128, "10.2 Proteins & 10.2.1 Amino Acids", 0.2, 2, {"size": 44, "title": true, "align": "center"});
handText(7980, 1198, "Greek <b>proteios</b> = primary; polymers of <b>α-amino acids</b> (R–CH(NH<sub>2</sub>)–COOH)", 3, 5.2, {"size": 24, "color": "#185a94"});
handText(7980, 1250, "Glycine (<i>glykos</i> = sweet, R=H)  |  Tyrosine (<i>tyros</i> = cheese)  |  <b>Proline</b>: cyclic", 9, 5.4, {"size": 24});
handText(7980, 1305, "<b>Acidic</b> (COOH &gt; NH<sub>2</sub>): Asp, Glu   |   <b>Basic</b> (NH<sub>2</sub> &gt; COOH): Lys, Arg, His", 15.2, 5.6, {"size": 24, "color": "#1d6f42"});
handText(7980, 1360, "<b>Neutral</b> (equal): Gly, Ala, Val, Leu, Ile, Ser, Thr, Cys, Met, Phe, Tyr, Trp, Gln, Asn, Pro", 21.5, 5.2, {"size": 24});
handText(7980, 1418, "<b>10 Essential</b> (need in diet): <b>Val, Leu, Ile, Arg, Lys, Thr, Met, Phe, Trp, His</b>", 27.5, 6.5, {"size": 24, "color": "#b8252a"});
handText(7980, 1475, "<b>Mnemonic:</b> <i>PVT TIM HALL</i> (Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys!)", 35, 6, {"size": 25, "color": "#b8252a"});
handText(7980, 1530, "10 Non-essential: synthesised in body (Gly, Ala, Glu, Asp, Gln, Asn, Ser, Cys, Tyr, Pro)", 41.8, 4.5, {"size": 24});

handHighlight(4330, 4290, 940, 48.3, 0.8, "#fde047");
handText(4800, 4262, "Table 10.2: the 20 natural amino acids", 48.2, 2, {"size": 40, "title": true, "align": "center"});
handText(4235, 4340, "<b>Name · 3-letter · 1-letter · side chain R</b>   (* = essential)", 50.5, 3, {"size": 22, "color": "#185a94"});
handText(4235, 4392, "<b style=\"color:#1e2430\">Glycine</b> · Gly · <b>G</b> · –H", 53, 1.8, {"size": 20});
handText(4235, 4432, "<b style=\"color:#1e2430\">Alanine</b> · Ala · <b>A</b> · –CH<sub>3</sub>", 55, 1.8, {"size": 20});
handText(4235, 4472, "<b style=\"color:#b8252a\">Valine*</b> · Val · <b>V</b> · –CH(CH<sub>3</sub>)<sub>2</sub>", 57, 1.8, {"size": 20});
handText(4235, 4512, "<b style=\"color:#b8252a\">Leucine*</b> · Leu · <b>L</b> · –CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>", 59, 1.8, {"size": 20});
handText(4235, 4552, "<b style=\"color:#b8252a\">Isoleucine*</b> · Ile · <b>I</b> · –CH(CH<sub>3</sub>)CH<sub>2</sub>CH<sub>3</sub>", 61, 1.8, {"size": 20});
handText(4235, 4592, "<b style=\"color:#b8252a\">Arginine*</b> · Arg · <b>R</b> · –(CH<sub>2</sub>)<sub>3</sub>NH–C(=NH)NH<sub>2</sub>", 63, 1.8, {"size": 20});
handText(4235, 4632, "<b style=\"color:#b8252a\">Lysine*</b> · Lys · <b>K</b> · –(CH<sub>2</sub>)<sub>4</sub>NH<sub>2</sub>", 65, 1.8, {"size": 20});
handText(4235, 4672, "<b style=\"color:#1e2430\">Glutamic acid</b> · Glu · <b>E</b> · –CH<sub>2</sub>CH<sub>2</sub>COOH", 67, 1.8, {"size": 20});
handText(4235, 4712, "<b style=\"color:#1e2430\">Aspartic acid</b> · Asp · <b>D</b> · –CH<sub>2</sub>COOH", 69, 1.8, {"size": 20});
handText(4235, 4752, "<b style=\"color:#1e2430\">Glutamine</b> · Gln · <b>Q</b> · –CH<sub>2</sub>CH<sub>2</sub>CONH<sub>2</sub>", 71, 1.8, {"size": 20});
handText(4845, 4392, "<b style=\"color:#1e2430\">Asparagine</b> · Asn · <b>N</b> · –CH<sub>2</sub>CONH<sub>2</sub>", 73, 1.8, {"size": 20});
handText(4845, 4432, "<b style=\"color:#b8252a\">Threonine*</b> · Thr · <b>T</b> · –CH(OH)CH<sub>3</sub>", 75, 1.8, {"size": 20});
handText(4845, 4472, "<b style=\"color:#1e2430\">Serine</b> · Ser · <b>S</b> · –CH<sub>2</sub>OH", 77, 1.8, {"size": 20});
handText(4845, 4512, "<b style=\"color:#1e2430\">Cysteine</b> · Cys · <b>C</b> · –CH<sub>2</sub>SH", 79, 1.8, {"size": 20});
handText(4845, 4552, "<b style=\"color:#b8252a\">Methionine*</b> · Met · <b>M</b> · –CH<sub>2</sub>CH<sub>2</sub>SCH<sub>3</sub>", 81, 1.8, {"size": 20});
handText(4845, 4592, "<b style=\"color:#b8252a\">Phenylalanine*</b> · Phe · <b>F</b> · –CH<sub>2</sub>C<sub>6</sub>H<sub>5</sub>", 83, 1.8, {"size": 20});
handText(4845, 4632, "<b style=\"color:#1e2430\">Tyrosine</b> · Tyr · <b>Y</b> · –CH<sub>2</sub>–C<sub>6</sub>H<sub>4</sub>–OH (para)", 85, 1.8, {"size": 20});
handText(4845, 4672, "<b style=\"color:#b8252a\">Tryptophan*</b> · Trp · <b>W</b> · –CH<sub>2</sub>–(indol-3-yl)", 87, 1.8, {"size": 20});
handText(4845, 4712, "<b style=\"color:#b8252a\">Histidine*</b> · His · <b>H</b> · –CH<sub>2</sub>–(imidazol-4-yl)", 89, 1.8, {"size": 20});
handText(4845, 4752, "<b style=\"color:#1e2430\">Proline</b> · Pro · <b>P</b> · ring: N joined to the side chain", 91, 1.8, {"size": 20});
handText(4235, 4810, "<b>Essential (*):</b> Val, Leu, Ile, Arg, Lys, Thr, Met, Phe, Trp, His   |   Glycine: R = H, the only achiral one", 94, 4, {"size": 21, "color": "#b8252a"});

handHighlight(430, 2154, 740, 96.3, 0.8, "#fde047");
handText(800, 2128, "Zwitter Ion, Chirality & Peptide Bond", 96.2, 2.2, {"size": 44, "title": true, "align": "center"});
handText(280, 2200, "Salt-like solids (water-soluble, high m.p.) → <b>Zwitter ion</b>: R–CH(NH<sub>3</sub><sup>+</sup>)–COO<sup>−</sup>", 99, 5.8, {"size": 25, "color": "#185a94"});
handText(280, 2255, "<b>Amphoteric:</b> reacts with both acids & bases!", 105.5, 4.2, {"size": 25, "color": "#1d6f42"});
handText(280, 2310, "<b>TRAP 1:</b> Except <b>Glycine</b> (achiral), all natural α-AA are optically active (mostly <b>L-form</b>)", 110.5, 6.2, {"size": 24, "color": "#b8252a"});
handText(280, 2365, "<b>Peptide linkage:</b> –CO–NH– amide bond (–H<sub>2</sub>O), e.g., Gly + Ala → Glycylalanine (dipeptide)", 117.8, 6.2, {"size": 24});
handText(280, 2420, "Tripeptide = 3 AA (2 peptide bonds); &gt;10 AA = <b>Polypeptide</b>", 125, 5, {"size": 24, "color": "#185a94"});
handText(280, 2475, "Usually &gt;100 AA &amp; mass &gt;10,000 u = <b>Protein</b>", 131, 4.5, {"size": 24});
handText(280, 2530, "<b>TRAP 2: Insulin</b> has only <b>51</b> amino acids, yet is a protein (defined conformation)!", 136.5, 5.8, {"size": 25, "color": "#b8252a"});

handText(6088, 4485, "H<sub>2</sub>N", 147, 0.5, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6134, 4500, 6186, 4500, 147.3, 0.3, {"color": "#1e2430", "width": 2.8});
handText(6200, 4484, "C", 147.5, 0.3, {"size": 26, "color": "#185a94", "weight": 700, "align": "center"});
handLine(6214, 4500, 6262, 4500, 147.7, 0.3, {"color": "#1e2430", "width": 2.8});
handText(6318, 4485, "COOH", 147.9, 0.5, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6200, 4486, 6200, 4450, 148.2, 0.3, {"color": "#1e2430", "width": 2.8});
handText(6200, 4419, "H", 148.4, 0.3, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6200, 4514, 6200, 4550, 148.5, 0.3, {"color": "#1e2430", "width": 2.8});
handText(6200, 4553, "R", 148.7, 0.3, {"size": 24, "color": "#b8252a", "weight": 700, "align": "center"});
handText(6480, 4475, "⇌", 150, 0.5, {"size": 40, "color": "#1e2430", "weight": 500, "align": "center"});
handText(6668, 4485, "H<sub>3</sub>N<sup>+</sup>", 150.8, 0.5, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6714, 4500, 6766, 4500, 151.1, 0.3, {"color": "#1e2430", "width": 2.8});
handText(6780, 4484, "C", 151.3, 0.3, {"size": 26, "color": "#185a94", "weight": 700, "align": "center"});
handLine(6794, 4500, 6842, 4500, 151.5, 0.3, {"color": "#1e2430", "width": 2.8});
handText(6898, 4485, "COO<sup>–</sup>", 151.7, 0.5, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6780, 4486, 6780, 4450, 152, 0.3, {"color": "#1e2430", "width": 2.8});
handText(6780, 4419, "H", 152.2, 0.3, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6780, 4514, 6780, 4550, 152.3, 0.3, {"color": "#1e2430", "width": 2.8});
handText(6780, 4553, "R", 152.5, 0.3, {"size": 24, "color": "#b8252a", "weight": 700, "align": "center"});
handText(6200, 4596, "α-amino acid", 152.5, 0.8, {"size": 22, "color": "#1d6f42", "weight": 700, "align": "center"});
handText(6780, 4596, "zwitter ion (dipolar ion)", 153, 0.8, {"size": 22, "color": "#1d6f42", "weight": 700, "align": "center"});
handText(5990, 4340, "<b>Amino acid ⇌ zwitter ion</b>", 144.3, 2, {"size": 28, "color": "#185a94", "weight": 400});
handText(5990, 4658, "<b>Peptide bond:</b> –COOH + H<sub>2</sub>N– → –CO–NH– + H<sub>2</sub>O   (glycine + alanine → glycylalanine)", 160, 6, {"size": 22, "color": "#185a94", "weight": 400});
handText(6050, 4775, "H<sub>2</sub>N", 164, 0.4, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6084, 4790, 6130, 4790, 164.3, 0.25, {"color": "#1e2430", "width": 2.8});
handText(6160, 4775, "CH<sub>2</sub>", 164.4, 0.4, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6194, 4790, 6256, 4790, 164.8, 0.25, {"color": "#1e2430", "width": 2.8});
handText(6270, 4775, "C", 165, 0.3, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handDoubleLine(6270, 4776, 6270, 4742, 165.3, 0.4, {"color": "#1e2430", "width": 2.4});
handText(6270, 4711, "O", 165.7, 0.3, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6284, 4790, 6354, 4790, 166, 0.25, {"color": "#1e2430", "width": 2.8});
handText(6380, 4775, "NH", 166.3, 0.4, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6408, 4790, 6476, 4790, 166.8, 0.25, {"color": "#1e2430", "width": 2.8});
handText(6490, 4775, "CH", 167.1, 0.4, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6490, 4804, 6490, 4836, 167.5, 0.25, {"color": "#1e2430", "width": 2.8});
handText(6490, 4837, "CH<sub>3</sub>", 167.8, 0.4, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handLine(6516, 4790, 6564, 4790, 168, 0.25, {"color": "#1e2430", "width": 2.8});
handText(6610, 4775, "COOH", 168.4, 0.4, {"size": 24, "color": "#1e2430", "weight": 700, "align": "center"});
handBox(6240, 4706, 188, 118, 169.5, 1.2, {"color": "#b8252a", "width": 3});
handText(6330, 4866, "peptide bond –CO–NH–", 171, 1, {"size": 22, "color": "#b8252a", "weight": 700, "align": "center"});

handHighlight(2270, 2154, 760, 187.3, 0.8, "#fde047");
handText(2650, 2128, "Shape & 4 Levels of Protein Structure", 187.2, 2.2, {"size": 44, "title": true, "align": "center"});
handText(2130, 2198, "<b>Fibrous</b> (parallel chains, H &amp; S–S bonds, <b>insoluble</b>): keratin (hair/wool/silk), myosin", 190, 5.8, {"size": 24, "color": "#185a94"});
handText(2130, 2250, "<b>Globular</b> (coiled spherical, <b>water-soluble</b>): insulin, albumins", 196.8, 5, {"size": 24, "color": "#1d6f42"});
handText(2130, 2305, "<b>1° Primary:</b> Exact amino acid sequence (change sequence → new protein!)", 202.8, 5.2, {"size": 25});
handText(2130, 2360, "<b>2° Secondary:</b> Peptide backbone H-bonds (&gt;C=O ··· H–N&lt;):", 209, 4.5, {"size": 25, "color": "#185a94"});
handText(2150, 2410, "• <b>α-Helix:</b> right-handed screw (intramolecular)   |   • <b>β-Pleated sheet:</b> intermolecular", 214.2, 6.2, {"size": 24});
handText(2130, 2468, "<b>3° Tertiary:</b> Overall folding; stabilised by <b>H-bonds, S–S, van der Waals, electrostatic</b>", 221.5, 6, {"size": 24, "color": "#1d6f42"});
handText(2130, 2522, "<b>4° Quaternary:</b> Spatial arrangement of 2+ polypeptide <b>sub-units</b> (e.g., Haemoglobin)", 228.5, 5, {"size": 24, "color": "#b8252a"});

}
});
