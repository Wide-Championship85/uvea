# UVEA SOPs — one procedure for every kind of job

Read this index first, then open the SOP that matches the job. Each SOP is a numbered checklist: do the steps in order, tick every gate, and report honestly. `docs/STRICT_RULES.md` stays the highest authority for chapter content; these SOPs say *how to carry out the work*.

| Job | SOP |
|---|---|
| Any job: how to work with the owner, what never to do | [00-working-rules.md](00-working-rules.md) |
| Build or rebuild a chapter from an NCERT PDF | [01-chapter-build.md](01-chapter-build.md) |
| Crop and attach NCERT figures, tables, examples | [02-images.md](02-images.md) |
| Build the voice (audio) of a chapter | [../VOICE_SOP.md](../VOICE_SOP.md) |
| Change Interactive mode (`site/scripts/interactive.js`) | [03-interactive-mode.md](03-interactive-mode.md) |
| Change the home page, Concept Search page, laptops, animations | [04-ui-changes.md](04-ui-changes.md) |
| Test anything (Playwright recipes, phone checks) | [05-testing.md](05-testing.md) |
| Commit, push, publish through Studio, record in docs | [06-release.md](06-release.md) |
| Add a new subject (physics, maths, biology…) | [07-new-subject.md](07-new-subject.md) |
| Fix a bug or handle owner feedback | [08-bugs-and-feedback.md](08-bugs-and-feedback.md) |
| Add a UVEA Ultimate concept book | [09-ultimate-concept-books.md](09-ultimate-concept-books.md) |
| Add or change a video lecture (whiteboard + voice) | [11-video-lectures.md](11-video-lectures.md) |
| Make changed content reach every feature (live mapping, `tools/sync_content.py`) | [10-content-mapping.md](10-content-mapping.md) |

Colour meanings: `docs/HIGHLIGHT_RULES.md`. Data shape: `docs/CONTENT_FORMAT.md`. Writing style: `docs/CONTENT_STYLE_GUIDE.md`. UI rules: `docs/UI_RULES.md`. How the site and Supabase work: `docs/ARCHITECTURE.md`. History: `docs/CHANGELOG.md`.

## Keeping the SOPs alive
* When a job teaches a new lesson (a bug, a rule the owner states, a tool quirk), add it to the matching SOP in the same commit as the work, under its "Pitfalls" list.
* When a procedure changes, change the SOP first, then do the work by the new procedure.
* Never put secrets, tokens or personal data in any SOP.
