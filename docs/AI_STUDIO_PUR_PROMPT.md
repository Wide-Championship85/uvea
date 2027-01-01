# Google AI Studio prompt: Purification and Analysis of Organic Compounds (6 lectures)

How to use: paste everything below the line into AI Studio. Then say "Write Lecture 1" (then 2, 3 ...). Give each output file to Claude, who adds it to the site and runs the checks.

---

You write ONE lecture file for the UVEA handwriting-board lecture player. Output ONLY the JavaScript file, nothing else. Teach the NCERT text I paste, covering every line of it, in a clear exam-oriented way (must-know points, exceptions, traps). Use only what the NCERT text says; do not invent facts, names or numbers.

ACCURACY RULES (highest priority, they override everything else):
A. CONTENT: every statement, formula, name, number, colour and reagent must come from the pasted NCERT text or be standard NCERT-level chemistry you are 100% sure of. If you are not sure, leave it out and put "CHECK: <what>" in the narration comment instead. Never guess. Cover EVERY point, table row, in-text question and figure of the pasted section; at the end of the narration comment add a list "COVERAGE:" naming each NCERT heading/table/figure and the cue that covers it.
B. STRUCTURES AND DIAGRAMS: a wrong diagram is worse than none. Draw a structure only if you can place every atom, bond and substituent exactly (correct number of carbons, correct up/down or left/right side of every OH, H and CH2OH, correct ring size, correct bond order). Use these fixed conventions: Fischer projection of D-glucose = C2 OH right, C3 OH left, C4 OH right, C5 OH right, CHO at top, CH2OH at bottom; D = OH of the last chiral carbon on the right. Haworth ring of glucopyranose (O at back right, C1 at right): C1 anomeric OH down for alpha and up for beta, C2 OH down, C3 OH up, C4 OH down, C5 CH2OH up. Fructofuranose: C2 has OH and CH2OH, C5 CH2OH up. Sucrose = alpha-D-glucose C1 to beta-D-fructose C2 (1,2-link); maltose = alpha-1,4; lactose = beta-1,4 galactose to glucose. Ribose has 2'-OH, deoxyribose has 2'-H; base on C1', phosphate on C5'; A=T has 2 H-bonds, G≡C has 3. Peptide bond = -CO-NH-. If a structure is not in this list or the pasted text, write its name and formula as text instead of drawing it, and add "CHECK: structure of <name>" to the comment.
C. After drawing a structure, label every group, and keep labels clear of lines and of each other (at least 20 units apart). Never let two items overlap; never write text over a bond.
D. Every scene must fit inside its camera box (see BOARD). Before answering, check each scene's left, right, top and bottom against its camera cue.

FILE FORMAT (exactly this shape):

registerLecture({
  title: "Unit N — Lecture K: <Topic>",   // must contain "Lecture K:"
  audioSrc: "",
  totalDuration: 270,                      // seconds; the last camera cue must start before this and nothing may be drawn after it
  camCues: [
    { t: 0, cx: 800, cy: 340, w: 920, h: 440, caption: "what is being explained here, as a full sentence" },
    ...                                    // t in seconds, strictly increasing, first cue t = 0, one cue every 20 to 50 s
  ],
  build({ handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText }) {
    // every drawing call has a start time and duration in seconds
  }
});

BOARD: a big world of 10000 x 8000 units. The camera shows a rectangle (cx, cy = centre, w, h = size, keep about 16:9 to 2:1 and w between 900 and 1300). Place each scene in its own area, for example scenes at x about 800, 2650, 4600 on one row, then the next row 800 units lower in y or more. Everything drawn for a cue must sit INSIDE that cue's rectangle with a margin of 30 units, and the camera rectangle must be big enough to contain the lowest and right-most item (a common mistake is writing text below the camera box). Leave 50 units between lines of text. Do not put the bottom 90 units of the view to important text (the control bar covers it).

DRAWING FUNCTIONS (use only these, with these arguments; start and dur are in seconds):
- handText(x, y, html, start, dur, { size, color, weight, align, title })   html may use <sub>, <sup>, <b>. x,y is the top-left of the text (centre if align:"center"). size 24 to 30 for normal text, 44 to 46 with title:true for the heading of a scene.
- handLine(x1, y1, x2, y2, start, dur, { color, width, opacity })
- handDoubleLine(x1, y1, x2, y2, start, dur, { color, width })
- handArrow(x1, y1, x2, y2, start, dur, { color, width, head })
- handBenzene(cx, cy, r, start, dur)  ring with the circle-style double bonds, r about 44 to 55
- handCyclohexane(cx, cy, r, start, dur)
- handCyclohexene(cx, cy, r, doubleBondIndex, start, dur)
- handCircle(cx, cy, rx, ry, start, dur, { color, width })  circle or ellipse for emphasis
- handHighlight(x, y, width, start, dur, color)  yellow marker line behind a heading; default colour "#fde047"
- handBox(x, y, w, h, start, dur, { color, width })
Colours: blue "#185a94" for names and definitions, red "#b8252a" for exceptions and traps, green "#1d6f42" for results and numbers, default dark text for the rest. Do NOT use any other function (no canvas, no DOM, no fetch, no setTimeout, no images).

TIMING RULE: this lecture will be read aloud at about 2.3 words a second. Draw each item while the sentence that explains it is spoken, one idea at a time, about 4 to 8 seconds per idea. Do not draw everything at the start. End the last drawing at least 3 s before totalDuration.

SECTIONS: every camera cue is one SECTION of the lecture and the learner sees a section list and progress bar, so every cue must start with a short, specific heading (handText with title:true, 3 to 7 words, e.g. "Fig. 8.5: Simple Distillation"). That heading is the section name. Do not reuse the same heading for two cues.

STYLE: a scene starts with a highlighted heading, then short lines, not paragraphs. Show structures with lines, arrows and the ring functions; label atoms with handText. Write chemical formulas with <sub>. Put the key exam trap of each scene in red.

