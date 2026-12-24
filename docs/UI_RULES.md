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
* **Concept Search (`concept-search.html`)**: open a dedicated, dotted-paper search page with a prominent search field and magnifying-glass illustration. Results open as note cards inside a book over a blurred backdrop; use handwritten labels, page-turn motion, accessible dialog controls and reduced-motion handling. Each card links to its original note.
* Keep the front-page feature panel, top navigation link, and notes-toolbar Concept button connected to `concept-search.html` (pass along an entered query when present). Check laptop and phone widths.
* **Concept book content**: extractive only (no generated text), copy only inline tags (`mark`, `b.nm`, `sub`, `sup`, `.hi`) into the left page, Caveat handwriting with write-on under about 2.5 s, everything shown instantly under `prefers-reduced-motion`. Mobile uses one page with "Concluded" / "NCERT says" tabs.
* **Concept Search transition**: links to `concept-search.html` on `index.html` run the cover-grows-then-opens handoff (script at the end of `index.html`, `#concept-arrive` in `concept-search.html`). Keep both halves in sync (same cover colours and text) and skip for reduced motion and new-tab clicks.
* **Concept Search tour**: first visit only (`localStorage` key `uvea-concept-tour`), replayable from the "Tour" button. If you add, rename or move a part of the concept book that a step points at (`#conceptForm`, `.examples`, `#cbL .cb-tk`, `.cb-tabs`, `.cb-pager`, `.cbe .act`, `.cbk-find`), update the `steps` list in `concept-search.html`.

- **Concept book left page**: fixed section order (Definition, Key points, Reactions & steps, At a glance, Exceptions, Where it shows up); every point must end with a numbered card reference that jumps to the same-numbered card on the right; never truncate a sentence with “…”.

## Interactive mode (`interactive.js`)
- Chapters listed in `SUPPORTED` (currently only `sa`) show a Read / Interactive chooser when picked. Read is the unchanged notes page. Other chapters open straight into Read.
- In Read mode a floating "Interactive" pill starts the lesson from the card on screen. In Interactive, "Switch to Read" returns to the same card.
- Always available: Back, Next, previous/next section, Pause, speed, Exit, Esc, arrow keys. Auto-advance is on by default; "Tap to continue" is optional. Both settings are remembered per browser.
- Voice files come from `audio/manifest.json`. A card without a file is shown as a silent timed page. Highlights are revealed by position in the text as the audio plays (phrase level, no word timing).

## Interactive mode on phones (rules)
- **No emoji-capable characters in Interactive mode's buttons** (▶ ◀ ⏭ ⏮ ⏸ ✕ turn into coloured emoji on phones). All icons are inline SVG (`IC` in `interactive.js`, `currentColor`), so they match the site on every device.
- **Voice must start by itself.** Phones only allow sound that starts inside a tap, and the book animation delays the first card, so `start()` calls `unlockAudio()` inside the tap (plays a silent clip on the shared `audio` element). If the phone still blocks sound, the page shows "Tap anywhere to start the voice" and the next tap starts it. Do not create a new `Audio()` per card.

## Home page: "Two new ways to revise" showcase (`index.html`, `#whats-new`)
- Sits right under the Concept Search banner. A sliding carousel (native scroll-snap, swipe or arrows or dots) with two slides: Concept Search and Interactive view, each with its feature list and a button. It slides by itself every 7 s (timer shown inside the active dot); it pauses on hover, focus, touch (resumes 4.5 s after), when off screen and when the tab is hidden; no auto-sliding with reduced motion.
- "Voice is loading, chapter by chapter" bar: real progress, read from `audio/manifest.json` (cards with voice / `TOTAL`, 2,600 cards in the 26 chapters) the first time the section is on screen. If the card total in `seed-chapters.json` changes, update `TOTAL` in the `whats-new-js` script.
- Looping effects (typing text, highlight sweep, sound bars) only run while the section is on screen, and **not on phones/tablets** (they show a still version); everything stays visible without them.

## Concept Search overview laptop (`concept-search.html`)
- On laptops the lid opens on its timeline and the chips orbit. On phones and tablets (`max-width:820px` or touch-only) the laptop is shown **already open and still** (same code path as reduced motion), because the animation lagged there.
