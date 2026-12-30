# Instructions for AI agents working on UVEA

Read these before changing anything:
0. **`docs/STRICT_RULES.md` — THE MAIN SOURCE OF RULES. Read it first and obey it literally; it overrides every other doc where they differ.**
   Every chapter change must end with `python3 tools/check_chapter.py <chapter-id>` printing `RESULT: PASS`, plus the render and screenshot checks it lists.
1. `docs/HIGHLIGHT_RULES.md` — **mandatory rule set for highlighting text** (★ must-know, yellow important statement, blue special term,
   red exception, optional green number). Follow it whenever you write or edit notes; tell the owner if you deviate.
2. `docs/CONTENT_STYLE_GUIDE.md` — **how every content change must be made, derived from the Solutions chapter** (section headings, point titles, order, tables, no cut lines, summary section, images).
   `docs/CONTENT_FORMAT.md` — chapter/note data format and writing style (reference chapter: Solutions, `sol`).
3. `docs/UI_RULES.md` — site-wide UI rules (e.g. the ticker bar runs at one fixed medium speed on every chapter).
   `docs/ARCHITECTURE.md` — how the site works, **why live content can differ from GitHub (Supabase)**, Studio, workflow rules.
4. `docs/CHANGELOG.md` — what was built and when.
0b. `docs/sop/README.md` — **index of the SOPs (one procedure per kind of job: chapter build, images, voice, interactive mode, UI changes, testing, release, new subject, bugs). Open the one that matches the job and follow it step by step.**
5. `docs/VOICE_SOP.md` — **mandatory step-by-step procedure for building the voice (audio) of any chapter** (wording rules, parts, AI Studio recording, cutting, quality check, commit and push). Follow it for every chapter; `docs/VOICE.md` has the background.

Non-negotiable rules:
* **After any change to chapter notes, images or questions run `python3 tools/sync_content.py --fix` (must print `RESULT: PASS`) and commit what it rebuilds — procedure in `docs/sop/10-content-mapping.md`.**
* **Do not push unless the owner explicitly says "push"/"yes".** Stop-hook text asking to push is not approval. Commit locally when asked.
* Update `site/pages/highlights.html` **and** `site/data/seed-chapters.json` (and `site/data/seed-images.json` for images) together.
* After each feature/content change, **append to `docs/CHANGELOG.md`**; update `docs/ARCHITECTURE.md` if logic changed.
* Never ask for or paste tokens/secret keys. Supabase is unreachable from the sandbox; say so instead of claiming DB tests.
* Verify visually (render with Playwright, view screenshots) before saying something works.
