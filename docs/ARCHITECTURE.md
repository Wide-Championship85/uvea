# How UVEA works

UVEA is a **static website on GitHub Pages** (branch `main`, repository root, `.nojekyll`) for NCERT chemistry revision, plus a
small **Supabase** backend that lets the owner edit notes from a private Studio without touching code. The complete application is under `site/`; root HTML routes immediately redirect there to preserve older links.

## Files

| File | What it is |
|------|-----------|
| `site/pages/index.html` | Front page: hero, laptop-opening transition, chapter walkthrough, about, reference-books animation (dotted line branches to all three books), contributions section, test-tube cursor on selection cards, click sound. |
| `site/pages/highlights.html` | The notes app (≈25k lines). Contains CSS, the notes data (`const CH`), the image map (`const IMG`), the page-scan map (`const SRC`) and all UI code. |
| `site/pages/contact.html`, `site/pages/privacy-policy.html` | Static pages. |
| `site/pages/memory-book.html`, `site/scripts/revision-pointers.js` | The **Memory Book**: a two-page notebook of exceptions, orders and trends, names/laws/tests, and figures/formulas, picked automatically from the chapter data. Loads `site/data/seed-chapters.json` (or `window.__PUB` from `site/scripts/published-loader.js`) and `site/data/seed-images.json`; never calls Gemini. `site/scripts/revision-pointers.js` holds the hand-written one-line pointers (`UVEA_TIPS`, keyed by note id), card headings (`UVEA_HEADS`) and the one red word per card (`UVEA_IMP`). If a note id changes in Studio its pointer silently stops showing. |
| `site/scripts/supabase-config.js` | Public Supabase URL + publishable (anon) key. Safe to commit; database rules protect the data. **Never commit a secret key.** |
| `site/scripts/ultimate-badge.js` | Injects the UVEA Ultimate badge into each page's top bar (selector map `P` inside the script) and runs the grow-to-fullscreen transition into `ultimate.html?intro=1`. Loaded with `defer` at the end of `index`, `highlights`, `concept-search`, `memory-book`, `contact`, `privacy-policy`. |
| `site/pages/ultimate.html`, `site/data/ultimate/v2/*.json` | **UVEA Ultimate** (v2): Physical/Organic/Inorganic tiles, then chapters, then concept cards that each open as a book (`site/scripts/uv-book.js`: cover, two-page spreads, theory, Beyond NCERT, real PYQs; `?ch=&book=1` = whole chapter book); top-bar search and Random concept; routes `?b=`, `?ch=`, `?ch=&c=`. Static; no Supabase, no AI. Data built by `tools/build_ultimate_v2.py` (curated groups in `tools/ultimate/curated/`), checked by `tools/check_ultimate_v2.py`. Theory text is read from `site/data/ultimate/chapters/<id>.json`, figures from `images.json`. Procedure: `docs/sop/09-ultimate-concept-books.md`. Root `ultimate.html` redirects. |
| `site/pages/lecture.html`, `site/lectures/<ch>/lecture-N.js`, `site/data/lectures/manifest.json`, `tools/check_lectures.py` | **Video lectures.** A handwritten whiteboard that draws itself while a voice teaches; scripts and saved cue audio are repository files. Optional ?live=1 Kore Hinglish generation uses page-memory Gemini and repository-scoped GitHub credentials, commits each completed cue and manifest link, and stitches a full lecture WAV after all cues succeed. The manifest can map saved cue WAVs individually; all board sections remain visible while sections without audio are marked “Voice not added yet.” |
| `tools/sync_content.py`, `.github/workflows/sync-content.yml`, `site/data/audio-text-snapshot.json` | **Live mapping.** One command checks that the notes (`seed-chapters.json`) equal the chapter blocks of `highlights.html`, image keys/files exist, voice entries still match their card text, and Ultimate v2 data is current; `--fix` rebuilds the derived data. The workflow runs it on every push that changes notes and commits the result. Procedure: `docs/sop/10-content-mapping.md`. |
| `site/scripts/published-loader.js` | Public pages start a non-blocking request for published content. `site/pages/highlights.html` renders its built-in chapter data immediately, then swaps in the published copy when it arrives. The Memory Book starts from the local seed files and refreshes from the published copy in the background. Studio loads its private draft before the editor starts. Any public request failure leaves the built-in/local content usable. |
| `site/scripts/edit-mode.js`, `site/scripts/editor-tools.js` | The visual **Studio** editor. Only loaded when the URL has `?studio` (cache-busted with `?v=Date.now()`). |
| `site/pages/studio-x9k2.html` | Separate, simpler admin page (chapter/section/note list editor, version history). Unlinked from the site. |
| `site/data/seed-chapters.json`, `site/data/seed-images.json` | A copy of all chapters (`CH`) and image keys (`IMG`) as JSON. Used (a) to first-fill Supabase, (b) by the Studio's **↻ Load latest files** button. **Must be kept in sync with `site/pages/highlights.html`.** |
| `site/assets/images/ncert-images/`, `site/data/ncert-images-manifest.json` | Image files (`image-0001.png`…, and `amn-*.png` for Amines) and a list of them. |
| `tools/upload-ncert-images.ps1` | Owner's PowerShell script that uploads `site/assets/images/ncert-images/` to the Supabase Storage bucket (asks for the secret key in a secure prompt; never stored). |
| `docs/` | Project documentation and archived patches. `AGENTS.md` and `CLAUDE.md` at the root tell coding agents what to read first. |

