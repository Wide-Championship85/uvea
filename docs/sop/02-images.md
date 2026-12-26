# SOP 02 — NCERT images (figures, tables, examples, intext questions)

Rule source: `docs/STRICT_RULES.md` §4. Images are the most-skipped part of a chapter; do them first.

## Steps
1. List every figure, table, scheme, reaction block, structure drawing, example and intext-question block of the unit (page images plus `pdfimages -list`).
2. Render the pages at **240 dpi** and crop each item tight but complete: title/caption and all labels inside, nothing clipped, no stray text from neighbouring paragraphs (whiteout it). One crop per figure; never slice a table row.
3. Name files `site/assets/images/ncert-images/<chapter-prefix>-<name>.png`; key `nc_<prefix>_<name>`. Never reuse a key on several points.
4. Build a **contact sheet** and look at every crop. Redo clipped, empty or cluttered ones.
5. Register the key in the `IMG` map of `site/pages/highlights.html` **and** in `site/data/seed-images.json`; set `img: ["key"]` on the point (`imgKind` `ncert` default, `extra` for outside-NCERT, `none`).
6. On every point with an image write a text takeaway (≥ 10 words); numbers from tables go in text or an HTML table too. Information must never live only inside a picture.
7. Target: screenshots on at least 7 % of points (organic and bonding chapters far more).
8. Render the chapter with images forced eager; confirm every image loaded (`naturalWidth > 0`). Report the crop count.

## Speed and size
* Keep PNGs as small as quality allows (the owner wants pictures to load instantly): crop tight, no oversized margins, optimise (`pngquant`/`optipng` if installed — packages cannot be installed in the sandbox).
* The repo copy is what the site shows. The Supabase Storage copy exists only if the owner runs `upload-ncert-images.ps1`; say so, never claim otherwise.

## Pitfalls
* Raw `<SUB>` or markup visible in a heading: fix the heading text, not the image.
* Crop contains the next paragraph's first line: whiteout or recrop.
* Key present in `site/pages/highlights.html` but missing in `site/data/seed-images.json` (Studio "Load latest files" then loses the image).
