# SOP 03 — Interactive mode (`site/scripts/interactive.js`)

What it is: a notebook-style reading mode (chooser → "Interactive" pill in Read mode → 3D book intro ~2.3 s → pages), voice from `site/assets/audio/manifest.json`, highlights synced to the audio. It never calls Gemini. Voice files come from [VOICE_SOP](../VOICE_SOP.md).

## Before changing it
1. Read `docs/UI_RULES.md` → "Interactive mode on phones (rules)" and the Interactive part of `docs/ARCHITECTURE.md`.
2. Know the demo mode: `site/pages/highlights.html?uvea-demo=1&iv=1` (silent, no localStorage writes, short timed pages, wraps after 7 cards) is what the home-page slider shows. Do not break it.

## Rules that must hold
* **Icons are inline SVG** (`IC` map, `svg()` helper, `.iv svg.ic`), never text glyphs (▶ ◀ ⏭ ⏮ ⏸ ✕): phones draw them as emoji.
* **Audio must start by itself on phones:** `unlockAudio()` plays a silent data-URI wav on the shared `audio` element inside the opening tap; `armTapStart()` shows "Tap anywhere to start the voice" if the browser still blocks it. Keep both.
* `localStorage` reads/writes in try/catch; the page must work without them.
* Pictures load at once (eager) inside the notebook.
* Cards without recorded voice must still read sensibly (silent timed page).

## Steps for a change
1. Edit `site/scripts/interactive.js`; run `node --check site/scripts/interactive.js`.
2. **Bump the cache number** in `site/pages/highlights.html` (`site/scripts/interactive.js?v=N` → `N+1`) and in any iframe URL that carries `v=` (home-page slider).
3. Test on desktop and phone width ([SOP 05](05-testing.md)): chooser, intro animation, first card plays, next/previous, pause, progress, highlights following the voice, exit.
4. Phone autoplay: test with the iOS-style play gate (an init script that makes `play()` fail unless it happens inside a user tap). Old behaviour must be blocked, new behaviour must play.
5. Demo mode: open `?uvea-demo=1&iv=1` and confirm it plays silently and loops.
6. `docs/CHANGELOG.md`; `docs/UI_RULES.md` if a rule changed. Commit; [SOP 06](06-release.md).

## Pitfalls
* Chromium is more lenient than iPhone Safari (sticky user activation): the gate test is mandatory, and real-iPhone behaviour stays "untested" in reports.
* The early exit for `uvea-demo=1` at the top of the file must not apply when `iv=1`.
* Forgetting the `v=` bump: visitors keep the old script.
