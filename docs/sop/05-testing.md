# SOP 05 — Testing and verification

Principle: look at it before saying it works, and say exactly what was and was not tested.

## Environment facts
* Playwright with Chromium only (no WebKit): real iPhone Safari cannot be tested. Say "not tested on a real phone".
* Supabase, `fonts.googleapis.com` and Gemini are unreachable from the sandbox: expect 403s; the site falls back to the built-in content. Never claim a database or live-site test.
* No speech engine: audio can be measured (length, pauses), never heard.
* Package installs (pip/npm) may be off; use what is installed.

## Recipe
1. Serve the repo root on a **new port each run**: `cd /home/claude/uvea && python3 -m http.server <port>`.
2. Script with Playwright (node: `NODE_PATH=$(npm root -g) node file.js`, or Python). Keep scripts and screenshots in the scratchpad folder, not in the repo.
3. Always collect `pageerror` events. Expected noise: Supabase/fonts network failures. Anything else is a bug.
4. Contexts: laptop `1366×800`; phones `360×740`, `390×844`, `412×915` with `hasTouch:true, isMobile:true`; tablet `768×1024`.
5. Look at screenshots with the Read tool (scale factor 1 for your own checks).
6. Measure, do not guess: `getBoundingClientRect`, computed styles, `scrollWidth` vs `innerWidth`, timings through `requestAnimationFrame` sampling.

## Recipes
* **Chapter render:** `openChapter(CH.findIndex(c=>c.id==='<id>'),true)`; cards = points; images eager and loaded; no `table` inside `p`.
* **Phone swipe:** use CDP `Input.dispatchTouchEvent` (touchStart/Move/End); keep the touch point away from other controls or aim for them on purpose.
* **Trackpad:** `page.mouse.move` onto the stage, then `page.mouse.wheel(dx, 0)`; the target must be on screen.
* **iOS-style audio gate:** init script that makes `HTMLMediaElement.play()` reject unless called within a tap; run old code (must be blocked) and new code (must play).
* **Animation timing:** sample a transform every frame with `requestAnimationFrame` after scrolling the element in; report time from first movement to rest.
* **Reduced motion:** run once with `reducedMotion: 'reduce'` to confirm the owner's motion rules still hold.

## Report
Counts and measurements, the viewports tested, errors seen (and why they are expected), and what is untested.

## Pitfalls
* Reused ports show old files. `locator.screenshot` scrolls the page. Sticky activation makes Chromium too lenient for audio. Slow first loads: wait for the demo (4–6 s) before screenshots.
