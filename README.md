# UVEA

UVEA is a chemistry revision site for NCERT notes, Concept Search, Memory Book cards, and interactive lessons.

## Open the site

The canonical application lives in [`site/`](site/): pages, scripts, data, and assets each have their own folder. GitHub Pages root routes such as `/`, `/highlights.html`, and `/concept-search.html` are kept as lightweight redirects for older links.

- [Home](site/pages/index.html)
- [Highlighted notes](site/pages/highlights.html)
- [Concept Search](site/pages/concept-search.html)
- [Memory Book](site/pages/memory-book.html)
- [Private Studio](site/pages/studio-x9k2.html)

## Repository map

| Folder | Purpose |
| --- | --- |
| `site/pages/` | Website pages, kept together so internal page links stay simple. |
| `site/scripts/` | Browser code and Supabase configuration. |
| `site/data/` | Chapter data, image map, and image manifest. |
| `site/assets/images/`, `site/assets/audio/` | Site images and generated lesson audio. |
| `docs/` | Architecture, content and UI rules, release workflows, voice guidance, changelog, and archived patches. |
| `tools/` | Content validation, audio generation and packaging, and image upload utilities. |
| `.github/workflows/` | GitHub Actions automation. |
| Root route files | Compatibility redirects for old public page URLs. |
| `AGENTS.md`, `CLAUDE.md` | Contributor and coding-agent instructions. |

## Documentation

- [Architecture and data flow](docs/ARCHITECTURE.md)
- [Strict content and verification rules](docs/STRICT_RULES.md)
- [Highlight rules](docs/HIGHLIGHT_RULES.md)
- [Content style](docs/CONTENT_STYLE_GUIDE.md) and [data format](docs/CONTENT_FORMAT.md)
- [UI rules](docs/UI_RULES.md)
- [Voice workflow](docs/VOICE.md)
- [Changelog](docs/CHANGELOG.md)

## Local preview

Run this from the repository root:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/`. The root route redirects into `site/pages/`. Chapter changes must keep `site/pages/highlights.html`, `site/data/seed-chapters.json`, and `site/data/seed-images.json` aligned. See the architecture and strict-rules documents before editing content.
