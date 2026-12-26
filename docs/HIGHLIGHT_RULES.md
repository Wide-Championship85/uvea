# UVEA highlighting rules (the rule set)

**Every person or AI agent that edits notes must follow this file.** It is the single source of truth for how text is
highlighted in `site/pages/highlights.html` (the `CH` data), `site/data/seed-chapters.json`, and the Studio editor palette.
Reference style: the **Solutions** chapter (`sol`) for how much / what kind of text gets highlighted; the exact
classes below for markup.

## The four required highlight types (+ one optional)

| # | Meaning | Markup (canonical) | Looks like | Use it for |
|---|---------|--------------------|------------|-----------|
| 1 | **★ Must-know** | `<mark class="m1">…</mark>` | bold, strong yellow, red ★ in front | The few facts/definitions/laws/reactions a student must not leave without. **Max ~1–2 per card.** |
| 2 | **Important statement** (yellow) | `<mark class="m2">…</mark>` | soft yellow underline-style | Key statements/terms that matter but are not the headline fact. |
| 3 | **Special term / name** (blue) | `<b class="nm">…</b>` | bold dark-blue text | Named things: laws, reactions, reagents, scientists, compounds, defined terms (Hinsberg's reagent, Sandmeyer reaction, zwitterion). |
| 4 | **Exception / "not" case** | `<mark class="ex">…</mark>` | red highlight with red left bar | Exceptions, "does NOT", traps, limitations, anomalies (e.g. "tertiary amines do not undergo acylation"). |
| 5 (optional) | **Key number / order** | `<span class="hi">…</span>` | green bold | Values, ranges, temperatures, orders (3° > 2° > 1°), pKb, % etc. |

Keep this intentionally small: **a reader should learn the colours in ten seconds.** Do not invent new colours/classes
for notes. If a new category is truly needed, ask the owner, add it here first, then to CSS and to the Studio palette.

### Legend
The first card of each chapter carries the legend (copy exactly):

```html
<p class="hl-leg"><mark class="m1">Must-know</mark> <mark class="m2">Important statement</mark> <b class="nm">Special term / name</b> <mark class="ex">Exception / “not”</mark> <span class="hi">Key number / order</span></p>
```

## How much to highlight (density)

* Highlight **phrases, never whole sentences or whole bullets.** (Biomolecules was fixed from ~75% of words
  highlighted down to ~14% for exactly this reason.)
* Target roughly **15–30% of the words** of a chapter. If a card is mostly coloured, nothing stands out — cut.
* Per bullet: at most one or two highlights. Per card: at most 1–2 ★ must-know.
* A card with nothing worth highlighting simply has no highlight (it is a plain note).
* Highlight the *answer*, not the lead-in. "Hydrolysis gives **equimolar D-(+)-glucose and D-(−)-fructose**".
* Never highlight a whole table cell run or a heading; tables are already structured (first column is bold).
* Exceptions are red even if they are also important — the red means "watch out".

## Tags on a card (`tags` field)

| Tag | Chip | Rule |
|-----|------|------|
| `k` | Highlight | **Set if and only if the card contains at least one highlight** (`<mark…>`, `b.nm`, `span.hi`…). A card without any highlight must not carry `k`. |
| `n` | Handwritten note | A plain/explanatory note card (no highlights needed). |
| `q` | Exam focus | Frequently asked / exam-relevant. May be combined, e.g. `"kq"`. |
| `x` | Beyond NCERT | Card has extra (non-NCERT) info in `p.x`. |

## Static vs animated highlights
Highlights are **static by default** (fully painted). A single card can opt in to the sweep animation with
`hlAnim: true` (the Studio has an "✨ Animate highlights" switch per note). Do not turn animation on for whole chapters.

## Legacy classes (still render, don't add new ones)
Older chapters (Solutions, Hydrocarbons, most of the rest) use a plain `<mark>` (= important statement, yellow),
`span.hn` (blue label), `span.hx` (green), `span.hi` (green numbers), `mark.ex`. Chemical-Bonding / Atomic-Structure /
p-block-12 use `span.hl-key|hl-name|hl-exc|hl-num` and `mark.hl-data|hl-term|…`. These keep working; **when you touch a
chapter, new highlights use the canonical classes in the table above**. Mapping when migrating:
plain `<mark>` → `m2`; `span.hn` → `b.nm`; `span.hl-name` → `b.nm`; `hl-exc`/`hl-exception` → `mark.ex`; `hl-num` → `span.hi`;
`hl-key` / `hl-data` → `m2` (or `m1` if it is a headline fact).

## Checklist before committing a chapter edit
1. Every highlight is a phrase and follows the table above; ★ used sparingly.
2. `tags` follow the rule (`k` ⇔ has highlight).
3. HTML is balanced (every `<mark>`, `<b>`, `<span>` closed; no marks nested in marks).
4. Tables use `<div class='tw'><table>…` (single-quoted class so the renderer does not wrap it in `<p>`).
5. Both `site/pages/highlights.html` (`const CH`) and `site/data/seed-chapters.json` were updated (see `docs/ARCHITECTURE.md`).
6. Rendered once in the browser and looked at.
