# SOP 09 — UVEA Ultimate concept books

A concept book is one notebook spread for one concept: left page = NCERT core (printed text, handwritten key words), right page = Beyond NCERT + "How the exams ask it" (one clickable problem per page). The page is `site/pages/ultimate.html`; each book is one JSON file in `site/data/ultimate/`, listed in `site/data/ultimate/index.json`. Pilot: `amn-basicity` (Basicity of amines).

## Rules (owner's decisions)
* UVEA is free, no ads, no paid plans. Because of that, CC BY-NC-SA material is usable **with credit**. If UVEA ever turns commercial, remove every non-commercial source first.
* Never copy a source's text. Beyond NCERT is a short summary in our own words plus a credit line that names the book, links the page and states the licence. Allowed so far: LibreTexts books marked CC BY-NC-SA 4.0 (for example Roberts and Caserio). **Not allowed:** OpenStax-derived pages (OpenStax forbids AI use), Allen, PW, Vedantu, Toppr and similar coaching sites.
* Real exam problems: only with an exam label (exam, year, shift if known) that the source page shows, and a source link. Reword nothing that you cannot verify; give structures that are images as names and say so. Check each answer against the chemistry; if an aggregator page contradicts itself or standard theory, do not use it.
* JEE Advanced: use a real question only if a source shows an "Advanced" label with a year. Otherwise write an original problem in Advanced style and label it `UVEA practice, Advanced style`.
* The site must not say "new", "launch" or "latest".
* Visitors never trigger scraping or AI. All content is written ahead of time into the JSON files.

## Steps
1. Pick the concept. Restate the plan to the owner in one line.
2. Write the left page HTML (`left`): crumb `<p class="crumb hw">`, title `<h1 class="hw">`, printed text inside `<div class="pr">`, key words in `hh` spans: `mk` yellow, `t` blue underline, `x` red. Copy the structure of `amn-basicity.json`.
3. Write `beyond` (summary + credit line with licence) and `problems.main` / `problems.adv`. Problem fields: `t` label, `hint`, `type` (`single`, `multi` or `int`), `q`, `o` (options), `a` (answer index list, or an integer for `int`), `s` solution, `src` `[name, url]`.
4. Add the book to `index.json` (`id`, `title`, `chapterId`, `chapter`, `cls`, `blurb`).
5. `python3 tools/check_ultimate.py` must print `RESULT: PASS`.
6. Test with a local server (`python3 -m http.server`) at 1366 and 390 px: shelf, book, click a wrong and a right option, multi-select, integer, Previous/Next across tabs, no horizontal scroll, no page errors.
7. Append `docs/CHANGELOG.md`, commit locally, ask before pushing ([SOP 06](06-release.md)). No Studio publish is needed (these files are not chapter data).

## Pitfalls
* Handwriting jitter (`jit()`) splits text into letters: never nest `hh` elements inside `hh` elements.
* Fonts (Comic Relief, Crimson Text) come from Google Fonts; they are unreachable in the sandbox, so screenshots there use fallback fonts.
* The root `ultimate.html` is only a redirect to `site/pages/ultimate.html`.
