# SOP 04 — UI changes (home page, Concept Search page, laptops, animations, notes toolbar)

Rules: `docs/UI_RULES.md` (read it first). Architecture of the pages: `docs/ARCHITECTURE.md`.

## Steps
1. **Restate the request in one line and confirm** when it is visual or new ([SOP 00](00-working-rules.md)). Never add an unrequested section, banner or counter.
2. Locate the code (`site/pages/index.html`: `#overview` slider, hero/laptop transition, reference books; `site/pages/concept-search.html`: `#csOverview`, the `UVEABook`; `site/pages/highlights.html`: notes app). Edit only what the request needs.
3. Keep the page light: animate `transform`/`opacity` only; run one heavy demo at a time (only the laptop on screen runs its iframe); load iframes when reached; no always-on timers off screen.
4. Motion: do not add `prefers-reduced-motion` or "phone = no animation" switches to the Overview or the Concept Search laptop (owner's decision). If something lags on phones, make it cheaper (fewer effects, e.g. still orbit chips) rather than removing the main animation.
5. **Phone fit check (mandatory for anything visible):** at 360, 390, 412 and 768 px wide the element must sit inside the screen with no horizontal page scroll (`document.documentElement.scrollWidth === innerWidth`). For laptops: lid edges inside `0…innerWidth`. Cap zoom effects to the screen width.
6. Sound: every focusable element on the home page plays the click sound; do not make big stages focusable.
7. Wording: no "new", "launch", "latest" on the site (not launched).
8. Test ([SOP 05](05-testing.md)): laptop width (1366) and phone widths; every slide/state; swipe, trackpad (`mouse.wheel(dx,0)`), buttons; zero page errors (Supabase/fonts 403 in the sandbox are expected).
9. Update `docs/UI_RULES.md` (rule changes) and `docs/CHANGELOG.md`; commit; [SOP 06](06-release.md). UI-only pushes need no Studio publish.

## Overview slider (home page) — how it works
* Slides: Highlighted NCERT (original lid laptop), Concept Search (`site/pages/concept-search.html?uvea-demo=1`), Interactive (`site/pages/highlights.html?uvea-demo=1&iv=1`). Controls: touch/mouse drag (threshold ~15 % of width, max 80 px), horizontal trackpad swipe (cooldown), frosted arrow buttons, feature rows, dots, "Next feature" (wraps).
* Clones of the first laptop are built by script; each has its own spring lid rig; the iframe loads on arrival and unloads after leaving; the first laptop restarts its demo each time it returns.
* Demo iframes are silent and use `?uvea-demo=1`; bump their `v=` when the demo page changes.

## Pitfalls
* A lid that opens when the element is still below the fold (observer margin counts as visible): measure real visibility with `getBoundingClientRect`.
* Elements wider than the page (orbiting chips) make phones zoom the whole page out: clip them.
* Cloned DOM keeps the original's inline styles (opacity 0, display none): reset them explicitly.
* Live sizes depend on real data: never test only with the fallback content.
