# SOP 10 - Live mapping: new or changed content must reach every feature

**Goal:** when any chapter text, figure or question changes, every UVEA feature shows it. Nobody should have to remember which files to touch.

## Where content lives and what reads it
| Layer | Files | How it stays in step |
|---|---|---|
| **Source of truth** | `site/data/seed-chapters.json`, `site/data/seed-images.json` | Edited only through `tools/apply_chapter.py` (or the Studio, then "Load latest files" in reverse is not allowed: the repo wins). |
| Notes page, Overview, chapter picker | chapter blocks + `IMG` map inside `site/pages/highlights.html` | Written by `apply_chapter.py` together with the seed. `sync_content.py` fails if they differ. |
| Concept Search, Memory Book | read the chapter data live (hidden frame of `highlights.html`, `seed-chapters.json`) | Nothing to rebuild. |
| UVEA Ultimate (concept pages, books, search, "read the whole chapter") | `site/data/ultimate/v2/*.json` (concept lists) **and** `site/data/ultimate/chapters/<id>.json` + `images.json` (the full notes a concept page reads) | **Derived.** Rebuilt by `tools/build_ultimate.py` and `tools/build_ultimate_v2.py`; `sync_content.py --fix` runs both. If only one of the two is stale, concept pages show "This page could not load". |
| Interactive-mode voice | `site/assets/audio/manifest.json` | A recording belongs to the card text it was made for. When that text changes, `--fix` drops the entry so the card plays without voice instead of the wrong voice. Re-record with `docs/VOICE_SOP.md`. |
| Live copy for visitors | Supabase (`published`) | Published from the Studio (`?studio` after signing in on `studio-x9k2.html`) - see SOP 06. Not reachable from the sandbox. |

## The mechanism
1. `python3 tools/sync_content.py` - **check only.** Prints `RESULT: PASS`, or one `PROBLEM:` line per mismatch (seed vs highlights.html, image key or file missing, stale voice entry, Ultimate v2 out of date, Ultimate checker fails).
2. `python3 tools/sync_content.py --fix` - rebuilds the derived data (Ultimate v2, voice list, `site/data/audio-text-snapshot.json`), then check again.
3. GitHub workflow `.github/workflows/sync-content.yml` ("Sync content") runs `--fix` on every push to `main` that touches the notes, images, curated Ultimate files or the question bank, commits the rebuilt data as `uvea-sync` with `[skip ci]`, then runs the check. A red run means something needs a person.

## Procedure for any content change
1. Make the change with the right tool (`apply_chapter.py` for chapters; SOP 01/02 for the work itself).
2. `python3 tools/check_chapter.py <id>` -> `RESULT: PASS`.
3. `python3 tools/sync_content.py --fix` -> `RESULT: PASS`; commit everything it changed together with the content.
4. Look at the chapter in Ultimate (`ultimate.html?ch=<id>`), Concept Search (search a new term) and the notes page.
5. After the push (owner approval only): publish through the Studio; then open the live site. If the workflow made a commit, `git pull` before your next change.

## Adding a new feature that reads chapter content
- Prefer reading `seed-chapters.json` / the live chapter data at run time (nothing to keep in step).
- If it needs derived data, put the build in `tools/`, call it from `sync_content.py`, and add its check there. Document it in the table above.

## Pitfalls
* Never edit `site/data/ultimate/v2/*` by hand; it is overwritten.
* Never edit only `seed-chapters.json` or only `highlights.html`; `sync_content.py` will fail. Use `apply_chapter.py`.
* Changing a card's text silently invalidates its recording; the voice list is cleaned by `--fix`, not by hand.
* Never assume a data folder is unused: Ultimate concept pages still read `site/data/ultimate/chapters/` and `images.json`. Only `check_ultimate.py` / `check_ultimate_images.py` (old registry checks) are not kept in step.
* After a rebuild, open one concept page and the whole-chapter book of every changed chapter (Playwright over a local `python3 -m http.server`; `file://` cannot fetch JSON).
* Supabase and Google Fonts are unreachable from the sandbox; say so instead of claiming a live test.
