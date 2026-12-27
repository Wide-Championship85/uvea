# SOP 09 — UVEA Ultimate concept library

Ultimate is a static, data-driven concept search and library. `site/pages/ultimate.html` reads the compact registry/index first and fetches one chapter payload only when a concept opens. The generated registry currently contains 818 section-derived concepts across 26 NCERT chemistry chapters. Rich NCERT linkage is currently limited to Amines, Haloalkanes, Alcohols/Phenols/Ethers, Aldehydes/Ketones, Solutions and Equilibrium. Other chapters are complete topic coverage but thin, section-level entries. The Basicity of amines pilot JSON remains the preserved visual reference.

## Data and build

1. `tools/build_ultimate.py --init` regenerates candidate concepts from `site/data/seed-chapters.json`; review stable IDs, aliases, chapters and note links before accepting the result. Never edit `seed-chapters.json` or `highlights.html` for this task.
2. `python tools/build_ultimate.py` creates `concepts.json`, one lazy chapter payload per chapter, `images.json`, and `index.json`. It does not copy optional source content into the site.
3. `python tools/check_ultimate.py` validates the registry, links, aliases, answer formats, provenance gates and optional content.
4. `python tools/check_ultimate_images.py` resolves every NCERT image reference, verifies local files and dimensions, and prints the largest local assets. Existing library images over 150 KB are reported, not silently rewritten.
5. Keep the gzipped index below 150 KB. `weight` is a note-count review-priority heuristic, not measured exam frequency. Thin concept entries must not imply they have verified questions or Beyond NCERT text.

## Source collection and publication gate

`tools/ultimate/sources.json` records source identity, terms notes, date and `publish_ok` (false by default). `collect.py --source <id> --url <https-url>` fetches one registered host after checking robots.txt, with a one-second minimum wait and no login, CAPTCHA or block bypass. Raw pages and metadata go under ignored `tools/ultimate/raw/`. The explicit SATHEE parser is a review extractor; its fixture test is `python tools/ultimate/test_parser.py`.

Put manually reviewed JSON records in ignored `tools/ultimate/staging/`, then run `python tools/ultimate/ingest.py` to normalize, hash-dedupe, match by registered names/aliases and list unmatched records. A match is not verification. A problem is publishable only after an independent answer check and checking its chemistry against the linked NCERT notes; set `status: verified`, `answer_verified_by`, source ID/URL and an explicit exam label. `publish_staged.py` only writes records from sources whose `publish_ok` is true; run it before `python tools/build_ultimate.py` so the index reflects eligible problem files. The checker rejects new records from disabled sources. Never label a practice question as an actual exam question.

The legacy `amn-basicity.json` is preserved byte-for-byte and is excluded from the new publication gate. Its historical source URLs have not been re-reviewed here. `site/data/ultimate/SOURCES.md` describes this caveat and source status. Run `python tools/ultimate/drop_noncommercial.py --apply` to switch off enabled sources whose recorded terms include NC.

## Images and presentation

Ultimate reuses the same NCERT image keys as the existing notes app. Images have width/height, lazy loading after the first visible item, async decoding, descriptive note-title alt text, an accessible button/lightbox and a small taped-paper treatment. Extra images marked `imgKind: extra` are not presented as NCERT figures. The addendum's tight-crop rules apply to new problem/Beyond figures; none were added in this implementation, so there are no crop sidecars or contact sheets to review.

At the card level, keep the existing notebook look and interaction. The library stays paginated, with status in localStorage key `uvea-ultimate` guarded against storage exceptions. On phones, keep the search sticky, targets usable, and content inside the viewport. Reduced motion only calms decorative Ultimate loops; do not change Overview or Concept Search laptop motion.

## Visual and interaction verification

Use the repo's local static server and Chromium. Check 1366, 390, 412 and 768 px, including search, a generic concept, the Basicity pilot, library filters and progress. Verify `document.documentElement.scrollWidth === innerWidth`, keyboard focus, direct `?c=`/`?q=` routes, and the image lightbox. For search ranking, include pKa/basicity, SN2, NH3, Kohlrausch, Le Chatelier, benzene, typo `enthalphy`, and random concept. Report if real phone Safari, external fonts or blocked storage could not be verified.

## Release

Append `docs/CHANGELOG.md`, update `docs/ARCHITECTURE.md` when behavior or data flow changes, and keep this procedure current. Commit locally only. Never push unless the owner explicitly asks in a later instruction.