ALSO OUTPUT, as a JavaScript comment block at the very top of the file, the narration: for each camera cue, the exact words to be spoken (plain sentences, no symbols that are hard to read aloud, say "C H 3" style words in full).

Self-check before answering (write the result of each check as one line at the end of the comment block, e.g. "CHECK 3: PASS"): (0) every fact and structure follows the ACCURACY RULES and every NCERT point is in COVERAGE; (1) camCues start at 0 and increase; (2) the last cue starts before totalDuration; (3) every item lies inside its camera box; (4) only the listed functions are used; (5) title contains "Lecture K:".

CHAPTER: Class 11, Unit 8 (Organic Chemistry): Purification and Analysis of Organic Compounds. Write the chapter as SIX separate lectures. I will say "write Lecture K" each time. Title format: "Unit 8 — Lecture K: <Topic>".

LECTURE PLAN (cover every point of the matching sections below, nothing extra, nothing missing):
- Lecture 1: Purification I — why purify, the five techniques, checking purity (m.p./b.p.), sublimation, crystallisation, simple distillation (Fig. 8.5, chloroform b.p. 334 K and aniline b.p. 457 K).
- Lecture 2: Purification II — fractional distillation (Figs. 8.6, 8.7, theoretical plate, crude oil), reduced pressure distillation (Fig. 8.8, glycerol from spent-lye), steam distillation (Fig. 8.9, p = p1 + p2, aniline), differential extraction (Fig. 8.10, continuous extraction), and the "when to choose which" table.
- Lecture 3: Chromatography — definition, stationary and mobile phase, adsorption and partition types, column (Fig. 8.11), TLC (Fig. 8.12, Rf = x/y, detection by UV, iodine, ninhydrin), paper chromatography (Fig. 8.13), exercise 8.18 and 8.24 answers.
- Lecture 4: Qualitative analysis — detection of C and H, Lassaigne's test, nitrogen (Prussian blue and its equations), sulphur (lead acetate, nitroprusside), N and S together (blood red, excess sodium), halogens (AgNO3 colours), phosphorus, and the exercise 8.21, 8.25, 8.26 reasons.
- Lecture 5: Quantitative analysis I — purpose, carbon and hydrogen (Fig. 8.14, % C and % H formulas, Problem 8.20), Dumas method (Fig. 8.15, formulas, Problem 8.21).
- Lecture 6: Quantitative analysis II — Kjeldahl (Fig. 8.16, formula, limitation, Problem 8.22), Carius for halogens (Fig. 8.17, Problem 8.23), sulphur (Problem 8.24), phosphorus, oxygen, CHN elemental analyser, Dumas vs Kjeldahl comparison table, and the Summary Wrap-Up Points.

DIAGRAMS REQUIRED (draw with lines, circles, boxes and labels; if you are not 100% sure of a drawing, write the apparatus parts as a labelled text list instead and add "CHECK: <apparatus>"): simple distillation set-up, fractionating column (packed column and bubble plate), reduced-pressure set-up (stopcock, capillary, vacuum pump, manometer), steam distillation set-up (steam generator with safety tube), separatory funnel before and after extraction, column chromatography in three stages, TLC jar and developed plate with x and y marked, paper chromatography jar, C and H combustion train (O2, boat, CuO, CaCl2 U-tube, KOH U-tube), Dumas set-up (CO2 supply, combustion tube, nitrometer over KOH), Kjeldahl flask and distillation to standard acid, Carius tube.

EXTRA PURIFICATION-SPECIFIC ACCURACY RULES: water enters the condenser at the BOTTOM and leaves at the TOP; the thermometer bulb sits at the side-arm opening; Rf is always less than 1; Dumas collects N2 over aqueous KOH (it absorbs CO2); Kjeldahl does NOT work for nitro, azo and ring nitrogen (pyridine); use only the numbers in the text (e.g. 334 K, 457 K, 373 K, 22400 mL, 28 g, 233, 188, 1877, 222, 88 g CO2 to 32 g O). Reproduce each worked Problem (8.20 to 8.24) step by step with exactly the given data and answers.

NCERT TEXT TO TEACH (the chapter notes; teach every point):

## 8.8 Methods of Purification of Organic Compounds
 - pur0-0 Why purification is needed | Once an organic compound is extracted from a natural source or synthesised in the laboratory, it is essential to purify it . The method chosen depends on the nature of the compound and of the impurity present in it . 
 - pur0-1 The five common techniques | Sublimation , crystallisation and distillation . Differential extraction and chromatography . 
 - pur0-2 Checking purity | The purity of a compound is finally ascertained by its melting point or boiling point . Most pure compounds have sharp melting and boiling points . Newer purity checks are based on different types of chromatographic and spectroscopic techniques.

## 8.8.1 Sublimation
 - pur1-0 Sublimation: principle | On heating, some solids change directly from solid to vapour without passing through the liquid state . The purification technique based on this principle is known as sublimation . 
 - pur1-1 Sublimation: use | Sublimation is used to separate sublimable compounds from non-sublimable impurities . The vapour is cooled so that the pure solid is collected again. Added example: camphor mixed with calcium sulphate (Exercise 8.27).

## 8.8.2 Crystallisation
 - pur2-0 Crystallisation: principle | Crystallisation is one of the most commonly used techniques for purifying solid organic compounds . It is based on the difference in the solubilities of the compound and the impurities in a suitable solvent . 
 - pur2-1 Crystallisation: procedure | The impure compound is dissolved in a solvent in which it is sparingly soluble at room temperature but appreciably soluble at higher temperature . The solution is concentrated to a nearly saturated solution and cooled, so pure compound crystallises out and is removed by filtration. The filtrate, called the mother liquor , contains impurities and a small quantity of the compound. 
 - pur2-2 Crystallisation: refinements | If the compound is highly soluble in one solvent and very little soluble in another, crystallisation can be carried out in a mixture of these solvents. Coloured impurities are removed by adsorbing them over activated charcoal . Compounds with comparable solubilities need repeated crystallisation.