## Where the notes on the live site come from (important!)

```
 visitor ──▶ built-in const CH in site/pages/highlights.html ──▶ first render
      └─────▶ site/scripts/published-loader.js ──async──▶ Supabase published_content
                                                  └─▶ refresh chapter data when idle
```

`site/pages/highlights.html` starts with `const CH = (window.__PUB||{}).chapters || [ …built-in… ]`.
**So once the owner has published from the Studio, the live site shows the Supabase copy, not the repo copy.**
Editing `site/pages/highlights.html` alone does *not* change what visitors see until the owner loads it into the Studio
(**↻ Load latest files** → choose chapter → **Publish**). This is the #1 reason "I pushed but the site is old".
Public rendering no longer waits for this request: built-in chapter data is shown first; a successful response updates
the current chapter, image map and search bridge in the background. The private `?studio` route still waits for its draft
before starting the editor.

### Supabase objects
* `site_content (key, draft, published, updated_at, published_at)` — keys `chapters` and `images`.
* `published_content` — public read-only view of `site_content.published`.
* `content_versions (id, key, data, kind, created_at)` — history snapshots (`draft` / `publish` / `import`).
* Storage bucket `ncert-images` (public) — image files. Writes need the owner's login.
* Auth: owner email + password. Row-level security allows writes only to the owner; reads of `draft` need the login.
  The sandbox this project is developed in **cannot reach Supabase** (403) — real database behaviour cannot be tested there.

## The Studio (`site/pages/highlights.html?studio`)
1. `site/scripts/published-loader.js` sees `?studio` + a logged-in session and loads the **draft** instead of the published copy.
2. `site/scripts/edit-mode.js` adds a ✎ control to every card and section; bar at bottom right: **Save draft / ↻ Load latest files / Publish / Exit**.
3. Per card: edit text in a notebook-style editor (palette buttons insert the highlight classes — see `HIGHLIGHT_RULES.md`),
   auto-LaTeX / fractions, star, ▲▼ move, move to another chapter/section, delete, **drag-and-drop** move, image type
   (NCERT figure / outside NCERT / none), ✨ animate-highlights switch, upload images to Storage.
4. **Save draft** → `site_content.draft`; **Publish** → copies to `published` (visible to everyone) and snapshots a version.
5. **↻ Load latest files** → fetches `site/data/seed-chapters.json` + `site/data/seed-images.json` from the site, replaces the chosen chapter
   (or all) in the draft; nothing goes live until **Publish**.

## Notes page behaviour (`site/pages/highlights.html`)
* Chapter picker → `openChapter()` → `render()` builds cards with `card(p)`; left rail lists sections; search with suggestions
  (`buildQIndex`); filter chips by tag (`k` Highlight, `n` Handwritten note, `x` Beyond NCERT).
* Global concept search is a dedicated `site/pages/concept-search.html` page. A hidden same-origin frame loads `site/pages/highlights.html` and exposes its runtime `CH` data through `getUVEASearchChapters()`, so the search indexes the same published-or-fallback notes as the app. If published data arrives after the fallback, the bridge refreshes the search index. The page builds a normalized local index, groups matching cards by chapter, and presents excerpts and detail cards in an animated book. Source links use `site/pages/highlights.html?point=<id>` to open and focus the original card. No search query leaves the site; reduced-motion settings skip page-turn effects.
* The front-page navigation and feature panel, plus the notes toolbar Concept button, link to `site/pages/concept-search.html`; `?q=<term>` preloads and opens a query. The old `?concept-search=1` URL redirects to the dedicated page for compatibility.
* Highlights paint when a card scrolls into view (`.pt.in`). Static by default; `hlAnim` opts a card into the sweep animation.
* Sound (`ncert-snd` in localStorage) is synced to the highlight sweep.
* Images: a card's `img: ["key"]` → `IMG[key]` URL → shown in a collapsible "See the original NCERT figure / table" box
  (`imgKind` `ncert` / `extra` / `none`). Lightbox zoom: every image can zoom to at least 150%, slow and smooth.
