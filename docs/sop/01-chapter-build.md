# SOP 01 — Build or rebuild a chapter

Authority: `docs/STRICT_RULES.md` (measurable rules), `docs/HIGHLIGHT_RULES.md`, `docs/CONTENT_STYLE_GUIDE.md`, `docs/CONTENT_FORMAT.md`. Reference chapter: Solutions (`sol`). Images: [SOP 02](02-images.md).

## Inputs
* The current NCERT PDF for the unit, supplied by the owner. Nothing is invented: added material (comparison table, answers NCERT does not give) is labelled "Comparison: …" or "Added …".
* The chapter id (short, unique: `sol`, `hc`, `ar`, `bm`…), class, `Unit N` exactly as printed in the current book, branch (physical / inorganic / organic).

## Steps
1. **Read the whole PDF** (page images if the text layer is damaged). List every numbered section, figure, table, scheme, example, intext question, exercise, boxed note and the Summary. Count figures/tables (`pdfimages -list`, page images). This list is the coverage checklist.
2. **Crop all figures/tables/examples** ([SOP 02](02-images.md)) and review them on a contact sheet.
3. **Plan sections in NCERT order**: one concept per section, numbered precise headings (`6.3.1 …`, `Table 6.2: …`, `Fig. 6.4: …`, `Intext Questions 6.1–6.2`). Last two content sections: `Selected NCERT Exercises: Quick Answers`, then `Summary Wrap-Up Points`. Add at least one `Comparison: …` table section.
4. **Write each point** (1–10 per section; median 20–50 words, never above 120):
   * Title names the role: Definition, Formula, Explanation, Graph Takeaway (Fig. x), Note / Exception, Example, Answer, Takeaway, Summary.
   * Order inside a concept: definition → formula/units → why → figure/table + takeaway → exceptions → examples → applications.
   * Complete sentences, no cut lines, proper `<sub>/<sup>`, `−`, `→`, `⇌`. Three or more comparable items go in a `<div class='tw'><table><thead>…` table.
   * A card with an image also carries a text takeaway of at least 10 words.
5. **Highlight** with `m1`, `m2`, `b.nm`, `mark.ex`, optional `span.hi` only; 15–32 % of words; legend (`hl-leg`) on the first card only; `tags: "k"` iff the card has a `<mark>`; `src: null`.
6. **Apply the chapter to all three data files with identical point ids**: the block in `site/pages/highlights.html` (plus `IMG` keys), `site/data/seed-chapters.json`, `site/data/seed-images.json`. Never leave it in only one.
7. **Gate 1:** `python3 tools/check_chapter.py <id>` → `RESULT: PASS`. Fix every HARD FAIL, read every warning. Run it for every chapter you touched and for neighbours when merging. (Known older failures, not yours: `eq` 15, `ald` 1, `alc` 2.)
8. **Gate 2 (render):** serve the folder (`python3 -m http.server <new port>`), open with `openChapter(CH.findIndex(c=>c.id==='<id>'),true)`; require card count = point count, all images loaded (`loading=eager`), 0 page errors, 0 `table` inside `p`.
9. **Gate 3 (look):** screenshot the first card (legend), a table card, an image card, a formula/structure card, the last card; fix what looks wrong. Compare figure/table/example/intext/exercise counts with the PDF.
10. **Record:** `docs/CHANGELOG.md` entry (chapter, section/point/crop counts, highlight %, unit-label fixes, what was added, remaining gaps).
11. **Commit locally**, then follow [SOP 06](06-release.md). After the push remind the owner to publish through Studio (chapter text changes need it).
12. Voice comes after the text is final: [VOICE_SOP](../VOICE_SOP.md).

## Definition of done
Checker PASS, render clean, screenshots looked at, counts reconciled with the PDF, changelog written, committed. Say honestly what could not be checked (Supabase, live site).

## Pitfalls
* A "rebuild" that skips figures, tables, examples, intext questions, exercises or the summary is not a rebuild.
* Wrong `Unit N` label copied from the old chapter: take it from the current book.
* One image key reused on several points; image key missing from `IMG` or `site/data/seed-images.json`.
* Table inside `<p>`; point text starting with anything other than `<p`, `<ul` or `<div class='tw'`.
* Changing wording after the voice was recorded: the voice script and recording must be redone for those cards.
* Banned words in card titles: "rebuilt" (removed everywhere on the owner's request).