## 8.8.3 Distillation: Simple Distillation (Fig. 8.5)
 - pur3-0 Distillation: principle and use | Distillation separates (i) volatile liquids from non-volatile impurities and (ii) liquids having a sufficient difference in their boiling points . Liquids with different boiling points vaporise at different temperatures; the vapours are cooled and the liquids collected separately. 
 - pur3-1 Example: chloroform and aniline | Chloroform (b.p. 334 K ) and aniline (b.p. 457 K ) are easily separated by simple distillation, because their boiling points differ widely. 
 - pur3-2 Procedure of simple distillation | The liquid mixture is taken in a round bottom flask and heated carefully. On boiling, the vapours of the lower boiling component are formed first ; they are condensed in a condenser and collected in a receiver. The higher boiling component forms vapour later and is collected separately. 
 - pur3-3 Fig. 8.5: Simple distillation | Graph Takeaway: the apparatus has an R.B. flask with a thermometer and adaptor, a water-cooled condenser (water inlet at the bottom, outlet to the sink) and a conical flask that collects the condensed liquid substance.

## 8.8.3 Fractional Distillation (Figs. 8.6 and 8.7)
 - pur4-0 Fractional distillation: when it is used | If the boiling points of two liquids do not differ much, simple distillation cannot separate them , since their vapours form within the same temperature range and condense together. Fractional distillation is used in such cases: vapours of the mixture are passed through a fractionating column before condensation. 
 - pur4-1 Fractional distillation: working | The column is fitted over the mouth of the round bottom flask. Vapours of the higher boiling liquid condense before those of the lower boiling liquid . The vapours rising in the column become richer in the more volatile component; on reaching the top they are pure low-boiling vapour that passes through the condenser into the receiver. 
 - pur4-2 Fractionating column and theoretical plate | The column provides many surfaces for heat exchange between ascending vapours and descending liquid; part of the condensing liquid revaporises. After successive distillations the flask liquid becomes enriched in the high boiling component. Each successive condensation and vaporisation in the column is a theoretical plate ; commercial columns have hundreds of plates. 
 - pur4-3 Fig. 8.6: Fractional distillation | Graph Takeaway: the setup resembles simple distillation but a fractionating column with packing sits above the flask (heated in an oil bath); lower boiling fraction reaches the top of the column first, then higher boiling fractions. 
 - pur4-4 Fig. 8.7: Types of fractionating columns | Graph Takeaway: two designs are shown, the simple packed column filled with glass beads and the bubble plate column . Both give many contact surfaces for repeated vaporisation and condensation. 
 - pur4-5 Application: crude oil | A technological application of fractional distillation is the separation of different fractions of crude oil in the petroleum industry .

## 8.8.3 Distillation Under Reduced Pressure (Fig. 8.8)
 - pur5-0 Reduced pressure distillation: use | This method purifies liquids having very high boiling points and those which decompose at or below their boiling points . Such liquids are made to boil at a temperature lower than their normal boiling points by reducing the pressure on their surface. 
 - pur5-1 Why reduced pressure lowers boiling | A liquid boils at the temperature at which its vapour pressure equals the external pressure . The pressure is reduced with the help of a water pump or vacuum pump. Glycerol is separated from spent-lye in the soap industry by this technique. 
 - pur5-2 Fig. 8.8: Reduced pressure apparatus | Graph Takeaway: the flask has a stopcock and a capillary to regulate air; the receiver is joined to a vacuum pump with a manometer , so the liquid boils below its normal boiling point and the distilled liquid collects in the receiver.

## 8.8.3 Steam Distillation (Fig. 8.9)
 - pur6-0 Steam distillation: principle | Steam distillation separates substances that are steam volatile and immiscible with water . Steam from a steam generator is passed through a heated flask containing the liquid; the mixture of steam and volatile organic compound is condensed, and the compound is later separated from water using a separating funnel. 
 - pur6-1 Why the liquid boils below its boiling point | The liquid boils when the sum of vapour pressures due to the organic liquid (p 1 ) and water (p 2 ) equals atmospheric pressure: p = p 1 + p 2 . Since p 1 is lower than p, the organic liquid vaporises at a lower temperature than its boiling point . 
 - pur6-2 Steam distillation: water-insoluble substance | If one substance is water and the other a water-insoluble substance, the mixture boils close to but below 373 K . The distillate, a mixture of water and the substance, is separated using a separating funnel. Aniline is separated from an aniline–water mixture this way. 
 - pur6-3 Fig. 8.9: Steam distillation | Graph Takeaway: steam produced in the water flask (with a safety tube) is led into the flask containing the compound to be distilled; the steam volatile component volatilises, condenses in the condenser and collects in the conical flask.

## 8.8.4 Differential Extraction (Fig. 8.10)
 - pur7-0 Differential extraction: principle | An organic compound present in an aqueous medium is separated by shaking it with an organic solvent in which it is more soluble than in water . The organic solvent and the aqueous solution must be immiscible so that two distinct layers form, which are separated in a separatory funnel. 
 - pur7-1 Recovering the compound | The organic solvent is later removed by distillation or evaporation to get back the compound. Differential extraction is carried out in a separatory funnel . 
 - pur7-2 Continuous extraction | If the organic compound is less soluble in the organic solvent , a very large quantity of solvent would be needed for even a small quantity of compound. In continuous extraction the same solvent is repeatedly used for extraction. 
 - pur7-3 Fig. 8.10: Differential extraction | Graph Takeaway: before extraction the compound is in the aqueous layer; after shaking with solvent, the compound moves into the solvent layer , leaving the aqueous layer below, based on difference in solubility.