## Current design (v2, replaces the notebook-spread reader and the 818 auto concepts)
UVEA Ultimate is now: **Physical / Organic / Inorganic tiles -> chapters -> concept cards**. A concept card has three tabs: Theory (NCERT points with highlights and figures), Exam questions (clickable previous-year problems) and Beyond NCERT. Search sits in the top bar (a dropdown, not a big search page) and there is a Random concept button.
* Page: `site/pages/ultimate.html`. Data: `site/data/ultimate/v2/` (`nav.json`, `search.json`, `<chapter>.json`), built by `python3 tools/build_ultimate_v2.py` from `site/data/seed-chapters.json` and the curated files. Theory text is read live from `site/data/ultimate/chapters/<chapter>.json` and figures from `images.json`. The older files in `site/data/ultimate/` (`concepts.json`, `index.json`, `amn-basicity.json`, `chapters/` is still used) belong to the earlier design and are no longer read by the page.
* **Curating a chapter:** copy `tools/ultimate/curated/amn.json`. A concept is `{id, title, sections:[indices of the chapter's sections], pyq:{main:[...],adv:[...]}, beyond:{html,credit:{book,url,licence}}}`. Every section index of the chapter must appear once. Group by what JEE asks as one idea (for example "Basic strength of amines"), not by NCERT headings. Chapters without a curated file use automatic grouping (merges Table/Example/Intext/Exercise sections into the previous concept and drops Assertion-Reason practice) until someone curates them.
* Assertion-Reason cards are not shown as theory. Exam questions are only real, labelled problems or items labelled `UVEA practice, Advanced style`.
* Check: `python3 tools/check_ultimate_v2.py` must print `RESULT: PASS`.
* Status: Amines is curated (16 concepts, 7 questions, 1 Beyond NCERT note). All other chapters are automatic.
* Collecting problems: many SATHEE questions keep their options or structures in images; skip those (or crop the image) rather than guess. Verify each answer against chemistry.


## Book reader (current)
- Concept page = `UVBook.open` in `site/scripts/uv-book.js`; items per concept: theory points, Beyond NCERT, Previous-year questions heading, then one item per question. Pages are paginated by DOM measurement (images preloaded first). Edit the look in that file's CSS string.
- Questions must be real JEE Main / JEE Advanced PYQs with a source link (checker enforces the link). Never draft questions.
- `?ch=<id>&book=1` is the whole-chapter book.


## Collecting real previous-year questions (scrape -> link -> verify -> build)
Only real JEE Main / JEE Advanced questions with a source link are ever published. Nothing is drafted by us.
Run these on a computer with internet (the cloud sandbox cannot reach most question sites):
1. `python3 tools/ultimate/scrape.py --seeds tools/ultimate/seeds.txt` (or `--url`, `--pdf paper.pdf --exam "JEE Main 2024 (27 Jan, Shift 1)" --source-url https://...`, or `--html saved_page.html --source-url https://...`). Polite: robots.txt, 1 request/second/host, stops on 403/429, no login or captcha bypass. Output: `tools/ultimate/inbox/*.json` (status `unverified`; picture-only questions are listed as skipped).
2. Run `python3 -I tools/build_ultimate_v2.py` once so the concept list is current, then `python3 tools/ultimate/link.py`. Confident matches (TF-IDF cosine) go to `tools/ultimate/bank/<chapter>.json`; unsure ones go to `bank/review.json` (link by hand with `verify.py move`).
3. `python3 tools/ultimate/verify.py list`, check each answer against chemistry or a second source, then `verify.py ok <id> --by "how it was checked"` (`--answer B` to correct the letter). No answer in the source = it stays unverified.
4. `python3 -I tools/build_ultimate_v2.py && python3 -I tools/check_ultimate_v2.py`. The build ships a bank question only if status is `verified` AND its source has `publish_ok: true` in `tools/ultimate/sources.json` (new hosts are registered automatically with `publish_ok: false`, or true with `--publish-ok`).
Test of the parser: `python3 -I tools/ultimate/test_scrape.py`. The older Codex files (`collect.py`, `parse_sathee.py`, `ingest.py`, `publish_staged.py`) write to the old data layout and are not used by the current pages.
Windows: install Python from python.org (tick "Add python.exe to PATH"), open PowerShell in the `uvea` folder, use `python` instead of `python3`, and run `pip install pypdf` once to read PDFs.
Automatic route: GitHub > Actions > "Collect questions" > Run workflow (also weekly). It saves candidates on the branch `collected-questions`; fetch that branch, run `verify.py list`, verify, then merge into main.
