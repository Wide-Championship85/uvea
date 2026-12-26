# SOP 07 — Add a new subject (physics, maths, biology, …)

Today UVEA is a **chemistry** site: chapters carry `cls`, `unit`, `branch` (physical / inorganic / organic) and the whole UI, wording and voice conventions assume chemistry. A new subject is a small project, not a chapter. Do it in this order and stop at each gate for the owner's decision.

## Phase 1 — Decisions (ask the owner once, in one question set)
1. Subject name, classes, books (NCERT editions) and which chapters first.
2. **Highlight meaning.** The colours stay the same set (★ `m1`, yellow `m2`, blue `b.nm`, red `mark.ex`, green `span.hi`); write what blue/red/green mean for this subject (e.g. physics: blue = laws, quantities and units; red = limits and exceptions; green = key numbers/constants) and add it to `docs/HIGHLIGHT_RULES.md` as a subject section. Never add colours or classes.
3. **Spoken formulas.** Write the subject's reading conventions for the voice (chemistry uses `C-six-H-six`, `H-two-S-O-four`, "gives" for arrows). Physics: units and vectors ("metre per second squared", "v equals u plus a t"); maths: fractions, powers, roots, integrals. Add them to [VOICE_SOP](../VOICE_SOP.md) under the subject.
4. **Navigation.** Where the subject appears: subject switcher on the home page and the notes picker, branch tabs per subject, Concept Search scope (all subjects or per subject).

## Phase 2 — Platform work (one change per commit, each through [SOP 04](04-ui-changes.md) and [SOP 05](05-testing.md))
1. **Data model:** add a `subject` field to chapters (default `"chemistry"` for all existing ones, so nothing breaks); update `docs/CONTENT_FORMAT.md`, `tools/check_chapter.py` (accept the field) and the Studio editor's chapter fields (`site/scripts/edit-mode.js`).
2. **Unit labels / branches:** make the allowed `branch` values depend on subject.
3. **UI text:** replace chemistry-only wording (titles, hero, about, metadata) with subject-aware text driven by the data.
4. **Equations:** the Studio editor already has KaTeX helpers (`site/scripts/editor-tools.js`), but the public notes page does not load KaTeX. Before any maths/physics chapter, decide with the owner how equations are stored (preferably as pre-rendered KaTeX HTML inside the card, so the viewer needs only the KaTeX stylesheet and fonts) and test that equations render in notes, Concept Search excerpts, Interactive pages and on phones.
5. **Concept Search:** confirm the index handles the subject's symbols (`v=u+at`, `x^2`) and normalisation.
6. **Voice:** confirm the validator (`tools/make_audio.py`) accepts the subject's spoken forms; add allowed patterns only for the new subject.
Update `docs/ARCHITECTURE.md` and `docs/UI_RULES.md` as logic changes.

## Phase 3 — Pilot chapter
1. Build **one** chapter with [SOP 01](01-chapter-build.md) and [SOP 02](02-images.md) (checker PASS, render, screenshots on phone widths).
2. Voice it with the VOICE_SOP (parts ≤ ~1,200 words), run the quality check.
3. Show the owner the pilot; collect corrections; write them into these SOPs.
4. Only then build the remaining chapters in batches, one commit per chapter.

## Phase 4 — Rollout
Update the home page counts/copy only from real data (never invented numbers), run the full phone-fit check at 360/390/412/768 px, push after approval, and remind the owner about the Studio publish for each new chapter.

## Pitfalls
* Starting chapters before the highlight meaning, spoken formulas and equation storage are decided: everything must then be redone.
* Changing chemistry chapters while adding the field: run `check_chapter.py` on all existing chapters before and after; results must not get worse (known older failures: `eq` 15, `ald` 1, `alc` 2).
* Equations stored as images only (not searchable, not voiced): the same "information only inside a picture" defect as for figures.