## 8.8.5 Chromatography: Principle and Types
 - pur8-0 Chromatography: definition and name | Chromatography is an important technique used to separate mixtures into their components, purify compounds and test the purity of compounds . The name comes from the Greek word chroma , meaning colour, since the method was first used to separate coloured substances found in plants. 
 - pur8-1 Stationary and mobile phase | The mixture is applied onto a stationary phase , which may be a solid or a liquid. A pure solvent, a mixture of solvents or a gas, the mobile phase , moves slowly over it. The components get gradually separated from one another. 
 - pur8-2 Classification of chromatography | Based on the principle involved, chromatography has different categories. Two of these are adsorption chromatography and partition chromatography . 
 - pur8-3 Adsorption chromatography: principle | It is based on the fact that different compounds are adsorbed on an adsorbent to different degrees . Commonly used adsorbents are silica gel and alumina . When the mobile phase moves over the adsorbent, the components move different distances. 
 - pur8-4 Two adsorption techniques | Column chromatography: adsorbent packed in a glass tube. Thin layer chromatography: adsorbent coated on a glass plate.

## Column Chromatography (Fig. 8.11)
 - pur9-0 Column chromatography: method | A mixture is separated over a column of adsorbent (stationary phase) packed in a glass tube fitted with a stopcock. The mixture, adsorbed on the adsorbent, is placed at the top. An appropriate eluant , a liquid or mixture of liquids, is allowed to flow down slowly. 
 - pur9-1 Column chromatography: separation | Depending on the degree of adsorption, complete separation takes place. The most readily adsorbed substances are retained near the top and others come down to various distances in the column. 
 - pur9-2 Fig. 8.11: Column chromatography | Graph Takeaway: three stages show a mixture (a + b + c) at the top of the adsorbent; as solvent flows, the band of a separates first, then b and c, which are lower and less strongly adsorbed.

## Thin Layer Chromatography (Fig. 8.12)
 - pur10-0 TLC: preparation of the plate | Thin layer chromatography (TLC) is another type of adsorption chromatography. A thin layer (about 0.2 mm) of adsorbent (silica gel or alumina) is spread over a glass plate, called a chromatoplate . The mixture solution is applied as a small spot about 2 cm above one end. 
 - pur10-1 TLC: development | The plate is placed in a closed jar containing the eluant . As it rises, components move up with it to different distances depending on their degree of adsorption , and separation takes place. 
 - pur10-2 Fig. 8.12(a): TLC being developed | Graph Takeaway: the jar holds the solvent; the adsorbent-coated glass plate stands in it with the sample dot above the base line so the solvent rises past the spot. 
 - pur10-3 Retardation factor (R<sub>f</sub>) | The relative adsorption of each component is expressed as its retardation factor : R f = distance moved by the substance from base line (x) ÷ distance moved by the solvent from base line (y) . 
 - pur10-4 Fig. 8.12(b): Developed chromatogram | Graph Takeaway: x is the distance of the spot from the base line and y the distance of the solvent front from the base line; R f is the ratio x/y, always less than one. 
 - pur10-5 Detecting the spots | Coloured compounds are visible on the plate. Colourless compounds fluoresce under ultraviolet light . Placing the plate in a jar with iodine crystals gives brown spots of compounds that adsorb iodine. A spray reagent may be used; amino acids are detected with ninhydrin solution.

## Partition (Paper) Chromatography (Fig. 8.13)
 - pur11-0 Partition chromatography: principle | It is based on continuous differential partitioning of components of a mixture between stationary and mobile phases . Paper chromatography is a type of partition chromatography. 
 - pur11-1 Paper chromatography: method | A special quality paper, chromatography paper , contains water trapped in it, which acts as the stationary phase . A strip spotted at the base is suspended in a solvent or solvent mixture, the mobile phase, which rises by capillary action and flows over the spot. 
 - pur11-2 Chromatogram and detection | The paper selectively retains different components according to their partition in the two phases. The developed strip is a chromatogram ; colourless spots are seen under ultraviolet light or with a spray reagent, as in TLC. 
 - pur11-3 Fig. 8.13: Paper chromatography | Graph Takeaway: the chromatography paper hangs in a jar closed by a card board lid, with the spot above the solvent at the base line, shown in two different shapes of paper.

## 8.9 Qualitative Analysis of Organic Compounds and 8.9.1 Detection of Carbon and Hydrogen
 - pur12-0 Elements in organic compounds | Organic compounds contain carbon and hydrogen ; in addition they may contain oxygen, nitrogen, sulphur, halogens and phosphorus . 
 - pur12-1 Test for C and H | The compound is heated with copper(II) oxide . Carbon is oxidised to CO 2 , tested with lime-water, which turns turbid , and hydrogen to water, tested with anhydrous copper sulphate, which turns blue . 
 - pur12-2 Reactions for C and H | The equations of the C and H test are shown with the colour change of anhydrous CuSO 4 from white to blue; the text version is C + 2CuO → 2Cu + CO 2 , H 2 + CuO → Cu + H 2 O, CO 2 + Ca(OH) 2 → CaCO 3 ↓ + H 2 O, and 5H 2 O + CuSO 4 → CuSO 4 ·5H 2 O.

## 8.9.2 Detection of Other Elements: Lassaigne's Test
 - pur13-0 Lassaigne's test: principle | Nitrogen, sulphur, halogens and phosphorus are detected by Lassaigne’s test . The elements are converted from covalent form into ionic form by fusing the compound with sodium metal . 
 - pur13-1 Sodium fusion reactions | The text version of the fusion reactions is Na + C + N → NaCN, 2Na + S → Na 2 S and Na + X → NaX (X = Cl, Br or I), each on heating (Δ); C, N, S and X come from the organic compound. 
 - pur13-2 Sodium fusion extract | Sodium cyanide, sulphide and halide formed are extracted from the fused mass by boiling it with distilled water . This extract is known as the sodium fusion extract .

