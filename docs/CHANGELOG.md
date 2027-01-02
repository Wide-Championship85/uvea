## 2027-01-02 — Generate and persist lecture voice cue by cue

* Expanded the opt-in ?live=1 flow to generate Kore audio in clean Roman-script Hinglish and commit each completed cue WAV plus its cueAudio manifest mapping directly to the selected lecture on GitHub. The player maps each saved cue as soon as it is linked, shows the saved prefix if a later cue hits an error or quota limit, and offers playback with the remaining board sections silent. After every cue succeeds, it also saves a stitched lecture WAV with per-cue timing. Gemini and GitHub credentials stay in page memory only. Updated the lecture player and audio procedure; no live credentials or repository writes were used for verification.
* Fixed the dichlorobenzene comparison in Haloalkanes and Haloarenes Lecture 4: the ortho, meta, and para rings now show chlorine at positions 1,2; 1,3; and 1,4, respectively. Kept the NCERT boiling/melting-point data and clarified the spoken Hinglish cue.

## 2027-01-01 — Keep lecture sections visible while audio is partial

* Partial voice playback now retains the complete whiteboard and section list. Sections without a saved clip play silently and are labeled “Voice not added yet.”
## 2027-01-01 — Add p-Block Lecture 2 cue audio

* Added the supplied recordings for Lecture 2 cues 1–3 and linked all three in the lecture manifest. Kept the audio at its original 24 kHz mono WAV rate to reduce repository size.

## 2027-01-01 — Retry lecture manifest updates safely

* The Kore cue uploader now refetches the latest manifest and retries SHA conflicts, preserving other cue links and avoiding a stop after a concurrent repository update.

## 2027-01-01 — Save and play lecture audio cue by cue

* Kore TTS now uploads and maps each completed cue immediately. The player can load a partial set of cue WAVs and retimes the corresponding board sections; complete lectures still get a stitched WAV for fast playback. Added the first five p-Block Lecture 1 cue recordings; cue 6 is still pending.

## 2027-01-02 — Save generated lecture voices to GitHub

* After cue-by-cue Kore TTS generation, upload the finished WAV to the p-Block lecture assets and map it in the manifest using a page-session GitHub token. Future loads use the committed audio.

## 2027-01-02 — Align temporary voice by cue

* Generate Kore audio cue by cue and retime each board section to its matching Hinglish clip.

## 2027-01-02 — Update Hinglish translation model

* Switched the temporary narration translator to Gemini 3.5 Flash-Lite after the previous model became unavailable to new users.

## 2027-01-02 — Temporary Kore Hinglish voice

* Added an opt-in &live=1 player mode for per-request Gemini translation and Kore TTS. API keys are not persisted; generated audio is temporary to the current page session.

## 2027-01-01 — p-Block lecture series

* Added the fifteen supplied Class 12 Unit 7 whiteboard lecture scripts, with 90 timed sections. Updated p-Block lecture titles and section markers in the manifest. Voice tracks are not recorded yet.

## 2026-12-30 — Map laboratory supplements across public readers

* Merge NCERT Lab Manual sections and image mappings into the 14 supplemented chapters in Highlights and Memory Book, while retaining other published notes. Colloids and All Organic Tests at One Place use the repository chapters. Concept Search follows Highlights; Ultimate uses the generated files.
* Restore chapter icons and colours after the public data refresh. Added merge regression checks. No chapter content or unit labels changed.

## 2026-12-30 — Organic tests in Highlighted NCERT

* The public Highlighted NCERT reader now takes All Organic Tests at One Place and its image crops from the repository seed, even when the published copy is older. The chapter uses the existing cards, highlights and image format. Studio publishing behavior is unchanged.

## 2026-12-30 — NCERT laboratory supplements

* Mapped the five supplied laboratory units to existing notes, added colloids and the organic tests collection, and linked the collection to the Ultimate chapter book.

## 2026-12-29 — Direct p-Block publishing

* Public Highlights and Memory Book now use the repository’s p-Block chapter and images. Other chapters and Studio retain their existing publishing behavior.

## 2026-12-29 — p-Block Elements (Groups 15–18)
* Rebuilt Class 12 Unit 7 from the supplied 2020–21 NCERT PDF, with 130 sections and 307 cards. Added 82 local crops, tables, worked examples, intext explanations, selected exercises and a summary. Preserved matched legacy links and Memory Book pointers. The atmospheric-content row is aligned with the corresponding gases. Intext 7.30 has a general safety note in place of the omitted material.
* Verified with the chapter checker and a local Chromium render at desktop and phone widths. The published Supabase copy and live deployment remain unverified.
* Some reaction blocks are represented in text only. The source images and explanations cover the numbered figures, tables and worked examples. Intext 7.30 is the stated exception.

## 2026-12-15 (Redox Reactions rebuild)
* Rebuilt **Redox Reactions** (`rx`) from NCERT Class 11 Unit 7 (2026–27 reprint): 19 focused sections and 85 cards. Added worked in-text answers, all four redox reaction types, both balancing methods, titration and electrode-process coverage, comparison tables, selected answers across Exercises 7.1–7.30, and Summary Wrap-Up Points. Added 24 local 240-dpi crops for all three figures, both data tables, worked Problems and exercise pages; reviewed all six crop contact sheets and corrected the source mappings. Updated all three chapter data files plus the image manifest. Fixed the checker for legacy `[URL, pages]` image-map records. Local Playwright preview rendered all 85 cards with all 24 images loaded, 0 page errors, and 0 tables inside paragraphs; screenshots of the first, table, image, formula, and last cards were reviewed. The published-data loader was disabled for this repo-backed check after the normal local page initially displayed the existing published chapter. Live deployment is not verified.

# Changelog (features and logic, newest first)

## 2026-12-26 (Homepage Ultimate gem transition)
* Reused the animated green-flow gem from the UVEA Ultimate badge in the homepage Ultimate card. Clicking the card or its CTA now grows the gem to fullscreen, opens Ultimate with the treasure-chest intro, and shows the Ultimate title animation.

## 2026-12-26 (UVEA Ultimate concept library)
* Reworked Ultimate into a static live concept search and paginated library generated from NCERT cards: 818 section-level concepts across 26 chapters, with rich NCERT linkage in Amines, Haloalkanes, Alcohols/Phenols/Ethers, Aldehydes/Ketones, Solutions and Equilibrium. The remaining chapters are deliberately documented as thin section coverage. Exam weight is a note-count review-priority heuristic, not a measured exam statistic.
* Added an 83,175-byte gzipped search index, lazy chapter payloads, filters, progress states, NCERT image-map reuse and an accessible figure lightbox. Improved the home Ultimate preview. Chromium checks caught and fixed missing note IDs and a missing lazy image-map load before completion.
* Added offline source registry, robots-aware collector, staging/dedupe/matching, SATHEE parser fixture, disabled-by-default source publication, source inventory and image audit. No source pages or new figures were fetched or published in this implementation. Existing `amn-basicity.json` was preserved exactly; its legacy source references remain unreviewed.
* Verification: registry checker passes; image audit resolves 857/857 referenced keys. Chromium checks covered search aliases/typos, library filters, progress, single/multi/integer pager controls, figures and layouts at 1366, 390, 412 and 768 px with no horizontal overflow. It reports 173 existing NCERT image assets over 150 KB. Real phone Safari, real fonts, storage-blocked mode and slow-network behavior were not verified.

## 2026-12-26 (Concept Search overview demo)
* Replaced the rotating preview queries with a guided “Basicity of amines” search followed by “pKa of amines” inside the concept card. Added a one-start guard so a repeated notes-data refresh cannot run overlapping typing animations and duplicate the query text.

## 2026-12-26 (Memory Book and Ultimate home cards)
* Made both cards open from any click inside the card, added keyboard activation and a visible focus ring, and kept their existing CTA links intact.

## 2026-12-26 (Centered homepage Ultimate layout)
* Arranged the five home entry cards in a symmetric desktop and tablet layout, with four equal-size cards around a moderately larger centered UVEA Ultimate card. Stacked the Concept Search copy and artwork to balance the card beside Memory Book. On phones, UVEA Ultimate leads a single-column stack.

## 2026-12-26 (Homepage Overview features)
* Expanded the Overview carousel with Memory Book and UVEA Ultimate previews, updated the feature navigation to five items, and clarified the Concept Search preview using a real chemistry topic. The embedded Concept Search now reuses ready NCERT data from the homepage preview or starts its own data load after a short fallback delay. The carousel rotates through each feature in order and pauses while hovered, keyboard-focused, off-screen, or under reduced-motion preferences.

## 2026-12-26 (Purpose-based repository layout)
* Grouped the application by purpose: pages in `site/pages/`, browser code in `site/scripts/`, chapter files in `site/data/`, and media in `site/assets/`. Kept the old root page URLs as immediate redirects. Updated documentation, chapter validation, audio generation, image upload, and the audio workflow to use the new paths.

## 2026-12-26 (Repository layout cleanup)
* Reworked the root README into a clear site and folder map. Moved the two obsolete, unapplied development patches into `docs/patches/` and removed a committed Python bytecode cache. Added ignore rules so future Python cache files stay out of Git.

## 2026-12-17 (Dedicated Concept Search page)
* Replaced the in-notes destination with `site/pages/concept-search.html`: a separate dotted-paper search page with a large animated magnifying glass, prominent query field, and a blurred-backdrop book that opens matching cards by chapter. Note cards reveal in a page-turn sequence and open into readable detail pages with links back to their source cards. Updated front-page and toolbar destinations, added point deep links, and documented the shared runtime chapter-data bridge.

## 2026-12-17 (Concept Search entry points)
* Added a Concept Search panel and top navigation link on `site/pages/index.html`, plus a Book launcher in the `site/pages/highlights.html` toolbar. The front-page link opens the notes app directly to the focused global search field. Updated UI and architecture documentation.

## 2026-12-17 (Global concept search)
* Added an all-chapter concept book to `site/pages/highlights.html`: Enter searches the existing card index, normalizes common chemistry notation and reaction shorthand, groups every match by chapter, and shows concise excerpts with links back to their original cards. The book cover opens with a restrained page reveal and handwritten-style summary annotation; dialog keyboard handling and reduced-motion support are included. Updated `docs/ARCHITECTURE.md` and `docs/UI_RULES.md`.

> Rule: whenever a feature, logic change or chapter rebuild is added, add an entry here (date, what, why/how, files, commit).

## 2026-12-15 (Equilibrium rebuild)
* Rebuilt **Equilibrium** (`eq`) for NCERT Class 11 Unit 6 (2026–27 reprint): 47 focused sections and 132 note cards, with text versions of comparison data and a Summary Wrap-Up. Added 11 visually checked crops from Figs. 6.1–6.11, updated `site/pages/highlights.html`, `site/data/seed-chapters.json`, `site/data/seed-images.json` and `ncert-images-manifest.json` together. Image files use relative repository paths; after deploying and uploading images, use Studio → Load latest files → Equilibrium → Publish.

