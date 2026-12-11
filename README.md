# UVEA

Learning platform: NCERT chemistry revision notes (static site on GitHub Pages + Supabase-backed Studio).

* `index.html` – front page. `highlights.html` – the highlighted NCERT notes. `contact.html`, `privacy-policy.html`.
* Images referenced by the notes are served from the public Supabase Storage bucket (and `ncert-images/`).

## Documentation
* [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) – how everything works (files, Supabase, Studio, workflow).
* [`docs/HIGHLIGHT_RULES.md`](docs/HIGHLIGHT_RULES.md) – the highlighting rule set (★ must-know, yellow, blue, red exception).
* [`docs/CONTENT_STYLE_GUIDE.md`](docs/CONTENT_STYLE_GUIDE.md) – how content changes are made (derived from the Solutions chapter).
* [`docs/UI_RULES.md`](docs/UI_RULES.md) – site-wide UI rules (ticker speed etc.).
* [`docs/CONTENT_FORMAT.md`](docs/CONTENT_FORMAT.md) – chapter/note format and writing style.
* [`docs/CHANGELOG.md`](docs/CHANGELOG.md) – every feature and change.
* [`CLAUDE.md`](CLAUDE.md) – instructions for AI agents.

GitHub Pages serves this repository from the `main` branch, root folder. Supabase CLI temporary project metadata is excluded from Git.