## 8.9.2 (A) Test for Nitrogen
 - pur14-0 Nitrogen: procedure and result | The sodium fusion extract is boiled with iron(II) sulphate and then acidified with concentrated sulphuric acid. The formation of Prussian blue colour confirms the presence of nitrogen . 
 - pur14-1 Nitrogen: chemistry of Prussian blue | Sodium cyanide first reacts with iron(II) sulphate to form sodium hexacyanidoferrate(II) . On heating with concentrated H 2 SO 4 , some Fe 2+ is oxidised to Fe 3+ , which reacts with the hexacyanidoferrate(II) to give iron(III) hexacyanidoferrate(II), Prussian blue . 
 - pur14-2 Nitrogen: equations | 6CN − + Fe 2+ → [Fe(CN) 6 ] 4− , and 3[Fe(CN) 6 ] 4− + 4Fe 3+ → Fe 4 [Fe(CN) 6 ] 3 ·xH 2 O (Prussian blue), as given in the NCERT scheme.

## 8.9.2 (B) Test for Sulphur
 - pur15-0 Sulphur: lead acetate test | The sodium fusion extract is acidified with acetic acid and lead acetate is added. A black precipitate of lead sulphide indicates sulphur: S 2− + Pb 2+ → PbS (black). 
 - pur15-1 Sulphur: sodium nitroprusside test | On treating the extract with sodium nitroprusside , a violet colour further indicates sulphur: S 2− + [Fe(CN) 5 NO] 2− → [Fe(CN) 5 NOS] 4− (violet). 
 - pur15-2 When N and S are both present | Sodium thiocyanate, NaSCN, is formed (Na + C + N + S → NaSCN). It gives a blood red colour with Fe 3+ as [Fe(SCN)] 2+ and no Prussian blue , because no free cyanide ions are present. 
 - pur15-3 Excess sodium decomposes thiocyanate | If fusion is done with excess sodium, the thiocyanate decomposes to cyanide and sulphide: NaSCN + 2Na → NaCN + Na 2 S. These ions then give their usual tests .

## 8.9.2 (C) Test for Halogens and (D) Test for Phosphorus
 - pur16-0 Halogens: silver nitrate test | The extract is acidified with nitric acid and treated with silver nitrate: X − + Ag + → AgX. White precipitate , soluble in NH 4 OH: chlorine. Yellowish precipitate , sparingly soluble: bromine. Yellow precipitate , insoluble: iodine. 
 - pur16-1 Halogens: when N or S is also present | The extract is first boiled with concentrated nitric acid to decompose cyanide or sulphide of sodium. These ions would otherwise interfere with the silver nitrate test for halogens . 
 - pur16-2 Phosphorus: test | The compound is heated with an oxidising agent (sodium peroxide) , so phosphorus becomes phosphate. The solution is boiled with nitric acid and treated with ammonium molybdate : a yellow colouration or precipitate indicates phosphorus. 
 - pur16-3 Phosphorus: equations | Text version: Na 3 PO 4 + 3HNO 3 → H 3 PO 4 + 3NaNO 3 ; then H 3 PO 4 + 12(NH 4 ) 2 MoO 4 + 21HNO 3 → (NH 4 ) 3 PO 4 ·12MoO 3 (ammonium phosphomolybdate) + 21NH 4 NO 3 + 12H 2 O.

## 8.10 Quantitative Analysis and 8.10.1 Carbon and Hydrogen (Fig. 8.14)
 - pur17-0 Quantitative analysis: purpose | Quantitative analysis determines the mass per cent of elements present in a compound . This is required for the determination of the empirical and molecular formula (Unit 1). 
 - pur17-1 C and H estimation: principle | Carbon and hydrogen are estimated in one experiment. A known mass of the compound is burnt in excess of oxygen and copper(II) oxide ; C and H are oxidised to CO 2 and H 2 O: C x H y + (x + y/4)O 2 → xCO 2 + (y/2)H 2 O. 
 - pur17-2 C and H estimation: absorption | Water is absorbed in a weighed U-tube of anhydrous calcium chloride ; carbon dioxide in another U-tube of concentrated potassium hydroxide solution . The increase in mass of each gives the amounts of water and CO 2 . 
 - pur17-3 Fig. 8.14: Apparatus for C and H | Graph Takeaway: pure dry oxygen passes over the sample in a platinum boat in the combustion tube, through CuO pellets, then through the anhydrous CaCl 2 U-tube and KOH U-tube in series; excess O 2 escapes. 
 - pur17-4 Formulae for % of C and H | Let the organic compound be m g, water m 1 g and CO 2 m 2 g. % C = (12 × m 2 × 100) ÷ (44 × m) % H = (2 × m 1 × 100) ÷ (18 × m)

## Problem 8.20: Percentage of C and H
 - pur18-0 Problem 8.20: question and solution | 0.246 g of compound gave 0.198 g CO 2 and 0.1014 g H 2 O. Using the formulae, % C = 12 × 0.198 × 100 ÷ (44 × 0.246) = 21.95% and % H = 2 × 0.1014 × 100 ÷ (18 × 0.246) = 4.58% .

## 8.10.2 Nitrogen: Dumas Method (Fig. 8.15)
 - pur19-0 Two methods for nitrogen | There are two methods of estimating nitrogen: (i) Dumas method and (ii) Kjeldahl’s method . 
 - pur19-1 Dumas method: principle | The nitrogen-containing compound, heated with copper oxide in an atmosphere of CO 2 , gives free nitrogen with CO 2 and water: C x H y N z + (2x + y/2)CuO → xCO 2 + (y/2)H 2 O + (z/2)N 2 + (2x + y/2)Cu. 
 - pur19-2 Dumas method: collection of nitrogen | Traces of nitrogen oxides are reduced to nitrogen by passing the gases over heated copper gauze . The mixture is collected over aqueous potassium hydroxide, which absorbs CO 2 ; nitrogen collects in the upper part of the graduated tube. 
 - pur19-3 Fig. 8.15: Dumas apparatus | Graph Takeaway: CO 2 flows through the combustion tube in the furnace (CuO gauze, compound with CuO, coarse CuO, reduced copper gauze); the gas is collected in the nitrometer over KOH with a mercury seal. 
 - pur19-4 Dumas method: formulae | Let the mass of compound be m g, volume of nitrogen V 1 mL at room temperature T 1 K and pressure p 1 . Volume at STP: V = p 1 V 1 × 273 ÷ (760 × T 1 ). p 1 = atmospheric pressure − aqueous tension . 22400 mL N 2 at STP weighs 28 g, so % N = 28 × V × 100 ÷ (22400 × m) .