## 2026-12-14 (Salt Analysis rebuild)
* Reorganised **Salt Analysis** (`sa`) from the NCERT Laboratory Manual Unit 7 into 32 focused sections and 92 note cards, with a Summary Wrap-Up and separate chloride, bromide and iodide test tables. Added three verified textbook crops (Fig. 7.1, Fig. 7.2 and the cation group flow chart) in `site/assets/images/ncert-images/sa-*.png`. Updated `site/pages/highlights.html`, `site/data/seed-chapters.json` and `site/data/seed-images.json` together. After deploy, use Studio → Load latest files → Salt Analysis → Publish to make the notes live.

## 2026-12-12 (d- and f-Block rebuild)
* Rebuilt **Haloalkanes and Haloarenes** (`hal`) from the NCERT Unit 6 reprint 2026-27 per the content-style and highlight rules: 76 sections / 168 cards in NCERT order, 71 new figure/table screenshots (`site/assets/images/ncert-images/hal-*.png`, keys `nc_hal_*`), tables with text versions, intext-question conclusions only, and a Summary Wrap-Up Points section. Merged from the owner's updated files; the d- and f-Block chapter was left as rebuilt here. Updated `site/pages/highlights.html`, `site/data/seed-chapters.json`, `site/data/seed-images.json` together. Images still need uploading to Supabase with `upload-ncert-images.ps1` (sandbox cannot reach Supabase).
* **d- and f-Block Elements (`df`)** rebuilt in the Solutions style from the new NCERT Unit 4 PDF: 58 sections, 151 points, 23 verified image crops (`site/assets/images/ncert-images/df-*.png`: Tables 4.1-4.11, Figs 4.1-4.7, lattice table, chromate/permanganate structures). Unit label changed to "Unit 4"; new highlight rule set; examples, intext answers and selected exercises added; ends with Summary Wrap-Up. Updated `site/pages/highlights.html`, `site/data/seed-chapters.json`, `site/data/seed-images.json`. After deploy: Studio -> Load latest files -> d- and f-Block -> Publish.

## 2026-12-12
* **Ticker bar speed is now uniform** (fixed 60 px/s, computed duration; was width-based with a 60 s minimum, so chapters moved at different speeds).
  Rule recorded in `docs/UI_RULES.md`.
* **Fix: chapter title showed "undefined"** after using Studio "↻ Load latest files" (it wiped the runtime icon field). The button now keeps/rebuilds `ico`, `acc`, `branch`.
* **Content rule set derived from Solutions** → `docs/CONTENT_STYLE_GUIDE.md` (measured: 39 sections, 142 points, median 32 words/point, role-based point titles, table + text takeaway, summary section).
* **Studio: ↻ Load latest files** (`48b8e2b`, `site/scripts/edit-mode.js`). Pulls `site/data/seed-chapters.json`/`site/data/seed-images.json` into the draft for one chapter or all;
  publish afterwards. Solves "pushed to GitHub but live site still shows old notes" (live notes come from Supabase).
* **Biomolecules highlighting** (`615f533`). Highlights cut from whole sentences (~75% of words) to key phrases (~14%); cards without highlights
  tagged `n`. Palettes, images and text untouched.
* **Documentation & rule set** (this commit). `CLAUDE.md`, `docs/HIGHLIGHT_RULES.md` (★ must-know, yellow important statement, blue term,
  red exception, green number), `docs/ARCHITECTURE.md`, `docs/CONTENT_FORMAT.md`, this changelog.

## 2026-12-11
* **Amines chapter rebuilt** in the Solutions style from the Unit 9 PDF (`293ac8b`): 68 sections / 141 points / 51 tight, verified crops
  (`site/assets/images/ncert-images/amn-*.png`), tables for nomenclature, boiling points, pKb, basicity orders, tests; new-edition numbering; `src: null` to hide old page scans.
* **Studio editor** (`3384421` … `a849499`): notebook-style editor, star, section and card controls (add, ▲▼, move chapter, delete), drag-and-drop move
  (`f66c911`), per-note image type NCERT / outside / none (`9d7f54e`), highlights static by default + per-note animate switch (`812f926`),
  image zoom ≥150% (`0a3af5c`), fractions + auto-LaTeX limited to the selection, one-step undo (`8373743`, `1140939`), paste sanitising (`1dc5930`),
  always-fresh editor scripts via `?v=Date.now()` (`a849499`).

## 2026-12-10
* **Three-level highlighting + comparison tables** for Thermodynamics, p-Block 11 and Haloalkanes (`7683970`) — the origin of `m1` / `m2` / `b.nm` / `mark.ex`.
* **Supabase Studio backend** added (`dbdcd6f` … `607d72b`): `site/scripts/published-loader.js`, `site/scripts/edit-mode.js`, `site/pages/studio-x9k2.html`, seed files, upload script.

## 2026-12-09
* Reference-books link now branches (dotted line) to all three books (`1977d46`); smoother laptop-opening transition (`7e39668`).

## 2026-12-08
* Test-tube cursor with pouring drops on selection cards, instant and automatic (`0369526`, `dea1eba`); removed the "Reddit · Chemistry" pill (`10ab21d`).

## 2026-12-07
* Highlighter sound synced to the sweep animation (`1218d94`).

## Earlier
* Highlights page logo matched to the homepage (`a6aa99d`); initial static site (index, highlights, contact, privacy).

### 2026-12-13 — Alcohols, Phenols and Ethers rebuilt (Unit 7, Solutions style)
- Chapter `alc` rebuilt from NCERT Class 12 Unit 7 (Reprint 2026-27): 69 sections, 154 points, 86 textbook crops (`site/assets/images/ncert-images/alc-*.png`, keys `nc_alc_*`).
- Unit label corrected from "Unit 11" to "Unit 7". `branch: "organic"` kept.
- Added comparison table, selected exercise quick answers and "Summary Wrap-Up Points". Highlights follow `HIGHLIGHT_RULES.md`; legend on first card.
- Updated `site/pages/highlights.html`, `site/data/seed-chapters.json`, `site/data/seed-images.json` together. Live site needs Studio → ↻ Load latest files → Publish.

### 2026-12-14 — Aldehydes, Ketones and Carboxylic Acids rebuilt (Unit 8, Solutions style)
- Chapter `ald` rebuilt from NCERT Class 12 Unit 8 (Reprint 2026-27): 66 sections, 144 points, 91 textbook crops (`site/assets/images/ncert-images/ald-*.png`, keys `nc_ald_*`).
- Unit label corrected from "Unit 12" to "Unit 8"; `branch: "organic"` kept.
- Covers nomenclature (Tables 8.1, 8.3), preparation, nucleophilic addition (Table 8.2), reduction, oxidation, aldol/Cannizzaro, carboxylic acid acidity, esterification, HVZ; adds a comparison table, selected exercise answers and "Summary Wrap-Up Points".
- Updated `site/pages/highlights.html`, `site/data/seed-chapters.json`, `site/data/seed-images.json` together. Live site needs Studio → ↻ Load latest files → Publish.

### 2026-12-14 — Coordination Compounds rebuilt (Unit 5, Solutions style)
- Chapter `cc` rebuilt from NCERT Class 12 Unit 5 (Reprint 2026-27): 43 sections, 113 points, 35 textbook crops (`site/assets/images/ncert-images/cc-*.png`, keys `nc_cc_*`).
- Unit label corrected from "Unit 9" to "Unit 5".
- Covers Werner's theory, nomenclature, isomerism, VBT, CFT, colour, metal carbonyls and applications, with intext questions and examples; adds a VBT vs CFT comparison table, selected exercise quick answers and "Summary Wrap-Up Points".
- Updated `site/pages/highlights.html`, `site/data/seed-chapters.json`, `site/data/seed-images.json` together. Live site needs Studio → ↻ Load latest files → Publish.

### 2026-12-15 — Chemical Bonding and Molecular Structure rebuilt (Class 11 Unit 4, Solutions style)
- Chapter `cb` rebuilt from NCERT Class 11 Unit 4 (Reprint 2026-27): 60 sections, 149 points, 64 textbook crops (`site/assets/images/ncert-images/cb-*.png`, keys `nc_cb_*`). `branch: "inorganic"` kept; unit label already "Unit 4".
- Covers Kössel–Lewis approach, octet limitations, ionic bond and lattice enthalpy, bond parameters, resonance, dipole moment, Fajans' rules, VSEPR (Tables 4.6–4.8), VB theory and hybridisation (incl. d orbitals), MO theory, homonuclear diatomics and hydrogen bonding; adds comparison tables, selected exercise quick answers and "Summary Wrap-Up Points".
- The PDF text layer was damaged, so content was read from page images. Highlight share is about 31% (slightly above the 15–30% guide).
- Updated `site/pages/highlights.html`, `site/data/seed-chapters.json`, `site/data/seed-images.json` together. Live site needs Studio → ↻ Load latest files → Publish.

### 2026-12-15 — Strict rules and chapter checker added
- New `docs/STRICT_RULES.md` (the main source of rules, read first): full NCERT coverage, measurable limits, highlighting range, screenshot minimum, table format, files-together rule, verification gates, work order.
- New `tools/check_chapter.py <id>`: enforces the rules (summary section, exercises and comparison sections, 20-50 median words, 15-32 % highlighting, legend on first card only, tags, tag balance, tables with `<thead>`, images present in seed and IMG map, `site/pages/highlights.html` and seed ids equal).
- `CLAUDE.md` now points to it first; new `AGENTS.md` does the same for Codex and other agents.
- Legacy chapters that do not yet pass are listed by the checker and must be fixed when next touched.

### 2026-12-15 — Smoother laptop opening animation (`site/pages/index.html`)
- Removed the `filter:blur` on `.mb-shadow` (the big shadow under the laptop was re-blurred on every frame of the lid swing); the radial gradient now carries the soft edge. In a software-rendered test this cut swing frame time by roughly 15–25 %.
- Re-timed the curve in `render()`: the lid swing and camera push-in now finish first (`z` runs over p 0–0.7), and the screen lights up only afterwards (`on` over p 0.72–1).
- The live preview iframe is `display:none` while the screen is dark, so the notes page inside it is not laid out or painted during the swing.
- Tested only in headless Chromium with software rendering (no GPU); a real GPU should be smoother still. Layer promotion of the deck/shadow was tried and dropped (no gain).

### 2026-12-16 — Press feedback on buttons and tiles (`site/pages/index.html`, `site/pages/highlights.html`)
- Small script before `</body>` in both pages: on pointer press a button, `.pick` chapter tile, `.abtn`, `.btn`, `[role=button]` or `summary` dips (scale 0.94 small, 0.96 medium, 0.985 large elements) and springs back over 320 ms on release.
- Uses the independent CSS `scale` property through the Web Animations API, so it does not clash with existing transforms/transitions; no animation is left running after release. Skipped for `prefers-reduced-motion` and disabled buttons.
- Tested in headless Chromium: dips while pressed, returns to none after release, no page errors. Not tested on a real touch device.

