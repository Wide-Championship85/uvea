# SOP 08 — Bugs and owner feedback

The owner reports problems in plain words and screenshots, often from a phone. Turn each report into a measured fault, fix the cause, and prove the fix.

## Steps
1. **Understand before editing.** Restate the problem in one line. If the report could mean two things (for example "concept card laptop"), pick the most likely one, say which, and name the alternative in your reply.
2. **Reproduce.** Use the owner's device class: phone widths 360/390/412, touch, and the same page state (screenshots show it). If the sandbox cannot reproduce (real phone, Safari, live data), say so and fix the likely causes you can find by measurement.
3. **Find the cause with a measurement**, not a guess: element rectangles, computed styles, event logs, timing samples, console/page errors.
4. **Fix the cause once**, in the shared code (not a per-device patch) unless the owner asked otherwise.
5. **Prove it:** re-run the same measurement, view screenshots, test the neighbouring states (other slides, other chapters, laptop width).
6. **Record:** changelog entry that names the symptom and the cause; add a "Pitfalls" line to the matching SOP.
7. Commit locally and ask for the push ([SOP 06](06-release.md)).

## Typical symptom → first place to look
| Symptom | First check |
|---|---|
| Emoji-like icons on a phone | text glyphs used instead of inline SVG ([SOP 03](03-interactive-mode.md)) |
| Voice does not start on a phone until the next page | audio unlock inside the opening tap |
| Laptop/page wider than the screen | element right edge vs `innerWidth`; zoom cap; orbiting or absolutely placed items |
| Page looks zoomed out on a phone | something wider than the viewport (`scrollWidth > innerWidth`) |
| Animation lags | extra effects, multiple demos running, non-transform animation; reduce cost, keep the animation |
| Site shows old notes after a push | Studio publish not done; browser cache |
| Image missing | key in `IMG` and `site/data/seed-images.json`, file in `site/assets/images/ncert-images/`, eager loading |
| Audio cut off or wrong pace | quality check seconds/word vs median; redo the part ([VOICE_SOP](../VOICE_SOP.md)) |
| Raw tags visible (`<SUB>`) | heading text/escaping in the chapter data |

## Mistakes (own them)
When something is built wrongly or breaks, say what went wrong in one sentence, fix it, and state clearly what is still wrong on `origin/main` until the fix is pushed.