## Problem 8.21: Dumas Method Numerical
 - pur20-0 Problem 8.21: question and solution | 0.3 g gave 50 mL N 2 at 300 K and 715 mm (aqueous tension 15 mm). Actual pressure = 715 − 15 = 700 mm; V at STP = 273 × 700 × 50 ÷ (300 × 760) = 41.9 mL ; % N = 28 × 41.9 × 100 ÷ (22400 × 0.3) = 17.46% .

## 8.10.2 Nitrogen: Kjeldahl's Method (Fig. 8.16)
 - pur21-0 Kjeldahl's method: principle | The compound is heated with concentrated sulphuric acid ; nitrogen is converted to ammonium sulphate . The mixture is then heated with excess sodium hydroxide, and the liberated ammonia is absorbed in an excess of standard sulphuric acid. 
 - pur21-1 Kjeldahl's method: calculation basis | The unused sulphuric acid is titrated with standard alkali . The difference between the initial amount of acid and that left gives the acid that reacted with ammonia, which gives the amount of ammonia and hence nitrogen. 
 - pur21-2 Kjeldahl's reactions | Organic compound + H 2 SO 4 → (NH 4 ) 2 SO 4 ; (NH 4 ) 2 SO 4 + 2NaOH → Na 2 SO 4 + 2NH 3 + 2H 2 O; 2NH 3 + H 2 SO 4 → (NH 4 ) 2 SO 4 . 
 - pur21-3 Fig. 8.16: Kjeldahl apparatus | Graph Takeaway: the compound with conc. H 2 SO 4 and CuSO 4 is digested in Kjeldahl's flask; in distillation, NaOH is added, ammonia passes through Kjeldahl's trap and the condenser into a known volume of standard acid. 
 - pur21-4 Kjeldahl's method: formula | Let mass of compound = m g, H 2 SO 4 of molarity M taken = V mL, NaOH of molarity M used for the excess = V 1 mL. Then % N = 1.4 × M × 2(V − V 1 /2) ÷ m , since 1000 mL of 1 M NH 3 contains 14 g nitrogen. 
 - pur21-5 Limitation of Kjeldahl's method | Kjeldahl method is not applicable to compounds containing nitrogen in nitro and azo groups and nitrogen present in the ring (e.g. pyridine) , as the nitrogen of these compounds does not change to ammonium sulphate under these conditions.

## Problem 8.22: Kjeldahl Method Numerical
 - pur22-0 Problem 8.22: question and solution | Ammonia from 0.5 g of compound neutralised 10 mL of 1 M H 2 SO 4 . 10 mL of 1 M H 2 SO 4 = 20 mL of 1 M NH 3 , which contains 14 × 20 ÷ 1000 g N; % N = 14 × 20 × 100 ÷ (1000 × 0.5) = 56.0% .

## 8.10.3 Halogens: Carius Method (Fig. 8.17)
 - pur23-0 Carius method: procedure | A known mass of compound is heated with fuming nitric acid in the presence of silver nitrate in a hard glass Carius tube placed in a furnace. C and H are oxidised to CO 2 and H 2 O; the halogen forms silver halide (AgX) , which is filtered, washed, dried and weighed. 
 - pur23-1 Carius method: formula | Mass of compound = m g and mass of AgX = m 1 g. 1 mol of AgX contains 1 mol of X, so % halogen = (atomic mass of X × m 1 × 100) ÷ (molecular mass of AgX × m) . 
 - pur23-2 Fig. 8.17: Carius tube | Graph Takeaway: the hard glass tube, about 50 cm long, is sealed at the capillary end; the organic compound, fuming HNO 3 and AgNO 3 are placed in the lowest 2 cm before heating in the furnace.

## Problem 8.23: Carius Method Numerical
 - pur24-0 Problem 8.23: question and solution | 0.15 g of compound gave 0.12 g AgBr. Molar mass of AgBr = 108 + 80 = 188 g mol −1 ; 188 g AgBr contains 80 g Br. % Br = 80 × 0.12 × 100 ÷ (188 × 0.15) = 34.04% .

## 8.10.4 Sulphur and Problem 8.24
 - pur25-0 Sulphur estimation: method | A known mass of compound is heated in a Carius tube with sodium peroxide or fuming nitric acid . Sulphur is oxidised to sulphuric acid , precipitated as barium sulphate by adding excess barium chloride solution, filtered, washed, dried and weighed. 
 - pur25-1 Sulphur estimation: formula | Mass of compound = m g, mass of BaSO 4 = m 1 g. 1 mol BaSO 4 = 233 g contains 32 g sulphur, so % S = 32 × m 1 × 100 ÷ (233 × m) . 
 - pur25-2 Problem 8.24: question and solution | 0.157 g of compound gave 0.4813 g BaSO 4 . Molecular mass of BaSO 4 = 137 + 32 + 64 = 233. % S = 32 × 0.4813 × 100 ÷ (233 × 0.157) = 42.10% .

## 8.10.5 Phosphorus
 - pur26-0 Phosphorus estimation: method | A known mass of compound is heated with fuming nitric acid ; phosphorus is oxidised to phosphoric acid . It is precipitated as ammonium phosphomolybdate , (NH 4 ) 3 PO 4 ·12MoO 3 , by adding ammonia and ammonium molybdate. 
 - pur26-1 Phosphorus: alternative precipitate | Alternatively, phosphoric acid may be precipitated as MgNH 4 PO 4 by adding magnesia mixture, which on ignition yields Mg 2 P 2 O 7 . 
 - pur26-2 Phosphorus: formulae | Mass of compound = m g, mass of ammonium phosphomolybdate = m 1 g (molar mass 1877 g): % P = 31 × m 1 × 100 ÷ (1877 × m) . If estimated as Mg 2 P 2 O 7 (molar mass 222 u): % P = 62 × m 1 × 100 ÷ (222 × m) , where 62 is the mass of two phosphorus atoms.