### 2026-12-17 — Structure of Atom (`soa`) rebuilt from NCERT Class 11 Unit 2 (`kech102_2.pdf`)
- Replaced the old 8-section, 37-point chapter with 41 sections and 197 cards covering NCERT 2.1 to 2.6.6: sub-atomic particles, Thomson/Rutherford/Bohr models, radiation and the photoelectric effect, atomic spectra, de Broglie and Heisenberg, the quantum mechanical model, quantum numbers, orbital shapes and energies, aufbau/Pauli/Hund, electronic configurations and stability.
- 58 image crops (`site/assets/images/ncert-images/soa-*.png`, keys `nc_soa_*`): every figure, table, boxed discussion and worked Problem 2.1 to 2.18, each beside a text takeaway. Added "Comparison: …" tables (labelled as added), "Selected NCERT Exercises: Quick Answers" and "Summary Wrap-Up Points".
- `site/pages/highlights.html`, `site/data/seed-chapters.json` and `site/data/seed-images.json` updated together. `python3 tools/check_chapter.py soa` prints `RESULT: PASS` (median 35 words per card, 28% highlighted, 10 tables, 51 image cards; 4 cosmetic lower-case warnings for cards that start with a symbol).
- Rendered in headless Chromium: 197 cards, 58 images loaded, 0 broken, 0 page errors, 0 tables inside `<p>`. Supabase and the live site could not be reached from the sandbox, so Studio publishing is untested; the live site shows the Supabase copy until the chapter is published from Studio.
- Exercise answers in the quick-answers cards were worked by hand from the unit's formulae; they have not been checked against the NCERT answer key.

### 2026-12-17 — Chemical Kinetics (`kin`) rebuilt from NCERT Class 12 Unit 3 (`lech103_1.pdf`)
- Replaced the old 18-section, 52-point chapter (which failed the checker: no tables, no special-term highlights) with 24 sections and 82 cards covering NCERT 3.1 to 3.5: average and instantaneous rate, rate law, order, molecularity, units of k, zero and first order integrated equations, half-life, pseudo first order, Arrhenius equation, catalyst and collision theory.
- Unit label now `Unit 3` as printed in the 2026-27 book (old label was `Unit 4`).
- 32 image crops (`site/assets/images/ncert-images/kin-*.png`, keys `nc_kin_*`): Figs 3.1 to 3.12, Tables 3.1 to 3.4, Examples 3.1 to 3.10 and the Intext Question boxes, each beside a text takeaway. Added "Comparison: …" tables (labelled as added), "Selected NCERT Exercises: Quick Answers" and "Summary Wrap-Up Points".
- `site/pages/highlights.html`, `site/data/seed-chapters.json` and `site/data/seed-images.json` updated together. `python3 tools/check_chapter.py kin` prints `RESULT: PASS` (median 46 words per card, 26.9% highlighted, 8 tables, 29 image cards; a few cards above 80 words and two lower-case-start warnings).
- Rendered in headless Chromium: 82 cards, 32 images loaded, 0 broken, 0 page errors, 0 tables inside `<p>`. Supabase and the live site could not be reached from the sandbox; the live site shows the Supabase copy until the chapter is published from Studio.
- Exercise answers were computed by hand/script from the unit's formulae and are not checked against the NCERT answer key; the exercise data tables themselves (3.10 to 3.22) were not cropped.

### 2026-12-17 — Concept book replaced with the new handwritten book (`site/pages/concept-search.html`)
- Kept the dedicated Concept Search page, its big search tab, magnifying-glass animation, front-page card and the links from `site/pages/index.html` and the notes toolbar. Replaced the book that opens after a search (old rules, overlay, search and summary code removed from the page).
- New book: a cover swings open to two pages. Left: handwritten title, circled card/chapter count, "In short" lines taken from the ★ and important highlights, key terms (tap to re-search), "Watch out" exceptions, numbers. Right: every matching card across all chapters with chapter tabs, marked snippets, figure thumbnails, paging in fives, "read it here" inline expand and "open card →" (`site/pages/highlights.html?point=<id>`). The book has its own box, so searches redraw live.
- Search: all-token match with fallback to partial matches, `SN2` = `S<sub>N</sub>2`, sub/superscripts normalised, typo correction ("sn2 reaxn" finds "reaction"). Extractive only; no AI at run time.
- `site/pages/highlights.html` now also exposes `getUVEASearchImages()` (the figure map) next to `getUVEASearchChapters()`.
- Tested in headless Chromium at 1366 px and 390 px: page loads 2517 cards from 26 chapters, Enter opens the book, `?q=` preloads it, open card navigates to the card, Escape closes, 0 page errors. Supabase and the live site are unreachable from the sandbox.

### 2026-12-18 — Concept book: key values, top pager, richer opening (`site/pages/concept-search.html`)
- Left page "Numbers" replaced by "Key values": only measurements with a real unit (e.g. 52.897 kJ mol⁻¹) from cards that match the search, each with its card title; orbital labels, page ranges and lists are dropped, and the section is hidden when nothing qualifies.
- Page back/next moved to the top of the right page and kept sticky while scrolling.
- Opening: the book rises in with a tilt, the cover title pops and a gold shine sweeps over it, then the cover opens and three loose pages riffle past before the handwriting starts (all skipped for reduced motion; riffle hidden on phones).

### 2026-12-18 — Transition from `site/pages/index.html` into the concept book
- Clicking the Concept Search card or the nav link on `site/pages/index.html` now grows the book cover from the card (or the link) to fill the screen, then `site/pages/concept-search.html` shows the same cover and swings it open to reveal the search page, whose title, search box, magnifier and tiles rise in one after another. The handoff uses a `sessionStorage` flag (`uvea-cb-tr`); plain visits to `site/pages/concept-search.html` and modified clicks (new tab) skip it. Reduced-motion settings skip it entirely.

### 2026-12-18 — Concept Search page uses the real UVEA logo
- Replaced the simplified logo on `site/pages/concept-search.html` with the exact animated mark and "Uvea" wordmark from `site/pages/index.html` (white page behind the U, red pen stroke that draws on, shine), enlarged (112 × 84 px, 72 × 54 px on phones) with a taller top bar. Reduced-motion settings show it still.

### 2026-12-18 — SN2 (mechanism) is no longer confused with Sn²⁺ (tin ion); notes search suggestions repaired
- Concept book: tokens `sn1`/`sn2` are matched case-sensitively against the raw text (capital S and N, optionally with a subscript, not followed by `+`/`²`), so "SN2 reaction" no longer lists the tin(II) cards (17 cards became 14), and searching "Sn2+" finds the tin cards instead. Highlighting, scoring and the "In short" lines use the same rule.
- `site/pages/highlights.html`: the notes search box suggestions were throwing `qTokens is not defined` (the earlier concept-search commit removed `buildQIndex`, `hideQSuggest` and `selectQSuggest` and referenced undefined `qTokens`/`qHas`). Restored them, applied the same SN1/SN2 rule, and stripped `<sub>` tags from suggestion titles. Verified in Chromium: suggestions show, clicking one opens the card, 0 page errors.

