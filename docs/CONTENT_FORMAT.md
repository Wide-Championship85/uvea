# Content format (chapters, sections, notes, images)

## Chapter object (`CH` in `site/pages/highlights.html`, same shape in `site/data/seed-chapters.json`)
```js
{ id: "amn", name: "Amines", cls: "Class 12", unit: "Unit 9", branch: "organic",
  secs: [ { t: "Section title", p: [ /* notes */ ] } ] }
```
* `id` – short unique chapter id (`sol`, `hc`, `ar`, `amn`, `bm`, …). `branch` – physical / inorganic / organic (colours).
* A **section** is one concept with a precise heading (see below).

## Note (card) object
```js
{ id: "amn3-1",            // "<chapter><sectionIndex>-<pointIndex>", unique
  t: "Hybridisation & shape",
  h: "<ul><li>…</li></ul>", // HTML body (see rules below)
  tags: "k",                // k / n / q / x — see HIGHLIGHT_RULES.md
  img: ["nc_amn_Fig91"],    // optional: keys of IMG
  imgKind: "ncert",         // optional: "ncert" (default) | "extra" | "none"
  imgLabel: "…", imgAlt: "…",
  x: "<p>…</p>",            // optional "Beyond NCERT" box
  palette: "cb-pal-gold",   // optional card colour
  hlAnim: true,             // optional: animate highlights on this card
  src: null }               // optional: null = hide the old page-scan from the SRC map
```

## Writing style (reference: the Solutions chapter)
* **One concept per section; precise headings**: "Table 2.1: Types of Solutions", "Hinsberg's Reagent: Primary Amines".
  Use the textbook's own numbering for the current edition (e.g. Unit 9: Fig. 9.1, Table 9.3, Example 9.4).
* **Full-context sentences.** Never cut a line mid-thought or start a new bullet in the middle of one.
* **Data goes in tables** (3+ comparable items). Also give figure/table takeaways as text next to the screenshot.
* Added (non-NCERT) points are allowed where they help; label them ("Added", or use `x` "Beyond NCERT").
* Each section: definition/rule → data → exception/trap → short summary points. A "Summary Wrap-Up Points" section at the end.
* Card body must start with `<p`, `<ul` or `<div class='tw'` (otherwise it is wrapped in `<p>`).
* Tables: `<div class='tw'><table><thead>…</thead><tbody>…</tbody></table></div>` (single-quoted class).
* Chemistry: `<sub>`/`<sup>`, `→`, `⇌`; maths via the Studio's LaTeX/fraction tools.

## Images
* **Screenshots of NCERT figures/tables/schemes must be tight crops that include the caption/title** and must be
  checked by looking at every crop (no cut-off captions, labels or ring bottoms).
  Method used for Amines: render PDF pages at 240 dpi (`pdftoppm -r 240`), crop a rough box, auto-trim whitespace, pad ~14 px,
  then view a contact sheet of all crops.
* `IMG` maps a key to a URL: `nc_<chapter>_<name>: "https://…supabase.co/storage/v1/object/public/site/assets/images/ncert-images/image-0002.jpg"`.
  Files created in the sandbox cannot be uploaded to Supabase, so they live in `site/assets/images/ncert-images/` and the key points to the
  relative path (e.g. `site/assets/images/ncert-images/amn-fig91.png`). Mirror every key in `site/data/seed-images.json`.

## Rebuilding a chapter (checklist)
1. Read the NCERT PDF text **and view every page** (reaction schemes are images, not text).
2. Design sections → crops → write content with the highlight rules → add image keys.
3. Replace the chapter in `site/pages/highlights.html` and in `site/data/seed-chapters.json`; keep ids unique; set `src: null` on rebuilt points.
4. Verify: JS parses; every image loads (`naturalWidth > 0`); tables render; look at screenshots.
5. Commit; wait for the owner's "push"; tell the owner to use **↻ Load latest files → Publish** if the live site uses Supabase.