## 8.10.6 Oxygen and the Elemental Analyser
 - pur27-0 Oxygen: by difference | The percentage of oxygen is usually found by difference between the total percentage (100) and the sum of the percentages of all other elements. 
 - pur27-1 Oxygen: direct estimation | A known mass of compound is decomposed by heating in a stream of nitrogen. The gaseous products are passed over red-hot coke , converting oxygen to CO, then through warm iodine pentoxide (I 2 O 5 ), which oxidises CO to CO 2 and produces iodine: 2C + O 2 → 2CO; I 2 O 5 + 5CO → I 2 + 5CO 2 . 
 - pur27-2 Oxygen: formula | Each mole of O 2 liberated produces two moles of CO 2 , so 88 g CO 2 corresponds to 32 g oxygen. If m 1 g CO 2 is formed from m g compound, % O = 32 × m 1 × 100 ÷ (88 × m) . It can also be derived from the iodine produced. 
 - pur27-3 C, H, N elemental analyser | Presently, estimation is done using microquantities and automatic techniques. C, H and N are determined by an apparatus called the CHN elemental analyser , which needs only 1–3 mg of substance and displays the values on a screen within a short time.

## Comparison: Purification Methods (Added)
 - pur28-0 Added: purification methods at a glance | Method Principle Used for Sublimation Solid vaporises without melting Sublimable compound from non-sublimable impurity Crystallisation Different solubility in a solvent Solid organic compounds Simple distillation Large boiling point difference Volatile liquid from non-volatile impurity (chloroform, aniline) Fractional distillation Small boiling point difference; column Close-boiling liquids; crude oil fractions Reduced pressure distillation Boiling at lowered pressure High boiling or decomposing liquids (glycerol) Steam distillation p = p 1 + p 2 with water Steam volatile, water-immiscible (aniline) 
 - pur28-1 Added: extraction and chromatography | Method Principle Used for Differential extraction Greater solubility in immiscible organic solvent Compound in aqueous medium Column chromatography Adsorption on adsorbent in column Separation and purification of mixtures TLC Adsorption on thin layer; R f value Quick separation, purity test Paper chromatography Partition between water on paper and solvent Separating small samples, colourless spots by UV or spray 
 - pur28-2 Added: when to choose which | Solid with soluble impurities: crystallisation ; solid that sublimes: sublimation . Liquids with close boiling points: fractional distillation ; decomposing liquids: reduced pressure ; water-immiscible steam volatile liquids: steam distillation .

## Comparison: Qualitative Tests and Colours (Added)
 - pur29-0 Added: Lassaigne's test results | Element Test reagents Positive result C and H CuO heat; lime-water; anhydrous CuSO 4 Turbid lime-water; white to blue Nitrogen FeSO 4 , then conc. H 2 SO 4 Prussian blue Sulphur Acetic acid + lead acetate Black PbS Sulphur Sodium nitroprusside Violet N and S together Fe 3+ Blood red [Fe(SCN)] 2+ 
 - pur29-1 Added: halogens and phosphorus | Element Test reagents Positive result Chlorine HNO 3 , AgNO 3 , then NH 4 OH White, soluble Bromine HNO 3 , AgNO 3 , then NH 4 OH Yellowish, sparingly soluble Iodine HNO 3 , AgNO 3 , then NH 4 OH Yellow, insoluble Phosphorus Na 2 O 2 , HNO 3 , ammonium molybdate Yellow precipitate

## Comparison: Quantitative Methods (Added)
 - pur30-0 Added: estimation methods at a glance | Element Method Measured product C and H Combustion with CuO CO 2 (KOH), H 2 O (CaCl 2 ) N Dumas Volume of N 2 at STP N Kjeldahl NH 3 absorbed in H 2 SO 4 , back titration Halogens Carius AgX mass S Carius BaSO 4 mass P Fuming HNO 3 Ammonium phosphomolybdate or Mg 2 P 2 O 7 O By difference or I 2 O 5 100 − sum of others, or CO 2 
 - pur30-1 Added: Dumas versus Kjeldahl | Feature Dumas Kjeldahl Nitrogen converted to Free N 2 gas Ammonium sulphate, then NH 3 Reagents CuO, CO 2 atmosphere Conc. H 2 SO 4 , NaOH Measured by Volume of N 2 Titration of unused acid Limitation None stated Not for nitro, azo, ring N

## Selected NCERT Exercises: Quick Answers (8.18–8.20)
 - pur31-0 Exercise 8.18: principles of techniques | Crystallisation : difference in solubility of compound and impurities in a solvent; e.g. impure solid in hot solvent, cool, filter. Distillation : difference in boiling points; e.g. chloroform and aniline. Chromatography : differential adsorption or partitioning between stationary and mobile phases; e.g. coloured plant pigments on a column. 
 - pur31-1 Exercise 8.19: compounds of different solubility | Added answer (NCERT gives none): Crystallisation , or fractional crystallisation. Dissolve in the solvent S at high temperature and cool; the less soluble compound crystallises first, and the more soluble remains in the mother liquor. 
 - pur31-2 Exercise 8.20: three distillations compared | Simple distillation separates liquids with a sufficient boiling point difference; reduced pressure distillation is for liquids that decompose at or below their boiling point (pressure lowered); steam distillation is for steam volatile, water-immiscible liquids, boiling below 373 K.

