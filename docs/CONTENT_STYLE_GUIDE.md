# Content style guide — derived from the Solutions chapter (`sol`)

The owner rebuilt **Solutions** by hand and declared it the reference for **every content change on the website**
(new chapters, rebuilt chapters, added points, edits). This guide was derived by analysing that chapter
(39 sections · 142 points) and is the rule set to follow. Use it together with `docs/HIGHLIGHT_RULES.md` (colours)
and `docs/CONTENT_FORMAT.md` (data shape).

## What Solutions looks like (measured)

| Measure | Solutions | Rule to follow |
|---|---|---|
| Sections | 39, **one concept each** | One concept per section. Split a topic rather than build a long section. |
| Points per section | mostly 2–5 (1 when the idea is a single formula/statement, up to 9 for the final summary) | 2–5 typical; never a wall of points. |
| Words per point | median **32**, mean 36, max 120 | Aim for 20–50 words. Over ~80 → split into two points. |
| Bullets per point | 1–3 (56 bullet points, 86 single paragraphs) | A point is one idea: one paragraph, or 1–3 bullets that belong together. |
| Figure/table screenshots | 16 of 142 points (≈ 11%) | Add a screenshot only where NCERT has a figure/table/scheme; place it on the point that explains it. |
| Tags | 91% `k` (has highlight), 9% `n` | `k` ⇔ has highlight (see highlight rules). |
| Final section | "Summary Wrap-Up Points" — one point per topic, titled `Summary: …` | Every chapter ends with it, mirroring the NCERT chapter summary. |

## 1. Section headings must be precise
* Name the **exact concept**, not the page topic: "Mole Fraction (x)", "Molality (m) & Temperature Independence",
  "Behaviour of Henry's Law Constant (K<sub>H</sub>)", "Negative Deviation from Raoult's Law".
* **Data sections carry the textbook's own label:** "Table 2.1: Types of Solutions", "Table 2.2: K<sub>H</sub> Values Trend",
  "Table 2.4: Values of Van't Hoff Factor (i) at Various Concentrations", "Conclusions from Total Vapour Pressure Equation & Fig. 2.3".
  Use the **current edition's numbering** (Amines: Unit 9 → Fig. 9.1, Table 9.3, Example 9.4).
* Numbered topics keep their number: "1. Relative Lowering of Vapour Pressure (RLVP)", "4. Osmosis & Semipermeable Membrane (SPM)".
* Put symbols/abbreviations in brackets in the heading: (x), (M), (m), (ΔT<sub>b</sub>), (i), (RO).
* Never vague headings ("More details", "Other points", "Miscellaneous").
* Order sections in the **same order as the textbook** (rail says "Sections in NCERT order").

## 2. Point titles name the role of the point
Each point title is short and tells what kind of content it holds. Solutions uses this vocabulary — reuse it:

| Role | Title pattern (examples from Solutions) |
|---|---|
| Definition | "Mole fraction: definition", "Molarity: definition", "Definition of a solution" |
| Formula | "Formula", "Formula for Molar Mass (M<sub>2</sub>)", "Units: mol kg⁻¹" |
| Law / statement | "Henry's law", "Raoult's law for volatile liquids" |
| Explanation | "Why vapour pressure is lowered", "Why boiling point rises" |
| Graph / figure | "**Graph Takeaway (Fig. 2.2)**" (always a text takeaway next to the picture) |
| Note / exception | "**Note / Conclusion (Positive Deviation)**" (exception style, red) |
| Example | "Examples of Ideal Solutions", "Examples of Positive Deviation" |
| Application | "Henry's law: soft drinks", "Henry's law: scuba divers" |
| Summary | "Summary: concentration terms", "Summary: Henry's law" |

## 3. Order inside a concept (the Solutions pattern)
**definition → formula/units → explanation (why) → figure/table + takeaway → exceptions/notes → examples → applications.**
Law-type topics: statement → equation → variables → graph takeaway → conclusions → special cases.

## 4. Data goes in tables, and the table is also explained in text
* Any 3+ comparable items (types, values, orders, tests, reagents) → an HTML table (`<div class='tw'><table>…`).
* NCERT table/figure → screenshot **and** a text version/takeaway ("At 293 K He has the lowest K<sub>H</sub>…", "As concentration decreases i approaches…").
  Never leave the numbers only inside an image.
* Table sections get the textbook table label in the heading; the table crop includes the printed title.

## 5. Full context — no cut lines
* Every sentence is complete and understandable on its own; a card must make sense without the one before it.
* **Never** break a line mid-thought, start a bullet in the middle of a sentence, or leave a dangling fragment
  (the owner called this out explicitly). Do not copy PDF line breaks.
* Spell out the symbol/term the first time ("Δ<sub>mix</sub>H > 0 (endothermic)").
* Units and conditions stay with the number ("393 K under 2–3 atm", "0.9% (mass/vol) NaCl").
* Use real sub/superscripts (`<sub>`, `<sup>`), proper minus (−), arrows (→, ⇌).

## 6. Add points where necessary
Beyond the NCERT text, add points that make a topic complete and exam-ready: a missing definition, a comparison table,
a "why", an exception, a distinguishing test, a worked-example takeaway, the textbook's intext/exercise answers.
Mark added material so it is distinguishable (heading/label "Added …" or the card's *Beyond NCERT* box `x`). Added facts must be
NCERT-accurate; if unsure, leave it out and tell the owner.

## 7. Images (screenshots)
* Crop **tightly but completely**: include figure caption/table title and all labels; no clipped edges. Check **every** crop visually.
* One crop per figure/table/scheme; do not slice one scheme across several images or cut through a table row.
* The point that carries the image also carries a text takeaway; label with the NCERT numbering.

## 8. Chapter-level checklist (use for every rebuild or major edit)
1. Sections follow textbook order, one concept each, precise headings with numbering/symbols.
2. Point titles use the role vocabulary above; 20–50 words per point.
3. Tables for data; figures/tables screenshotted and also summarised in text.
4. Highlights per `HIGHLIGHT_RULES.md`; tags consistent.
5. Ends with **Summary Wrap-Up Points**.
6. No cut lines; spelled-out symbols; units kept.
7. `site/pages/highlights.html` and `site/data/seed-chapters.json` both updated; changelog line added.