### 2026-12-18 — First-visit tour on the Concept Search page
- `site/pages/concept-search.html` now starts an 8-step spotlight tour the first time someone visits (search box, example chips, then it opens an "SN2 reaction" book and points at the left-page summary, key terms, chapter tabs, the top page controls, "Read it here / Open card" and the live search bookmark). Next/Back/Skip buttons, Left/Right arrows to move, Esc to leave; works on the phone layout (it flips between the book's two tabs). Seen-state is kept in `localStorage` (`uvea-concept-tour`); it never auto-starts when the page is opened with `?q=` or when the visitor has already typed. A "Tour" button in the top bar replays it any time. Reduced-motion settings turn off its movement.

### 2026-12-18 — Concept book polish: typos, a tighter conclusion, glitch-free scrolling
- **Typos**: the nearest spelling now wins (then the commonest), with transpositions counted, so "AAMINO ACID" is read as "amino acid" (it used to become "amine") and "aminoacid" splits into "amino acid". The title shows the corrected phrase ("Amino acid"; ALL CAPS input is tidied) with a small "you typed …" line instead of the raw text. `amino` no longer matches `amine`.
- **Conclusion**: sentence-level instead of whole lines. One "crux" sentence (covers every search word, names the idea near its start, definition-like, not an enumeration or an equation) followed by up to four "Also worth knowing" sentences; at most 2 per card and 3 per chapter, near-duplicates dropped, dangling sentences (ending in ":" or starting with "They/It/This…") demoted or removed, "(i)" markers stripped.
- **Glitches**: body text is inked in with a layout-neutral fade (no inline-block words, so no lines breaking inside "SN2" or odd gaps); only titles and chips are wiped in. Marker highlights now start with their own words (no floating yellow bars before the text). After the opening animation the 3D layers are removed (`settled`), the scrollbar space is reserved (`scrollbar-gutter`), the sticky page bar no longer lets cards peek above it, broken thumbnails are removed, and entities such as `&rarr;` and stray spaces before punctuation are cleaned.
- Tour: the spotlight no longer lingers while the sample book opens; step 3 points at the crux.

### 2026-12-18 — Concept book left page is now a structured revision sheet
- **Left page** (`site/pages/concept-search.html`) is organised as numbered sections, each shown only when the notes have material: Definition → Key points (▸ pointers, ★ = must-know) → Reactions & steps (equations set in display style with enlarged arrows, "(i) (ii) (iii)" lines split into numbered steps) → At a glance (the first small comparison table, copied whole) → Exceptions & special cases → Where it shows up (cards grouped by chapter) → related terms / key values.
- **Referencing**: every point ends with a small numbered button = the card's number on the right page. Clicking it clears any chapter filter, turns to the right page, scrolls to that card and flashes it (on phones it switches to the "NCERT says" tab). The right-page cards carry the same number.
- **No cut lines**: the right-page snippet is now up to three whole sentences from the card as ▸ pointers (the old 260-character "…" cut is gone); sentences are never truncated.
- **Typesetting** (`typeset()`): S<sub>N</sub>1/2, formula subscripts (CH₃CH₂OH, H₂SO₄), ion charges (Fe²⁺, NH₄⁺) and diatomic H₂/O₂/N₂ are rendered as in a textbook; query words are highlighted inside the typeset HTML.
- Tour step texts updated for the new page. No Studio publish needed (UI only).

### 2026-12-18 — Smoothness pass: concept book opening, first paint and scrolling
- Removed the full-screen `backdrop-filter` blur behind the concept book (the main cause of scroll lag: scrolling a page over a live-blurred backdrop re-blurred every frame) and the animated `filter: blur` in the opening rise; the dimmer is now a plain darker overlay.
- While the book is fully open the page behind it is set `visibility:hidden` (`html.cb-hide`) so its animations and paints stop; removed again on close.
- The notes index and suggestions are built in idle time right after the data arrives, and the search + summary for the typed concept is computed at 120 ms into the opening animation instead of after it. The left page now fills in at ~1.0 s (was ~1.45 s) as the cover swings past, with no long main-thread task during the opening.
- `site/pages/index.html`: sticky header no longer uses `backdrop-filter`; the index→book transition fades a plain colour instead of animating a 22 px backdrop blur.
- Measured in headless Chromium (software rendering): scrolling the left page 14 fps → 60 fps; longest task during the opening 345 ms → none over 50 ms.

### 2026-12-18 — Concept sheet adapts to the kind of concept; key pictures added
- `kindOf(query)` sorts a search into term, reaction/mechanism, law/rule, equation/formula, species (ion/compound symbol like Cu⁺) or trend/comparison, and each kind gets its own sections and order (e.g. species: Key facts → Reactions → Exceptions; equation: The equation → Graph → What it tells us; reaction: Definition → Reaction & mechanism → Mechanism picture → Key points).
- The **Definition / Statement** box only appears when a sentence really defines the concept (subject before "is/means/refers to…" covers the query, not a causal "is due to…") or states the law; otherwise that sentence is simply the first key point. Section numbers are dynamic.
- Equation searches pull the highlighted equations from the matching card (e.g. k = A e^(−Ea/RT)) and show them in display style.
- **Pictures**: up to two NCERT pictures (mechanism scheme, graph, diagram) from the best-matching cards are shown on the left page with a numbered reference to their card; a picture that fails to load removes its figure.
- Tour selector for the left page updated (`.cb-crux, .cb-pts`). UI only; no Studio publish needed.

### 2026-12-19 — Floating concept tiles now pass behind the laptop
- Overview section (`site/pages/concept-search.html`): tiles on the far side of the orbit used `z-index: 1`, which painted them over the laptop screen. They now use `z-index: -1` inside the stage, so they disappear behind the laptop and re-emerge at the sides; tiles on the near side still float in front of the keyboard.

### 2026-12-19 — No mirrored "CONCEPT BOOK" cover while the book opens
- `site/pages/concept-search.html`: the book cover swings open about its spine, and past 90° its back showed the cover text mirrored. The cover (`.cbk-flip`) now fades out between ~0.4 s and ~0.52 s of the swing, so it is gone before it turns edge-on (mobile: before 90° of its shorter swing). Measured: opacity 0 by the time the rotation passes 90°.
- Also set `backface-visibility: hidden` on the arrival cover (`.cbx-cv`, shown when coming from the home page) and on everything inside the book cover.

### 2026-12-19 — Search panel removed from the chapter header
- `site/pages/highlights.html`: the "Search any point…" box in the header is hidden (`.srch[hidden]`). The input stays in the DOM, unused, so the code that reads it (`$("#q")`) keeps working; Concept Search is reached through the "Concept" button. The "HIGHLIGHTED NCERT" title is no longer squeezed.

### 2026-12-19 — Home page sections no longer fade in on scroll
- `site/pages/index.html`: removed the scroll-reveal (`.rv` / `rv-in` and its IntersectionObserver script). The intro, About, contributors and footer sections are visible straight away instead of fading up as they scroll into view.

### 2026-12-19 — "Search the whole site" pill removed from the home page Concept Search card
- `site/pages/index.html`: removed the small green-dot kicker tile above the card heading; the heading now leads the card.

### 2026-12-19 — Concept sheet never shows a sentence without its context
- A sentence that leans on an earlier one (starts with Thus/Hence/However/But/Also…, or contains this/these/it/its/they/such/the same/the above/the following/respectively) is no longer shown alone. It is shown together with the sentence(s) it leans on (up to two back, across list items, ≤ 62 words); if there is nothing to lean on in that card it is dropped from the left page.
- If the sentence it leans on is an equation, it becomes a note under that equation block (e.g. "The E° value for this reaction is favourable, so Cu⁺ is not stable in water" now sits under 2Cu⁺ → Cu²⁺ + Cu), and if it follows a (i)(ii)(iii) list it is dropped.
- Right-page snippets follow the same rule: a picked sentence brings the sentence before it when it depends on it.
- Duplicate check also drops a sentence that is largely contained in one already shown.

### 2026-12-19 — Original UVEA logo as the browser-tab icon
- `site/pages/index.html`, `site/pages/concept-search.html` and `site/pages/highlights.html` now use the real logo (navy pen-V, notes sheet, yellow/red U) as the tab icon, on a light rounded tile so it stays visible on dark tab bars. The old tab icon was a simplified V.

### 2026-12-19 — Chapter tabs on the book's right page were hidden
- The upward shadow I added to keep scrolled cards from peeking above the sticky back/next bar also painted over the chapter tabs sitting just above it, so the chapter filter vanished. The tabs and the back/next bar now live in one sticky container (`.cb-sticky`), so both stay visible while the cards scroll under them.

### 2026-12-19 — Home page Concept Search card: magnifier cursor, whole card is clickable
- `site/pages/index.html`: while the pointer is over the Concept Search card (mouse/trackpad devices) the cursor becomes a small hand-drawn SVG magnifying glass (navy lens, white outline, yellow handle accent; hotspot at the lens centre), no emoji.
- Clicking (or tapping) anywhere on the card, not only the "Explore Concept Search" button, now opens Concept Search with the same cover-grow transition. Links, buttons and a text selection inside the card are left alone.

### 2026-12-19 — Concept Search card lifts on hover like the book cards
- `site/pages/index.html`: hovering the Concept Search card now lifts it 8 px with a deeper shadow and a navy border, the same hover as the "Explore books" cards (`.pick:hover`). Only on mouse/trackpad devices; off with reduced motion.

### 2026-12-19 — Concept sheet pictures: contextual headings, tighter matching, zoom viewer
- A picture section is no longer called "Picture". Each picture gets its own heading, the title of the card it comes from (e.g. "Fig. 3.10: ln k against 1/T"), and a caption with chapter · section and its card number.
- A picture is only shown when its card's title or section covers every word of the search (top 6 cards), so loosely related figures (e.g. a gas-solubility derivation under "Le Chatelier") no longer appear.
- Every picture inside the book (left-page figures, right-page thumbnails, pictures in "read it here") opens a zoom viewer with the same behaviour as the chapter pages: wheel zoom, pinch, drag to pan, tap to toggle 150%, − / + / Reset toolbar, keys + − 0, Esc closes only the picture (not the book), click outside to close.

### 2026-12-19 — Right-page card thumbnails no longer overlap the chapter line
- A card with a picture is now a two-column grid (`.cbe.hasth`): heading and chapter/section line on the left (the line wraps), the thumbnail in its own right column (88×64, whole picture shown, click to zoom). Previously the floated thumbnail sat over the end of the "Chapter · Section" line.

### 2026-12-19 — Laptop lid in the Concept Search overview opens faster
- `site/pages/concept-search.html`: the overview laptop's lid-opening timeline is 1.8 s instead of 2.6 s (the screen content and the demo that starts afterwards follow it, so the whole intro is ~0.8 s quicker).

## 2026-12-20 — Salt Analysis (`sa`) rebuilt from the NCERT Lab Manual Unit 7 PDF
- Rebuilt chapter `sa` per STRICT_RULES: 33 sections, 175 points, 36 tight 240-dpi crops (`site/assets/images/ncert-images/sa-*.png`, keys `nc_sa_*`; every figure, table, flow chart, the specimen record and both Discussion Questions pages), every table rebuilt with `<thead>`, comparison tables, 36 discussion questions answered in "Selected NCERT Exercises: Quick Answers", Summary Wrap-Up Points.
- Updated `site/pages/highlights.html`, `site/data/seed-chapters.json`, `site/data/seed-images.json` together. `check_chapter.py sa`: RESULT: PASS (highlighted 18.7 %). Rendered with Playwright: 175 cards, 36 images loaded, 0 page errors.
- Studio publish needed after push (chapter data).

## 2026-12-20 — Voice audio generator (`tools/make_audio.py`, `docs/VOICE.md`)
- New offline tool that writes spoken wording and Gemini TTS audio once per card, with hash-based caching and resume. No site change yet (Interactive mode is a later step).
- Tested with a local stub server: script and audio stages, Opus `.webm` output, zero calls on rerun, only changed cards regenerated, validation retry then fallback, `--limit`, `--card`. The real Gemini call is untested (sandbox cannot reach it).
- No chapter data changed, so no Studio publish is needed.

## 2026-12-21 — Interactive mode (Salt Analysis only)
- New `site/scripts/interactive.js`, loaded from `site/pages/highlights.html`: a Read / Interactive chooser for `sa`, a notebook-style full-screen lesson (page turn, written title, highlights that appear as the voice plays, images that fade in, tables), controls (back, next, section skip, pause, speed, switch to Read, exit) and a mobile layout.
- Tested in Chromium with a placeholder audio file and with no audio (timed mode): 0 page errors, desktop and 390 px screenshots checked. Real Gemini voice files are not in the repo yet. No chapter data changed, so no Studio publish is needed.

## 2026-12-21 — Interactive mode fixes
- Pictures were missing in Interactive mode (`IMG` is not on `window`); fixed, checked on cards `sa3-1` and `sa5-0`.
- Text lines now sit on the ruled lines (subscripts no longer stretch line height, list gaps removed). Script cache-bust `site/scripts/interactive.js?v=2`.
- Opening animation for Interactive mode (notebook cover with the chapter name swings open, click to skip, skipped for reduced motion). Colour legend card now shows in full; green key numbers match the Read page. Cache-bust `site/scripts/interactive.js?v=4`.
- Interactive mode: section headings with subscripts/superscripts (e.g. CO₃²⁻) were printed as raw tags; now rendered properly in the page heading and the top bar (`site/scripts/interactive.js?v=6`).

## 2026-12-21 — Interactive mode for every chapter, bulk audio workflow
- `site/scripts/interactive.js` now offers Read / Interactive for all 26 chapters (`SUPPORTED = null`). Tested first, middle and last card of every chapter: 0 page errors, no missing pictures. Fixed picture captions showing raw `<sub>` tags (`site/scripts/interactive.js?v=8`).
- `tools/make_audio.py all` runs chapter after chapter and exits with code 3 at the daily limit; `.github/workflows/make-audio.yml` runs it from GitHub (secret `GEMINI_API_KEY`) and commits the audio. The workflow is untested (cannot run GitHub Actions here).
- Interactive mode: pictures now show instantly with the card (no fade or delay), and the next three cards' pictures are preloaded (`site/scripts/interactive.js?v=9`).
- `tools/make_audio.py`: network errors and read timeouts (e.g. `TimeoutError`) now wait and retry instead of crashing the run; after repeated failures the run stops cleanly like a quota stop. Found from a failed `bc` workflow run (it saved 4 cards before the timeout).

## 2026-12-21 — Manual voice route and `bc` spoken scripts
- New `tools/audio_pack.py` (export scripts for AI Studio, import and cut the audio into one clip per card). Tested with synthetic audio: correct cuts, a truncated recording is refused. Real AI Studio audio is untested.
- `make_audio.py`: bare `<mark>` (yellow important highlight) is now treated as an important idea, so it gets a "Remember this" cue; cards marked `manual` are never regenerated.
- Chapter `bc`: spoken wording written by hand for the 28 cards without audio and locked in `audio/scripts/bc.json` (checked with the validator; remaining flags are source glitches such as flattened superscripts). Chunks in `audio/pack/bc/`.

## 2026-12-21 — Voice changed to Sulafat
- Default voice is now `Sulafat` in `tools/make_audio.py` (the voice is part of each card's audio hash, so cards made earlier with Kore are remade on the next run; cards made by hand via `audio_pack.py` stay). Chunks for AI Studio use `<long pause>` between cards.
- `tools/audio_pack.py import`: cuts exactly at the edges of the long pauses (with 0.12 s / 0.2 s padding) instead of relying on silence-removal filters; the cut is made after `-i` (fast seek returns wrong audio on AI Studio WAVs) and then encoded with short fades in a second step; the saved clip's real length is checked against its cut span. `bc` chunk 1 (cards `bc0-0` to `bc0-4`) imported in the new voice from a real AI Studio recording.
- `bc` chunk 2 (cards `bc1-0` to `bc1-4`) imported from AI Studio (Sulafat).
- `bc` chunk 3 (cards `bc2-0` to `bc3-2`) imported from AI Studio (Sulafat).
- `bc` chunk 4 (cards `bc3-3` to `bc5-1`) imported from AI Studio (Sulafat).
- `bc` chunks 6 and 7 merged into one chunk (7 cards) so they can be generated in a single AI Studio run.
- `bc` chunk 5 (cards `bc5-2` to `bc7-1`) imported from AI Studio (Sulafat).
- `bc` chunk 6 (merged, cards `bc7-2` to `bc9-2`) imported. Chapter `bc` is complete: all 32 cards have voice (Sulafat, AI Studio, 666 s). Checked in Chromium that the real files play in Interactive mode.
- Interactive mode opening redone as a 3D book: rises in, light sweep over the gold-embossed cover, cover opens to the endpaper and a ruled page with a ribbon bookmark, two pages flip, then the camera moves into the first notebook page (about 2.3 s, click to skip, off for reduced motion). `site/scripts/interactive.js?v=11`.

## Voice: Isomerism (`iso`) wording and chunks
- Hand-written spoken wording for all 32 `iso` cards in `audio/scripts/iso.json` (locked), 6 AI Studio chunks in `audio/pack/iso/` (last two merged). Audio still to be recorded (Sulafat) and imported with `tools/audio_pack.py import iso <n> <file>`.

## Voice: Isomerism first 15 cards, smarter cutting
- `audio_pack.py` `choose_cuts` now scores each clip's length against its word count in "speech time" (long pauses removed), because AI Studio shortens `<long pause>` as a long file goes on (about 9 s at the start, under 1 s near the end). A whole-chapter recording could therefore only be cut for its first 15 cards.
- `iso` cards iso0-0 to iso4-3 imported (Sulafat, manual). Remaining 17 cards are chunks 2-4 in `audio/pack/iso/`.

## Voice: Isomerism complete (32 cards)
- Cards iso5-0 to iso10-1 cut from the second half of the same whole-chapter AI Studio recording (pauses there were only 0.4-2 s, so cut by clip length vs word count). `iso` now has audio on all 32 cards (Sulafat, manual). Not yet listened to: boundaries in the second half (iso7-0, iso9-1, iso10-1 are the longest vs their word count).

## Voice: Aromatic Hydrocarbons (`ar`) wording and chunks
- Hand-written spoken wording for all 32 `ar` cards in `audio/scripts/ar.json` (locked) and AI Studio chunks in `audio/pack/ar/`. Audio still to be recorded (Sulafat) and imported with `tools/audio_pack.py import ar <n> <file>`.

## Voice: Aromatic Hydrocarbons complete (32 cards)
- All 32 `ar` cards cut from one whole-chapter AI Studio recording (Sulafat, manual), matched by clip length vs word count (pauses were 0.6-3 s). Speaking rates 0.39-0.65 s/word; not yet listened to (longest vs word count: ar9-0, ar7-0, ar5-5).

## Voice: Aliphatic Hydrocarbons Part 1 (`hc`, cards hc0-0 to hc10-1) wording and chunks
- "Part 1" = introduction and alkanes, the first 32 of 63 `hc` cards (sections 0-10, ending at conformations of ethane). Hand-written wording in `audio/scripts/hc.json` (locked) and 6 AI Studio chunks in `audio/pack/hc/`. Part 2 (alkenes and alkynes, 31 cards) still to do. Audio still to be recorded (Sulafat).

## Voice: Aliphatic Hydrocarbons Part 1 complete (32 cards)
- hc0-0 to hc10-1 cut from one whole-part AI Studio recording (Sulafat, manual), matched by clip length vs word count (shortest pause 0.42 s). Not yet listened to; unusual speaking rates: hc2-0 (slow, 0.7 s/word) and hc10-0 (fast, 0.35 s/word).

## Voice: Aliphatic Hydrocarbons Part 2 (`hc`, hc11-0 to hc23-0) wording and chunks
- Hand-written wording for the last 31 `hc` cards (alkenes and alkynes) added to `audio/scripts/hc.json` (locked); chunks 7-12 added in `audio/pack/hc/`. Audio still to be recorded (Sulafat).

## Voice: Aliphatic Hydrocarbons Part 2 complete (31 cards)
- hc11-0 to hc23-0 cut from one whole-part AI Studio recording (Sulafat, manual), matched by clip length vs word count (shortest pause 0.39 s). Not yet listened to; unusual rates: hc13-1 (fast, 0.38 s/word) and hc20-2 (slow, 0.76 s/word). `hc` now has audio on all 63 cards.

## Content: removed the word "rebuilt" from Salt Analysis card titles
- 21 card titles in `sa` ("Table 7.1 rebuilt: ...", "Specimen record rebuilt: ...") now read "Table 7.1: ...", "Specimen record: ..." in both `site/pages/highlights.html` and `site/data/seed-chapters.json`. `check_chapter.py sa` PASS. Studio publish needed so the live Supabase copy gets the same titles.

## Voice: Biomolecules (`bm`) wording and chunks
- Hand-written spoken wording for all 77 `bm` cards in `audio/scripts/bm.json` (locked). Cards have "Key point" lines spoken as in the source. Recording is split in four parts (1: bm-focus-01 to 17 carbohydrate basics and glucose structure, 2: 18 to 32 fructose, disaccharides, polysaccharides, 3: 33 to 59 proteins, enzymes and vitamins, 4: 60 to 75 nucleic acids and hormones); `audio/pack/bm/index.json` lists the parts and 5-card fallback chunks. Audio still to be recorded (Sulafat).

- Biomolecules wording rewritten in a livelier, more interactive teacher voice at the owner's request: varied openers and cues instead of the repeated "Remember this one", questions and exclamations, a welcome greeting on the first card (bm-focus-01) and a short sign-off on the last (bm-focus-75). Facts and numbers unchanged.

## Docs: voice SOP
- Added `docs/VOICE_SOP.md`: the standard procedure for building any chapter's voice (wording rules and expressive style, validator and its known harmless messages, parts of at most about 1,200 words, AI Studio recording rules, cutting and quality check, commit/push and definition of done, pitfalls, chapter log). Linked from `CLAUDE.md` and `docs/VOICE.md`.

## Voice: Biomolecules part 1 (bm-focus-01 to 17)
- 17 cards cut from the owner's part 1 recording (Sulafat, manual, expressive wording, welcome greeting on bm-focus-01); shortest pause 0.76 s. Parts 2 to 4 still to be recorded.

## Voice: Biomolecules part 2 (bm-focus-18 to 32)
- 15 cards cut from the owner's part 2 recording (file was unlabelled; assigned to part 2 from its upload time right after part 1 and its length, 347 s for 804 words = 0.43 s/word, same pace as part 1). Shortest pause 0.55 s. Parts 3 and 4 still to be recorded.

## Interactive mode: phone fixes (`site/scripts/interactive.js?v=12`)
- Replaced the text arrows and symbols in the buttons and the "Interactive" pill with inline SVG icons, so phones no longer show coloured emoji.
- Voice now starts by itself on phones: the tap that opens Interactive unlocks the shared audio element (silent clip) before the book animation, and a "Tap anywhere to start the voice" fallback covers a phone that still refuses. Tested in Chromium with an iPhone-style rule (sound only allowed inside a tap): the old script was blocked and stayed paused, the new one plays from the first card; the fallback starts the sound on one tap. Real iPhone Safari was not available in the sandbox, so it has not been tested there.

## Home page showcase + lighter Concept Search laptop on phones
- `site/pages/index.html`: new section `#whats-new` ("Two new ways to revise") with a sliding two-slide carousel (Concept Search, Interactive view), feature lists, buttons, and a real "voice is loading" progress bar fed from `site/assets/audio/manifest.json`. Checked at laptop and phone widths with Playwright (auto-slide, arrows, dots, progress count 191 of 2,600, no page errors).
- `site/pages/concept-search.html`: the Overview laptop no longer plays the lid-opening and orbiting animation on phones and tablets (lagging); it shows the open laptop still. Laptops keep the full effect. Checked: phone lid is at its open angle immediately, laptop lid animates from closed.

## Home page Overview: slider of live laptops (replaces the "What's new" showcase)
- Correction: the `#whats-new` showcase added in the previous entry was not what the owner asked for and is removed (`site/pages/index.html` restored to the state before it). Its entry above is history only.
- `site/pages/index.html` `#overview`: the existing live laptop is now slide 1 of a slider. Slide 2 is a laptop showing a live Concept Search demo (`site/pages/concept-search.html?uvea-demo=1`), slide 3 a laptop showing the Interactive notebook (`site/pages/highlights.html?uvea-demo=1&iv=1`). Swipe on phones, two-finger horizontal swipe on a trackpad, or the frosted round arrow buttons; the whole laptop slides out and the next one slides in already open. The heading changes per slide.
- Below the laptop: a vertical feature list (Highlighted NCERT, Concept Search, Interactive view) with the active row open, dots, and a "Next feature" button that slides on to the next laptop (wraps to the first).
- Only the laptop on screen runs its live demo: the iframes of slides 2 and 3 load when reached and unload after sliding away. Slide 1 keeps the original lid-opening animation.
- `site/scripts/interactive.js?v=14` (+ `site/pages/highlights.html`): silent demo mode (`?uvea-demo=1&iv=1`): no sound, no saved settings, short timed pages; the early "demo = return" exit no longer applies to `iv=1`.
- Tested in Chromium at 1366 px and 390 px (arrow, drag/swipe, wheel, list, "Next feature"; no page errors, no horizontal overflow). Not tested on a real phone.

## Overview slider: smoother, lids animate, no reduce-motion cut-off
- Every laptop opens its lid on arrival (same spring as the first one, GPU transforms only) and closes after sliding away; the Highlighted NCERT demo restarts from the top when you slide back to it.
- Removed the "prefers-reduced-motion" shortcuts from the Overview (slide transition and lid), so devices with reduce-motion on still see the animation.

## Concept Search overview laptop: fast lid on every device
- `site/pages/concept-search.html`: lid opening sped up from 1.8 s to 0.65 s; phones/tablets now open the lid too (only the orbiting chips stay still); reduce-motion no longer skips it.
- Fixed the lid opening before the laptop was on screen (the observer's 120 px margin counted as "visible"); it now opens when more than 35% is really in view. Measured in Chromium: about 0.4 to 0.6 s from first movement to open, on 1366 px and 390 px.

## Laptops fit phone screens
- `site/pages/index.html` Overview: the open laptop was wider than the phone (about 372 px on a 360 px screen, edges cut off) because of the push-in zoom; the zoom is now capped to the screen width, mobile `--w` is 90vw. Measured at 360/390/412/768 px: laptop edges 6 px inside the screen, no horizontal scroll, on all three slides.
- `site/pages/concept-search.html`: orbiting chips no longer make the page wider than the phone (the page was 409 px wide on a 360 px phone and looked zoomed out); header logo and link shrink a little on narrow phones.

## SOPs for every kind of job (`docs/sop/`)
- Added `docs/sop/README.md` (index) and SOPs 00 working rules, 01 chapter build, 02 images, 03 interactive mode, 04 UI changes, 05 testing, 06 release (commit/push/Studio publish), 07 new subject (physics, maths, biology), 08 bugs and feedback. The voice SOP stays at `docs/VOICE_SOP.md` and is linked from the index.
- `CLAUDE.md` now points to the index. Rules of record are unchanged (`docs/STRICT_RULES.md` still wins for chapter content).

## Voice: Biomolecules part 3 (cards 33 to 59)
- Part 3 of 4 (bm-focus-33 to bm-focus-59, 27 cards, 1,351 words) cut from one AI Studio recording (Sulafat, 666 s). Shortest pause used 0.73 s. Median 0.456 s per word (chapter median 0.44). Flagged slightly slow: bm-focus-38 (0.58) and bm-focus-53 (0.55). Cuts cannot be heard from here; listen to those two first. bm now has audio for cards 1 to 59; part 4 (60 to 75) is still to record.

## Voice: Biomolecules part 4 (cards 60 to 75) — chapter complete
- Part 4 of 4 (bm-focus-60 to 75, 18 cards incl. 60a and 68a, 793 words) cut from one AI Studio recording (Sulafat, 375 s). Shortest pause 0.57 s, median 0.431 s per word. Flagged: bm-focus-61 slightly slow (0.57), bm-focus-63 fast (0.35). All 77 Biomolecules cards now have audio (`audio/bm/`, `manual: true`). Cuts cannot be heard from here; listen first to bm-focus-18, 38, 53, 61 and 63.

## Voice: Amines spoken wording and AI Studio parts
- `audio/scripts/amn.json`: hand-written expressive wording for all 141 Amines cards (6,397 spoken words, locked). Validator: only the known greeting message on the first card. Reading choices where the card text has extraction glitches: simple-amine example spoken as diethylamine; 1,4-dichlorobutane named in the hexane-1,6-diamine conversion; copper(I) ion spoken as "C-u-I ion, that is, copper-one ion".
- `audio/pack/amn/`: 29 fallback chunks and `index.json` with 6 parts (22, 26, 29, 25, 26 and 13 cards; 1,034 / 1,120 / 1,096 / 1,043 / 1,126 / 978 words), cut at topic boundaries. Part files sent to the owner; recordings awaited.

## Memory Book: notebook layout, All view and chapter-wise views
- `site/pages/memory-book.html` rebuilt on the same card logic (parser, rules, pointers, KaTeX, "Got it" ticks key `uvea-exceptions`, Recall mode, "Only not learnt") with a new notebook look: two-page spread, printed text, key words handwritten on a yellow marker, ruled paper, red margin line. Opening animation and animated Uvea logo kept.
- New **All** view (every chapter in order, colour banner per chapter, "(continued)" banners) plus coloured chapter tabs on the page edge with card counts. Works for all four tabs.
- Figures are open by default; every card has a "read it here" fold-out with the full original note.
- Phone: one page at a time, tabs scroll sideways, chapter tabs sit in a row under the book.
- Repo clean-up: removed 17 stray `amnX-Y.webm` files and an older `manifest.json` that had been uploaded to the repo root by mistake (byte-identical copies already live in `audio/amn/`; `site/assets/audio/manifest.json` is the real manifest).
- `docs/ARCHITECTURE.md`: added Memory Book rows and section.

## 2026-12-26 (First render without Supabase or font waits)
* Public notes now render from the built-in chapter data while the published Supabase copy loads in the background; the current chapter and concept-search bridge refresh when the data arrives. Studio still loads its private draft before enabling the editor. The Memory Book renders from local seed data first and then refreshes from published content.
* Google Fonts and Memory Book's KaTeX scripts/styles no longer block initial HTML parsing and paint. JavaScript syntax and whitespace checks passed; local browser checks confirmed visible first-screen content on the home, notes and Memory Book pages. Live Supabase timing and real-device low-power behavior are not yet verified.


## UVEA Ultimate: concept books (pilot: Basicity of amines)
- New `site/pages/ultimate.html` (root `ultimate.html` redirects): shelf of concept books and a realistic notebook spread. Left page: NCERT core in printed text with handwritten key words. Right page: Beyond NCERT (own-words summary, credit with licence: Roberts and Caserio via LibreTexts, CC BY-NC-SA 4.0) and "How the exams ask it".
- Problems come one per page with Previous/Next, tabs for JEE Main (6 real, labelled, with source links) and JEE Advanced style (4 original UVEA practice problems; no verified Advanced question with a year label was found). Options are clickable: single answer, multiple correct (Check button) and integer type; each shows right/wrong and the solution. Answers verified against pKb data; a 2025 aggregator page contradicted itself, so its answer was checked by chemistry.
- Data: `site/data/ultimate/index.json` and `amn-basicity.json`. Validator `tools/check_ultimate.py` (RESULT: PASS). Procedure: `docs/sop/09-ultimate-concept-books.md`.
- Home page: simple "UVEA Ultimate" section with a link, placed before Concept Search.
- Tested in Chromium at 1366 and 390 px: no page errors, no horizontal overflow.

## UVEA Ultimate v2: branch tiles, chapters, clean concept cards
- Rebuilt `site/pages/ultimate.html`: Physical / Organic / Inorganic tiles (same colours as Highlighted NCERT), a chapter grid per branch, a clean concept list per chapter, and a concept card with three tabs (Theory, Exam questions, Beyond NCERT). Search is a compact top-bar dropdown with typo tolerance plus a Random concept button. Animated diamond mark, staged entrances, quiet hover motion.
- Replaced the 818 note-title "concepts" with grouped concepts. Amines is curated (16 JEE-style concepts); other chapters use automatic grouping. Assertion-Reason practice is no longer shown as concept cards.
- Exam questions: 7 verified problems in Amines (6 JEE Main with source links plus the JEE Main 2019 Gabriel question) and 4 labelled UVEA practice problems; one Beyond NCERT note with credit and licence.
- New `tools/build_ultimate_v2.py`, `tools/check_ultimate_v2.py`, `tools/ultimate/curated/amn.json`; docs updated (SOP 09, ARCHITECTURE). Tested in Chromium at 1366 and 390 px; no page errors, no horizontal overflow.

## UVEA Ultimate: Haloalkanes and Haloarenes curated
- `tools/ultimate/curated/hal.json`: 18 JEE-style concepts (classification, C–X bond, preparations, physical properties, SN2, SN1, SN1 vs SN2, chirality, elimination, metals, haloarenes, polyhalogen compounds). One real JEE Main 2024 problem (alkyl isocyanide reagent; the answer is worked out by UVEA because the source shows no key).
- Rejected as unreliable: a SATHEE compilation page with generic questions and wrong keys (for example EtMgBr + H2O given as ethanol), and several aggregator pages. A Competishun page lists 34 readable JEE Main 2024 to 2026 haloalkane questions but shows no answer keys, so they are not used until the answers are verified.

## UVEA Ultimate: new logo
- Replaced the generic diamond with a faceted hexagon gem carrying a yellow marker "U", with an electron dot orbiting it (hero) and a matching small icon in the top bar. Shine sweep and sparkles kept. Tested at 1366 and 390 px, no errors.
- Ultimate logo: the "U" is now a glass tube. A teal test liquid flows in through the left arm, fills the U, holds, then drains out of the right arm (6 s loop) with two small bubbles riding the fill. CSS dashoffset and SVG motion only; no layout cost.
- Ultimate opening animation (about 4.5 s, once per browser tab session, Skip button, Esc/Enter or a tap also skips; `ultimate.html?intro=1` replays it): the gem pops in on a deep navy stage, its upper cap swings open like a treasure-chest lid with a golden glow and rotating light rays, gold sparks burst out and "Ultimate" rises out of the gem in shimmering gold, then the stage fades into the page. Not shown when a chapter or branch link is opened directly. Tested at 1366 and 390 px, no errors.
- Ultimate: chapter files and the image map are fetched in the background while a chapter list is open, so concept cards open instantly (measured 10 to 30 ms per screen change in Chromium, no long tasks).

## UVEA Ultimate badge on every top bar
- `site/scripts/ultimate-badge.js`: a navy and gold pill badge (gem with the liquid U, shimmer sweep every 5 s) in the top bar of the home, notes, Concept Search, Memory Book, Contact and Privacy pages. On click the badge grows to fill the screen, then Ultimate opens and replays its treasure-chest opening. Phone widths show the gem only; home top bar and contact/privacy bars tightened so nothing overflows (tested at 1366 and 390 px, no page errors).

## Ultimate: real JEE PYQs only
- Practice questions on UVEA Ultimate must be real JEE Main / JEE Advanced previous-year questions with a source link. Nothing is drafted by us.
- Removed the four "UVEA practice" Advanced-style problems from Amines. Concepts with no real linked question show an honest empty state.
- `tools/check_ultimate_v2.py` now fails any question without an https source link.

## Ultimate: concept book reader + deeper search
- New `site/scripts/uv-book.js`. Opening a concept shows a closed navy book cover that swings open to a notebook two-page spread: contents, theory points (figures taped in), Beyond NCERT, and real previous-year questions (click an option, answer and solution appear). Pages are split by measuring the real content, so nothing is cut. Page-turn animation, arrow keys, Previous/Next buttons. On phones the pages stack as sheets.
- `?ch=<id>&book=1` opens the whole chapter as one book (contents with page numbers, one divider page per concept). Button on every chapter page and on every concept book.
- `v2/search.json` now also holds key terms from the theory (`x`) and question text (`z`) and the question count (`q`), so a search for a term like "oxidation number" finds concepts by their theory terms, not only their titles.
- Book page change is now a clean fade (no overlapping 3D leaf), so two pages are never on screen on top of each other.
- Book page change is a real 3D page flip again: one opaque leaf rotates about the gutter (leaf is a child of the perspective stage, so the 3D works; the old overlapping look came from a CSS filter flattening it).
- Book view: left Topics panel lists every topic (whole chapter book: every concept with its topics) with page numbers; clicking one flips the book to that page and the current topic is highlighted. Shown on screens wider than 1000 px.
- Faster Ultimate animations: opening treasure-chest intro now runs about 2.4 s (was 4.8 s); the book cover opens after 0.4 s and the page flip takes 0.45 s.
- Book polish: leather-look navy cover with double gold-foil border, gold gem, shimmering serif title; page-stack edges, red ribbon bookmark, warmer paper; classier Topics panel (serif, gold rule, gold marker on the current topic).
- Ultimate badge restyled: gem in a gold-ringed round medallion, gold-foil wordmark, fine gold border, soft halo pulse every few seconds and an occasional sparkle; phone shows the medallion only.
- Book figures: when a figure is shown smaller than its real size, a small 'Click to zoom' pill with a moving arrow sits on it ('Tap to zoom' on touch screens). Clicking opens the zoom viewer (new `site/scripts/uv-zoom.js`, same behaviour as the chapter pages: click toggles 150%, wheel/pinch/+/- zoom up to 8x, drag, Reset, Esc closes).

## Ultimate: question collection tools (scrape, link, verify)
- `tools/ultimate/scrape.py` collects real JEE Main / Advanced questions from public pages, PDFs or saved pages into `tools/ultimate/inbox/` (polite, robots.txt aware, stops on 403/429, skips picture-only questions). `link.py` matches each question to a concept by TF-IDF similarity (confident -> `bank/<chapter>.json`, unsure -> `bank/review.json`). `verify.py` marks a question verified after its answer is checked. `build_ultimate_v2.py` now merges verified bank questions (from sources with `publish_ok`) into the concepts. Starter URLs in `tools/ultimate/seeds.txt`. Parser test: `tools/ultimate/test_scrape.py`. Procedure in SOP 09.
- Automatic collection: GitHub workflow `Collect questions` (Actions tab, also every Monday) runs scrape + link on GitHub's computers and saves unverified candidates on the branch `collected-questions`. Nothing reaches the site until verified and merged. scrape.py now skips a failing page and carries on (and stops using a host that answers 401/403/429).
- scrape.py: JEE Advanced papers number questions again for each subject, so the Chemistry third is found by the numbering restart (needs exactly three runs); page numbers like '4/11' are stripped. First official run: JEE Advanced 2020-2025 read (2019 PDFs are scans and need OCR); the NTA JEE Main site refuses automated access (robots.txt 403), so nothing is collected from it.

## 2026-12-29 - Rebuild Unit 8 chapters (gb, iso, pur) from the NCERT PDF
- `gb` (8.1-8.5, 8.7): 46 sections, 177 points, 72 figure crops. `iso` (8.6 only): 12 sections, 28 points, 6 crops. `pur` (8.8-8.10): 36 sections, 128 points, 24 crops. All use 8.x numbering, tables, "Selected NCERT Exercises: Quick Answers" (non-NCERT answers labelled Added) and a final "Summary Wrap-Up Points" section.
- Applied with `tools/apply_chapter.py` to `seed-chapters.json`, `seed-images.json` and `highlights.html` together; `check_chapter.py` PASS for all three; render check: card count = point count, 0 tables in paragraphs, 0 page errors.
- Old Unit 9 material in `iso` (conformations, cis-trans) was parked in the worker output only; bring it back with the Unit 9 (`hc`) rebuild. `site/assets/audio/iso/` recordings no longer match the text.
- After publishing: owner must Publish gb, iso, pur through Studio.

## 2026-12-29 - p-Block Class 12: missing highlight types added
- Chapter `p12` had 286 yellow, 17 ★ must-know, 7 blue, 1 red and 1 green highlight across 307 cards. Added, by a rule-based pass, 16 blue special terms (named acids, processes), 10 red exceptions ("does not…", "anomalous…") and 9 green numbers (pm, K, °C, %) in 34 cards, at most one of each type per card and never inside tables or existing highlights. Highlighted words 16.6% -> 17.6%. Checker PASS. Edited in `seed-chapters.json` and the `p12` block of `highlights.html` together.

## 2026-12-29 - p-Block Class 12: more ★ must-know
- 68 headline cards (key trends, reactions, structures, selected answers and all eight Summary cards) now use ★ `m1` instead of `m2` for their main phrase: ★ cards 17 -> 85 of 307. Checker PASS. Edited in `seed-chapters.json` and `highlights.html` together.

## 2026-12-29 - New chapter content wired into every feature
- Rebuilt Ultimate v2 data (`tools/build_ultimate_v2.py`) so `gb`, `iso`, `pur` and `p12` use the new notes: GOC 30 concepts, Isomerism 4, Purification and Analysis 28, p-Block 41; search index refreshed; `check_ultimate_v2.py` PASS.
- Removed the 32 `iso` entries from `site/assets/audio/manifest.json`: those recordings were made for the old text, so interactive mode now shows `iso` cards without voice until the new text is recorded. The old files in `site/assets/audio/iso/` are unused.
- Concept Search and Memory Book read the chapter data directly, so they pick the new content up without a rebuild (Concept Search finds "Kjeldahl" from the new `pur`).
- The old Ultimate v1 data (`site/data/ultimate/chapters/`, `tools/build_ultimate.py`, `check_ultimate.py`, `check_ultimate_images.py`) is no longer used by the site and was not regenerated; its checks fail for `pur`.

## 2026-12-29 - Live mapping mechanism and SOP 10
- `tools/sync_content.py` checks (and with `--fix` rebuilds) everything derived from the notes: seed vs `highlights.html` for all 26 chapters, image keys/files, voice entries vs card text (snapshot `site/data/audio-text-snapshot.json`), Ultimate v2 data, Ultimate checker.
- `.github/workflows/sync-content.yml` runs it on every push to `main` that changes notes, images, curated Ultimate files or the question bank, commits the rebuilt data (`[skip ci]`) and fails visibly if something still disagrees.
- New `docs/sop/10-content-mapping.md`, indexed in `docs/sop/README.md`; rule added to `CLAUDE.md`; `docs/ARCHITECTURE.md` file table updated.

## 2026-12-30 - Fix: concept pages and chapter books failed for gb, iso, pur, p12
- Cause: Ultimate concept pages read `site/data/ultimate/chapters/<id>.json` and `images.json`, which were not rebuilt after the chapters changed, so concept section numbers pointed at sections that no longer existed ("This page could not load"). Regenerated them with `tools/build_ultimate.py` (now also accepts `data:` image sources used by p12).
- `tools/sync_content.py` now rebuilds and checks these files too (and the workflow commits `site/data/ultimate`). Smoke test: 26 chapters x 4 routes (chapter, whole-chapter book, first and last concept) = 104 pages, none failing. SOP 10 corrected.

## 2026-12-30 - Video lectures (Unit 6, Haloalkanes and Haloarenes)
- New player `site/pages/lecture.html`: UVEA logo that draws itself, handwritten whiteboard with a pen, camera that moves between topics, lecture list, play/seek/speed/script/full screen, end card with Next lecture, logo watermark on the board. Nine lectures (`site/lectures/hal/lecture-1.js` ... `lecture-9.js`), one file each so each can get its own voice. Voice is attached per lecture in `site/data/lectures/manifest.json`; until then the lecture plays silently ("Voice not added yet").
- After Interactive (chooser or the floating pill), chapters that have lectures show a blurred "Cards / Video lectures" choice; other chapters go straight to Cards.
- `tools/check_lectures.py` (run by `sync_content.py`) and `docs/sop/11-video-lectures.md`.
- The lecture scripts are AI Studio output and have not been checked line by line against NCERT: check each lecture before adding its voice.

## Trial video lecture: Amines (Unit 9, Lecture 1)
- `tools/lectures/gen.py` builds a lecture script AND its narration text from one spec, so the board writing and the voice are timed together. `tools/lectures/amn_1.py` is the spec for Amines Lecture 1 (structure, classification, nomenclature, intext 9.1/9.2).
- Output: `site/lectures/amn/lecture-1.js` + `lecture-1.narration.md`; `amn` added to `site/data/lectures/manifest.json` (so Amines now shows the Cards / Video lectures choice). Voice not recorded yet.
- Checked: `check_lectures.py` PASS, `sync_content.py` PASS, screenshots of every scene.

## Video lecture: Biomolecules (Unit 10, Lecture 1)
- Added `site/lectures/bm/lecture-1.js` (AI Studio output, 20 cues, 915 s, whole chapter; narration is in the comment at the top of the file). The three attachments were joined into one file.
- `bm` added to `site/data/lectures/manifest.json`; Biomolecules now shows the Cards / Video choice. Voice not recorded yet.
- Checked: `check_lectures.py` PASS, `sync_content.py` PASS, no text outside any camera box, screenshots of cues 3 and 5.


## Lab-manual additions: bullets and highlights
- The lab-manual cards added by `fd4ca69`/`685cab8`/`dd56207` (pur, kin, alc, ald, amn, hc, ar, sol, hal, sa, colloid, ogtest) were plain paragraphs with no highlights. 156 of them are now bullet lists (`<ul><li>`) and 44 got highlights (★ must-know, yellow terms, blue names/reagents, red exceptions/cautions, green numbers), with `tags: "k"` set where a mark exists. Wording is unchanged.
- `seed-chapters.json` and `highlights.html` kept identical (a first pass over-matched identical text in 8 old pur cards; repaired). `sync_content.py --fix` rebuilt Ultimate data; sync PASS.
- Checker: pur, kin, ogtest, colloid, sa PASS. Still failing and not touched: the structure rules on chapters whose lab section was added after the Summary ("last section must be Summary Wrap-Up Points") plus older word-count failures in amn, hc, ar, sol, hal, alc, ald.

## Lab-manual cards: more ★ and one-concept headings
- 111 lab-manual cards that had only yellow terms now start with a ★ must-know highlight; 163 of the 190 added cards carry at least one ★ (the rest are link, table and one-line summary cards).
- 39 vague point headings were renamed so each names one concept (for example "Observations and precautions" → "Precautions for paper chromatography", "Comparison of observations" → "Functional-group tests compared", "Source and reading route" → "Where to find the full test list"). Card text unchanged, ids unchanged.
- seed, `highlights.html` and Ultimate data rebuilt; `sync_content.py` PASS; checker PASS for pur, kin, ogtest, colloid, sa.

## Site polish: header overlap, Memory Book scroll, privacy notice
- Highlighted NCERT: the centred banner overlapped the Concept button between 1100 and about 1450 px wide; it is now centred only from 1500 px and sits on its own row below that (checked at 1100, 1280, 1440, 1600).
- Memory Book: the book's side tabs pushed the page 9 px wider than the screen on desktop (sideways scroll); fixed (checked at 1280, 1024).
- Privacy policy: the local-storage paragraph listed only the sound preference; it now lists the real items (sound, Memory Book ticks, Concept Search tour flag, video-lecture progress, session-only intro flag). "Last updated" set to December 31, 2026.

## Biomolecules lecture: structures redrawn
- The three crude sketches in `site/lectures/bm/lecture-1.js` (a Fischer outline, two plain rings with a loose "O", a bare five-sided shape) are replaced with proper drawings, checked on screen scene by scene:
  - D-glucose Fischer projection (C2 OH right, C3 left, C4 right, C5 right) beside D-glyceraldehyde with the C5 / C2 OH circled, plus the D/L rules.
  - α- and β-D-glucopyranose Haworth rings with every substituent (C1 anomeric OH down / up, C2 down, C3 up, C4 down, CH₂OH up).
  - D-fructose open chain (keto group at C2) and α- and β-D-fructofuranose.
  - New scenes for sucrose (α-1,2 link, fructose drawn rotated), maltose (α-1,4, free hemiacetal OH marked) and lactose (β-1,4, galactose C4 OH up), each with its text moved onto its own scene.
- Camera boxes for the affected scenes were enlarged; the scene at 274 s was split into four. Narration timing is unchanged. `check_lectures.py` and `sync_content.py` PASS.
- Still text only (no drawings): amino acids, zwitterion, peptide bond, nucleotides and base pairs.

## Biomolecules lecture split into six lectures
- `site/lectures/bm/lecture-1..6.js` (≈2:15–4:20 each) replace the single 15-minute lecture: Carbohydrates I; Carbohydrates II; Proteins; Denaturation, Enzymes & Vitamins; Nucleic Acids; Hormones & Exercise Highlights. Manifest `bm` now lists six lectures.
- Gaps found by checking the chapter notes against the lecture were filled with new scenes: Table 10.2 (20 amino acids, symbols, side chains, essential ones), amino acid / zwitter ion and peptide bond (glycylalanine) drawings, ribose vs deoxyribose, nucleoside / nucleotide, phosphodiester link, A=T / G≡C, and Benedict's test.
- `docs/AI_STUDIO_LECTURE_PROMPT.md` now has hard accuracy rules (fixed structure conventions, no guessing, coverage list, overlap and camera-box checks).
- `check_lectures.py` (16 lectures) and `sync_content.py` PASS.

## Purification lecture 1 (from AI Studio) + prompt
- `site/lectures/pur/lecture-1.js`: "Unit 8 — Lecture 1: Purification I" (252 s, 6 camera cues: why purify and the five techniques, sublimation, crystallisation, its refinements, simple distillation, Fig. 8.5 apparatus). Written by Google AI Studio from `docs/AI_STUDIO_PUR_PROMPT.md` (six-lecture plan for the chapter); narration and coverage list kept in the file header. Added `pur` to `site/data/lectures/manifest.json`. Checked on screen; one box enlarged so the mother-liquor text no longer touches its border. `check_lectures.py` and `sync_content.py` PASS.

## Purification lecture 2 (from AI Studio)
- `site/lectures/pur/lecture-2.js`: "Unit 8 — Lecture 2: Purification II" (268 s, 6 cues): fractional distillation, Figs. 8.6/8.7 set-up and columns, reduced pressure (Fig. 8.8), steam distillation (Fig. 8.9), differential extraction (Fig. 8.10), when-to-choose-which table. Manifest `pur` now lists two lectures. After on-screen review: moved the stopcock/capillary and steam-generator labels clear of the lines, moved the thermometer arrow, enlarged the continuous-extraction box. `check_lectures.py` and `sync_content.py` PASS.

## Purification lectures 3 and 6 (from AI Studio)
- `site/lectures/pur/lecture-3.js` "Chromatography" (266 s: principle, column Fig. 8.11, TLC Fig. 8.12 with Rf, paper Fig. 8.13, exercises, summary table) is added to the manifest. Labels in the column scene were moved clear of each other.
- `site/lectures/pur/lecture-6.js` "Quantitative Analysis II" (344 s: Kjeldahl, Carius, sulphur, phosphorus, oxygen, CHN, Dumas vs Kjeldahl, unit summary; Problems 8.22–8.24) is in the repo but NOT yet in the manifest, because lectures 4 and 5 (their code was not received) must be added first (the manifest needs 1..N in order). Lectures 4 (Qualitative Analysis) and 5 (Quantitative Analysis I) have narration headers only.

## Purification lectures 4, 5 and 6 listed: all six lectures now complete
- AI Studio sent the narration and camera cues for Lectures 4 and 5 twice, but never the drawing code (a "Code" placeholder). So `site/lectures/pur/lecture-4.js` (Qualitative Analysis: C/H test, Lassaigne's test, N, S, halogens, P, summary table) and `lecture-5.js` (Quantitative Analysis I: C and H with the Fig. 8.14 train, Problem 8.20, Dumas method, Fig. 8.15 apparatus, Problem 8.21) were drawn here from the AI Studio narration (generator: `tools/lectures/pur_4_5.py`; content from the chapter notes). Lecture 6 (AI Studio) is now listed. Manifest `pur` = 6 lectures. `check_lectures.py` and `sync_content.py` PASS.

## Lecture outline: sections, progress bar, lecture and section list
- `site/pages/lecture.html`: new bar under the top bar with "Section N of M · name", one clickable progress segment per section (filling as the lecture plays) and "Lecture x% · Chapter y% covered". The Lectures drawer now lists every lecture with its sections (expand with the arrow; ticks for finished lectures and sections; tap a section to jump, also into another lecture), with a chapter progress bar. Camera position accounts for the extra bar. Undrawn strokes are hidden (no more stray dots before a line is drawn).
- `tools/lecture_sections.py` writes `sections` for all 22 lectures into the manifest (name = cue title, else the scene heading, else caption; a few overrides). `check_lectures.py` now fails if sections are missing or out of step with the camera cues. SOP 11 and both AI Studio prompts mention that each cue needs its own heading.

## Video lecture player rebuilt YouTube-style (mobile first)
- `site/pages/lecture.html`: the player is now a video frame with an overlay that shows on tap / mouse move and hides while playing. Centre: previous section, back 10 s, play/pause, forward 10 s, next section. Bottom: section label, a seek bar made of one segment per section (drag to scrub, tooltip "time · section"), time, speed menu (0.75 to 2x), CC script, Fit/Focus, full screen, and (wide screens) previous/next lecture.
- Skip: double-tap left / right third = -10 / +10 s (keep tapping to keep skipping), double-tap middle = play/pause, single tap = show/hide controls; "Next lecture" chip in the last 12 s; resume position saved per lecture (`uvea-pos:<ch>:<n>`) with a "Resume from m:ss" button on the start card. Keys: Space/K, arrows +-5 s, J/L +-10 s, Shift+arrows sections, Shift+N/P lectures, F, C, 0-9, Home/End.
- Phone held upright: 16:9 video on top, lecture + section list always open underneath (current section scrolls into view). Phone sideways / desktop: the video fills the screen, Lectures opens as a side panel.
- Focus camera: on small screens, when a whole scene would be too small to read, the camera zooms to a readable size and follows the pen (Fit button shows the whole board instead). Big screens still fit the whole scene.
- Full screen targets the video frame (iPhone fallback: CSS full screen; tries to lock landscape).
- `?test=1` exposes `window.__uv` (seek/state) for Playwright only.

## Automatic lecture voice for every chapter; player loads instantly
- `tools/make_lecture_audio.py` + `.github/workflows/lecture-audio.yml`: writes Hinglish wording, makes one voice clip per cue (Gemini), joins them into one small mp3 per lecture and records `audio` + `cueDur` in the manifest. Runs on push of a lecture, daily, or by one click in GitHub Actions. Uses GitHub secrets only (several Gemini keys used in turn, no GitHub token). Cached by fingerprint, so finished cues are never redone and the Hinglish text can be edited in `site/data/lectures/hinglish/`. Settings: `site/data/lectures/audio-settings.json`.
- The earlier in-browser voice maker (asked for a Gemini key and a GitHub token on the page) is removed. Its p-Block cue WAVs were converted to the new format (`tools/make_lecture_audio.py p12 --offline`).
- `lecture.html`: the player gets the real cue lengths from the manifest (no decoding or re-encoding in the browser), starts loading the voice at once, clears the old board and stops the old voice when another lecture opens (this was the "Lecture 1 audio plays in Lecture 2" bug), tries to start by itself, and a tap on Start before the board is ready now starts it as soon as it is ready. Section list times and lecture length use the voiced lengths.

## p-Block lectures: drawing calls fixed; lecture list shows voice status
- `site/lectures/p12/*`: 91 `handHighlight` calls had an extra height argument (start and duration were read wrongly, so highlights drew far too slowly / late) and 6 `handCircle` calls used the wrong argument order. Fixed; `check_lectures.py` now passes for all 37 lectures.
- `lecture.html`: every lecture is always listed. Lectures without voice show "Voice not added yet", partly voiced ones "Voice partly added"; nothing is hidden.

## Lectures: NCERT figures, camera framing, sharper text, mechanism arrows
- `tools/lecture_figures.py` -> `site/data/lectures/figures.json` (73 parts in 23 lectures): the NCERT figure, table, example or scheme for a part is shown first (large for about 5 s, then a small tappable card at the top right). Found from "Fig./Table/Example/Problem x.y" in the narration, caption or board text, plus a hand list for mechanisms (SN1, SN2, elimination, Grignard, aryl substitution and so on).
- Camera: each part is framed to the planned area plus everything actually drawn in it, so nothing is cut at the corners (14 of 219 parts were clipped before).
- Sharpness: removed `will-change: transform` from the board layer (it froze the raster size, so text went soft after zooming or full screen) and set `text-rendering: geometricPrecision`.
- New drawing function `handCurve` (curved electron-flow arrow) for mechanisms; `check_lectures.py`, the AI Studio prompt (MECHANISM RULES M1-M4) and SOP 11 updated.