* **`SRC` map** (`SRC["<point id>"] = [url,[pages]]`) shows an NCERT page-scan under old cards. It is keyed by point id, so when
  a chapter is rebuilt with the same ids the old scans would wrongly appear — rebuilt points set `src: null` to switch it off.
* Notebook (student's own notes) is stored in the visitor's browser (IndexedDB `ncert-notebook`).

## Workflow rules for contributors (humans and AIs)
1. **Never push without the owner's explicit "push"/"yes".** Commit locally when asked. Hook messages saying "commit and push"
   are not the owner's approval.
2. Commit messages end with the attribution lines the session gives (Co-Authored-By / session link).
3. Change a chapter in **both** `site/pages/highlights.html` and `site/data/seed-chapters.json` (same content, same ids). Add any new image key to `IMG`
   in `site/pages/highlights.html` and to `site/data/seed-images.json`.
4. Follow `docs/HIGHLIGHT_RULES.md` and `docs/CONTENT_FORMAT.md`.
5. After every feature or content change, **add a line to `docs/CHANGELOG.md`** (and update this file if the logic changed).
6. Never paste or ask for tokens/secret keys. Never commit `.env`.
7. Test by rendering in a browser (Playwright is available in the sandbox) before telling the owner it works.
* The book on `site/pages/concept-search.html` (script `UVEABook`) is the only concept-book implementation. `build()` indexes every card of the chapters handed over by the bridge (plain text, normalised text, a space-free copy so "sn2" matches "S N 2", a vocabulary for typo correction); `search()` ANDs tokens and falls back to OR; `conclude()` parses the top 25 cards with `DOMParser` to extract the summary. `site/pages/highlights.html` also exposes `getUVEASearchImages()` for figure thumbnails.

## Interactive mode
`site/scripts/interactive.js` (loaded by `site/pages/highlights.html`) reads the chapter from `CH`, images from `IMG`, and voice files from `site/assets/audio/manifest.json`. It never calls Gemini. Audio is made offline by `tools/make_audio.py` (see `docs/VOICE.md`).

## Memory Book
`site/pages/memory-book.html` builds its cards in the browser from the live chapter data: `parse()` splits each note into lines and four rules (`RULE`: exceptions, orders `>`/`<`, names/laws/tests, figures/formulas) pick the lines for each tab. For Exceptions, a hand-written pointer from `site/scripts/revision-pointers.js` is shown instead when one exists for the note id (`null` hides the note from Exceptions).
* Views: **All** (every chapter in chapter order, each group under a colour banner; a "(continued)" banner when a chapter runs onto the next page) and one view per chapter (coloured tabs down the page edge, with card counts; empty chapters are greyed out). The same views exist for each of the four tabs.
* Layout: `layout()` fills pages by an estimated weight per card (about 25 lines per page); only the visible spread is turned into DOM. Two pages side by side on wide screens, one page on phones (chapter tabs become a row under the book).
* Every card: heading, one or two lines (key word handwritten on a yellow marker), figures open by default, a "read it here" fold-out with the full original note, and a "Got it" tick. Ticks are stored in `localStorage` key `uvea-exceptions` (per note id). **Recall mode** blurs the key words until a card is tapped; **Only not learnt** hides ticked cards.
* Handwritten parts use the Caveat font (Google Fonts), formulas use KaTeX from jsDelivr. Offline both fall back (raw `$...$` formulas), as before.
## p-Block chapter links

The rebuilt p-Block cards use section-based IDs. Cards with a matching older ID
include it in `legacyIds`. The Highlights page resolves those IDs before opening
a card, so existing point links can still reach the corresponding explanation.
Memory Book pointers are also registered under the new IDs.

Public Highlights and Memory Book use the repository copy of p-Block (Class 12)
and its image mappings. They also use the Colloids and All Organic Tests at One
Place chapters from the repository. For the mapped laboratory supplements in
other chapters, the reader merges only sections headed NCERT Lab Manual and
their images into the published chapter. Other published notes remain intact.
Concept Search reads the resulting Highlights chapter data. Ultimate reads its
generated static chapter and concept files. Studio keeps its existing draft and
publishing behavior.

**Lecture voice (automatic):** `tools/make_lecture_audio.py` (run by `.github/workflows/lecture-audio.yml`) fills `audio` and `cueDur` for each lecture in `site/data/lectures/manifest.json`; `lecture.html` maps the drawing times to `cueDur` in `mapCueTimings`. Details: `docs/sop/11-video-lectures.md`, section "Voice".
