# UI rules (apply across the whole website)

## Ticker / scrolling bar (notes page, the strip of note titles under the hero)
* **Speed is the same on every chapter: a fixed 60 px per second** (medium pace — not slow, not fast).
  Constant `TICKER_PX_PER_SEC` in `site/pages/highlights.html` → `ticker()`. The animation duration is *computed* from the strip's width
  (`duration = width ÷ 60`), so a chapter with 20 titles and one with 140 titles move at the same visible speed.
  **Never hard-code a duration** and never give a chapter its own speed. To change the pace for the whole site, change that one constant.
* Short lists are repeated so the strip never shows a gap; hover/focus pauses it (kept).
* The duration is recomputed once fonts have loaded (width changes when the web font arrives).

## Chapter header
* The hero title uses the chapter's icon (`c.ico`, built from `ICP[c.id]`), `c.cls`, `c.unit`, `c.name`.
  Runtime fields (`ico`, `acc`, `branch`) are added after load by `site/pages/highlights.html`; any code that replaces a chapter object
  (e.g. the Studio's "Load latest files") must keep/rebuild them, otherwise the title shows the text "undefined".

## Animations & sound
* Highlights are static by default; per-card opt-in `hlAnim`. Do not auto-animate whole chapters.
* Sound is user-toggleable (`ncert-snd`) and must stay in sync with the visible highlight sweep.

* **Laptop opening (front page, `#overview`)**: never put `filter:blur` or other per-frame filters inside the 3D laptop tree, and keep the live preview iframe `display:none` until the lid has stopped moving (`render()` in `site/pages/index.html`).

* **Press feedback**: buttons and tiles dip on press and spring back (script at the end of `site/pages/index.html` and `site/pages/highlights.html`). Add new clickable element classes to its `SEL` list; never animate `transform` for this, it uses the `scale` property.

## General
* Keep interactions fast (no lag on hover/palette); respect `prefers-reduced-motion`.
* Test at laptop and phone width before reporting a UI change as done.
* **Concept Search (`site/pages/concept-search.html`)**: open a dedicated, dotted-paper search page with a prominent search field and magnifying-glass illustration. Results open as note cards inside a book over a blurred backdrop; use handwritten labels, page-turn motion, accessible dialog controls and reduced-motion handling. Each card links to its original note.
* Keep the front-page feature panel, top navigation link, and notes-toolbar Concept button connected to `site/pages/concept-search.html` (pass along an entered query when present). Check laptop and phone widths.
* **Concept book content**: extractive only (no generated text), copy only inline tags (`mark`, `b.nm`, `sub`, `sup`, `.hi`) into the left page, Caveat handwriting with write-on under about 2.5 s, everything shown instantly under `prefers-reduced-motion`. Mobile uses one page with "Concluded" / "NCERT says" tabs.
* **Concept Search transition**: links to `site/pages/concept-search.html` on `site/pages/index.html` run the cover-grows-then-opens handoff (script at the end of `site/pages/index.html`, `#concept-arrive` in `site/pages/concept-search.html`). Keep both halves in sync (same cover colours and text) and skip for reduced motion and new-tab clicks.
* **Concept Search tour**: first visit only (`localStorage` key `uvea-concept-tour`), replayable from the "Tour" button. If you add, rename or move a part of the concept book that a step points at (`#conceptForm`, `.examples`, `#cbL .cb-tk`, `.cb-tabs`, `.cb-pager`, `.cbe .act`, `.cbk-find`), update the `steps` list in `site/pages/concept-search.html`.

- **Concept book left page**: fixed section order (Definition, Key points, Reactions & steps, At a glance, Exceptions, Where it shows up); every point must end with a numbered card reference that jumps to the same-numbered card on the right; never truncate a sentence with “…”.

## Interactive mode (`site/scripts/interactive.js`)
- Chapters listed in `SUPPORTED` (currently only `sa`) show a Read / Interactive chooser when picked. Read is the unchanged notes page. Other chapters open straight into Read.
- In Read mode a floating "Interactive" pill starts the lesson from the card on screen. In Interactive, "Switch to Read" returns to the same card.
- Always available: Back, Next, previous/next section, Pause, speed, Exit, Esc, arrow keys. Auto-advance is on by default; "Tap to continue" is optional. Both settings are remembered per browser.
- Voice files come from `site/assets/audio/manifest.json`. A card without a file is shown as a silent timed page. Highlights are revealed by position in the text as the audio plays (phrase level, no word timing).

## Interactive mode on phones (rules)
- **No emoji-capable characters in Interactive mode's buttons** (▶ ◀ ⏭ ⏮ ⏸ ✕ turn into coloured emoji on phones). All icons are inline SVG (`IC` in `site/scripts/interactive.js`, `currentColor`), so they match the site on every device.
- **Voice must start by itself.** Phones only allow sound that starts inside a tap, and the book animation delays the first card, so `start()` calls `unlockAudio()` inside the tap (plays a silent clip on the shared `audio` element). If the phone still blocks sound, the page shows "Tap anywhere to start the voice" and the next tap starts it. Do not create a new `Audio()` per card.

## Concept Search overview laptop (`site/pages/concept-search.html`)
- The lid opens fast (0.65 s, about half a second on screen) on every device, and only once the laptop is really on screen (measured against the true viewport, not the observer's extra margin). Chips orbit on laptops; on phones and tablets (`max-width:820px` or touch-only) the chips stay still because the orbit lagged there. Reduce-motion is ignored here too.

## Home page Overview slider (`site/pages/index.html`, `#overview`)
- The Overview shows live laptops in a slider: Highlighted NCERT (original lid-opening laptop), Concept Search, Interactive view. Moving between them: touch swipe, horizontal trackpad swipe, frosted round arrow buttons, the feature list rows and the "Next feature" button (wraps).
- The whole laptop slides; each laptop opens its lid when it arrives and closes after it slides away. Only the laptop on screen runs its demo: the chapter demo restarts from the top each time it comes back, the other two are unloaded.
- The Overview ignores the system "reduce motion" setting (owner's decision): the slide, the lid and the demos always animate.
- Demos are silent (`?uvea-demo=1`; Interactive adds `&iv=1`). Do not describe these features as "new" on the site.
- The stage must not be focusable (`tabindex`), because every focusable element plays the front-page click sound.

- Phone fit rule: an open laptop must never be wider than the screen. The Overview push-in zoom is capped (`push()`: at most `.96 * screen width / laptop width`), mobile laptop width is `90vw`, and the Concept Search page clips the orbiting chips (`.cs-orbit{overflow:hidden}`) so the page is never wider than the phone. Check at 360, 390, 412 and 768 px.

# UVEA Ultimate
- Ultimate uses the shared dotted-paper and notebook palette; its library cards assemble with transform/opacity transitions and only decorative loops calm under reduced motion.
- On phone widths, keep search sticky and figures within the card width. Figures are taped-paper cutouts with explicit dimensions, meaningful alt text and a keyboard-accessible lightbox.
- Show progress as text labels and guard every localStorage read/write so blocked storage never prevents search or reading.

## UVEA Ultimate badge (every page's top bar)
* `site/scripts/ultimate-badge.js` adds a navy and gold pill badge with the gem logo and the word "Ultimate" to the top bar of every page except Ultimate itself (home, Highlighted NCERT, Concept Search, Memory Book, Contact, Privacy). New pages with a top bar must load this script after `</body>` content and add their top bar selector to the `P` map in the script. On phones (up to 560 px) only the gem shows.
* Clicking it: the badge grows into a full-screen navy stage with the gem, then `ultimate.html?intro=1` opens and plays the opening animation. Ctrl or Cmd-click opens normally.
* Never call it "new" or "launch". Do not change the badge colours per page.

* **Highlighted NCERT top bar**: the "HIGHLIGHTED NCERT" banner is centred in the bar only on screens 1500 px wide or more. Below that it sits on its own row under the buttons (as on phones), so it never overlaps Concept / Ultimate / About. Do not lower this threshold without re-checking 1100–1440 px.