## Selected NCERT Exercises: Quick Answers (8.21–8.26)
 - pur32-0 Exercise 8.21: chemistry of Lassaigne's test | Sodium fusion converts C, N, S, X to NaCN, Na 2 S, NaX ; the extract gives Prussian blue (N), black PbS or violet colour (S), and AgX precipitate (halogens). N and S together give blood red thiocyanate. 
 - pur32-1 Exercise 8.22: Dumas versus Kjeldahl | In Dumas , nitrogen is converted to N 2 gas by heating with CuO and measured by volume . In Kjeldahl , nitrogen is converted to ammonium sulphate, then ammonia absorbed in standard acid and the unused acid titrated . 
 - pur32-2 Exercise 8.23: halogens, S and P | Halogens: Carius, weigh AgX . Sulphur: oxidise to H 2 SO 4 , precipitate BaSO 4 . Phosphorus: oxidise to H 3 PO 4 , precipitate ammonium phosphomolybdate or Mg 2 P 2 O 7 ; percentage from the mass of the precipitate. 
 - pur32-3 Exercise 8.24: paper chromatography | Based on partition : water trapped in the paper is the stationary phase, the solvent is the mobile phase. Components partition differently and rise to different heights as the solvent moves up by capillary action. 
 - pur32-4 Exercise 8.25: why nitric acid before AgNO<sub>3</sub> | Added answer: boiling with HNO 3 decomposes NaCN and Na 2 S , which would otherwise form AgCN and Ag 2 S precipitates and interfere with the halogen test. Acidification also makes the test reliable. 
 - pur32-5 Exercise 8.26: why fuse with sodium | Added answer: N, S and halogens in organic compounds are covalently bonded and cannot be detected directly . Fusing with sodium converts them to ionic NaCN, Na 2 S and NaX, which dissolve in water and give ionic tests.

## Selected NCERT Exercises: Quick Answers (8.27–8.31)
 - pur33-0 Exercise 8.27: calcium sulphate and camphor | Added answer: Sublimation . Camphor sublimes on heating; calcium sulphate does not, so camphor vapour is condensed and collected. 
 - pur33-1 Exercise 8.28: steam distillation boiling | Added answer: the liquid boils when p 1 + p 2 equals atmospheric pressure . Since water also contributes vapour pressure, the organic liquid needs a lower p 1 , so it vaporises below its own boiling point. 
 - pur33-2 Exercise 8.29: CCl<sub>4</sub> and AgNO<sub>3</sub> | Added answer: No white precipitate . CCl 4 is covalent and gives no free Cl − ions on heating with AgNO 3 ; chlorine must first be converted to chloride by sodium fusion. 
 - pur33-3 Exercise 8.30: KOH absorbs CO<sub>2</sub> | Added answer: CO 2 is acidic, so it reacts with the basic KOH solution: 2KOH + CO 2 → K 2 CO 3 + H 2 O , and the increase in mass gives the CO 2 formed. 
 - pur33-4 Exercise 8.31: acetic acid not sulphuric acid | Added answer: acetic acid keeps lead acetate soluble so that only PbS forms with sulphide. Sulphuric acid would precipitate white lead sulphate with lead acetate and interfere with the black PbS test.

## Selected NCERT Exercises: Quick Answers (8.32–8.35, 8.37, 8.39)
 - pur34-0 Exercise 8.32: masses of CO<sub>2</sub> and H<sub>2</sub>O | Mass of C = 0.69 × 0.20 = 0.138 g, so CO 2 = 0.138 × 44 ÷ 12 = 0.506 g . Mass of H = 0.048 × 0.20 = 0.0096 g, so H 2 O = 0.0096 × 18 ÷ 2 = 0.0864 g . (Added answer.) 
 - pur34-1 Exercise 8.33: Kjeldahl nitrogen | 50 mL of 0.5 M H 2 SO 4 = 25 mmol; 60 mL of 0.5 M NaOH = 30 mmol = 15 mmol acid left. Acid used = 10 mmol, so NH 3 = 20 mmol = 0.28 g N; % N = 0.28 × 100 ÷ 0.50 = 56% . (Added answer.) 
 - pur34-2 Exercise 8.34: chlorine by Carius | Mass of Cl = 35.5 × 0.5740 ÷ 143.5 = 0.1420 g. % Cl = 0.1420 × 100 ÷ 0.3780 = 37.57% . (Added answer.) 
 - pur34-3 Exercise 8.35: sulphur by Carius | Mass of S = 32 × 0.668 ÷ 233 = 0.0917 g. % S = 0.0917 × 100 ÷ 0.468 = 19.60% . (Added answer.) 
 - pur34-4 Exercises 8.37 and 8.39: multiple choice | 8.37: Prussian blue is (b) Fe 4 [Fe(CN) 6 ] 3 . 8.39: the best and latest technique for isolation, purification and separation is (d) chromatography . (Added answers.)

## Summary Wrap-Up Points
 - pur35-0 Summary: purpose of purification and analysis | Purification, qualitative and quantitative analysis are carried out for determining the structures of organic compounds. Sublimation, distillation and differential extraction are based on the difference in one or more physical properties . 
 - pur35-1 Summary: chromatography | Chromatography is a useful technique for separation, identification and purification. It is classified into adsorption chromatography (differential adsorption on an adsorbent) and partition chromatography (continuous partitioning between stationary and mobile phases). 
 - pur35-2 Summary: qualitative analysis | After purification, the elements present are detected. Nitrogen, sulphur, halogens and phosphorus are detected by Lassaigne’s test ; carbon and hydrogen are detected by heating with copper(II) oxide. 
 - pur35-3 Summary: quantitative analysis | Carbon and hydrogen are estimated from the CO 2 and H 2 O produced. Nitrogen is estimated by the Dumas or Kjeldahl’s method, and halogens by the Carius method. 
 - pur35-4 Summary: sulphur, phosphorus and oxygen | Sulphur and phosphorus are estimated by oxidising them to sulphuric and phosphoric acids respectively. The percentage of oxygen is usually determined by difference between 100 and the sum of the percentages of all other elements.
