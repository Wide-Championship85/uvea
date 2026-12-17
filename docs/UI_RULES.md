# UI rules (apply across the whole website)

## Ticker / scrolling bar (notes page, the strip of note titles under the hero)
* **Speed is the same on every chapter: a fixed 60 px per second** (medium pace — not slow, not fast).
  Constant `TICKER_PX_PER_SEC` in `highlights.html` → `ticker()`. The animation duration is *computed* from the strip's width
  (`duration = width ÷ 60`), so a chapter with 20 titles and one with 140 titles move at the same visible speed.
  **Never hard-code a duration** and never give a chapter its own speed. To change the pace for the whole site, change that one constant.
* Short lists are repeated so the strip never shows a gap; hover/focus pauses it (kept).
* The duration is recomputed once fonts have loaded (width changes when the web font arrives).

## Chapter header
* The hero title uses the chapter's icon (`c.ico`, built from `ICP[c.id]`), `c.cls`, `c.unit`, `c.name`.
  Runtime fields (`ico`, `acc`, `branch`) are added after load by `highlights.html`; any code that replaces a chapter object
  (e.g. the Studio's "Load latest files") must keep/rebuild them, otherwise the title shows the text "undefined".

## Animations & sound
* Highlights are static by default; per-card opt-in `hlAnim`. Do not auto-animate whole chapters.
* Sound is user-toggleable (`ncert-snd`) and must stay in sync with the visible highlight sweep.

* **Laptop opening (front page, `#overview`)**: never put `filter:blur` or other per-frame filters inside the 3D laptop tree, and keep the live preview iframe `display:none` until the lid has stopped moving (`render()` in `index.html`).

* **Press feedback**: buttons and tiles dip on press and spring back (script at the end of `index.html` and `highlights.html`). Add new clickable element classes to its `SEL` list; never animate `transform` for this, it uses the `scale` property.

## General
* Keep interactions fast (no lag on hover/palette); respect `prefers-reduced-motion`.
* Test at laptop and phone width before reporting a UI change as done.
* **Global concept search (`highlights.html`)**: Enter opens the in-page concept book, with matches grouped by chapter and links back to source cards. Keep the cover reveal and ink annotation subtle; honor reduced motion, provide a labelled dialog and close control, and check laptop plus phone widths. Suggestions may still jump directly to one source card.
* **Concept Search entry points**: keep the front-page feature panel and top navigation link connected to `highlights.html?concept-search=1`. In the notes header, the Book button should open results for a typed query or focus the search field.
