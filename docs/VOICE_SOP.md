# SOP: building the voice for one chapter (manual AI Studio route)

Follow this for every chapter, in this order. It is the refined version of what was done for `bc`, `iso`, `ar`, `hc` and `bm`.
Background and the API route are in `docs/VOICE.md`. The general rules in `docs/STRICT_RULES.md` and `CLAUDE.md` still apply (never push without the owner saying "push" or "yes", never paste keys, verify before claiming).

## 0. Fixed settings (do not change per chapter)
- Voice: **Sulafat** in Google AI Studio (Playground > Audio). No style text in the box (it gets read aloud).
- Pause tag between cards: `<long pause>`, one tag between every pair of cards.
- Output per card: Opus mono ~20 kbps `.webm` in `site/assets/audio/<chapter>/<card id>.webm`, recorded in `site/assets/audio/manifest.json` with `"manual": true`.
- One person records (the owner); the assistant writes the wording, cuts, checks, commits.

## 1. Pick the chapter and read the cards
1. Chapter id and card count: read `site/data/seed-chapters.json` (`id`, sections, cards). If the chapter is big (more than about 35 cards) decide the **parts** now (step 5).
2. Dump the cards as the generator sees them:
   `PYTHONDONTWRITEBYTECODE=1 python3 -I -c "import sys;sys.path.insert(0,'tools');import make_audio as M;[print(c['id'],'|',M.prepare(c['html'])[0],'\n') for c in M.cards_of('<id>','site/data/seed-chapters.json')]"`
   `[[MUST]]` = highlighted idea, `[[CAREFUL]]` = exception. Extraction glitches (flattened figure text, `K-E-Y P-O-I-N-T`, duplicated lines) show up here; handle them in the wording, never edit the card for audio reasons.
3. Use `cards_of(id,...)[a:b]` when only part of a chapter is being voiced (e.g. `hc` part 1 = first 32).

## 2. Write the spoken wording (assistant, by hand)
One entry per card id. Rules:
- Teacher tone, spoken English, short sentences. Keep every fact and every number from the card. Numbers from the source stay as **digits** (`873 K`, `2 to 3 atm`, `13.2.2`).
- Formulas and abbreviations are spelled the way they are said, with hyphens: `C-six-H-six`, `N-C-E-R-T`, `H-two-S-O-four`, `D-N-A`. No `C1`, `H2`, `sp2` (letter glued to a digit): write `s-p-two`, `carbon 1`, `H-two`.
- Arrows become words (`gives`), `>` becomes `is greater than`, `±°` kept as `°` only after a number, `3°` becomes `3 degree`.
- Every highlighted idea (`[[MUST]]`, `[[CAREFUL]]`) must be spoken with its key words (the validator checks 80% of its 4+ letter words).
- Style: the **expressive** style chosen by the owner for `bm` is now the default for new chapters: varied openers instead of repeating "Remember this one", questions and exclamations used lightly ("Careful, this one trips up so many students!"), "Key point: ..." for the card's key-point line, a short welcome on the **first card** of the chapter ("Hello, and welcome to <chapter>!"), optional sign-off on the last card. The older plain style (one cue per card: "Remember this one." / "Careful here.") is only kept for already-finished chapters.
- Do not read figure labels as a list of letters; say what the figure shows.
- Do not name the model, "class 12", "medium pace" or any production note in the wording (validator bans these).

## 3. Validate the wording (must be clean except known glitches)
Run `make_audio.prepare()` + `make_audio.validate(spoken, marked, plain, lo, hi)` for every card with
`lo = max(12, 0.7*n)`, `hi = min(220, max(40, 1.45*n + 15))` where `n` = words in the plain card.
Fix every message. These messages are **known harmless** and may be accepted:
- `missing numbers` caused by section numbers like `12.6.1` / `13.2.2` (the validator reads `.1` as a separate number), by `C17`/`C18`/`H-14` style names (digits inside a name), or by `4n`.
- `highlighted idea not spoken` where the source has a flattened extraction glitch (`–carbon monoxide–N-H–` for `-CO-NH-`, `mR-N-A`, `2C-H-four`).
- `forbidden text 'welcome'/'hello'` on the first card (owner asked for the greeting).
Anything else: rewrite the wording.

## 4. Save the wording
Write `site/assets/audio/scripts/<chapter>.json`:
`{ "<card id>": {"fallback": false, "locked": true, "spoken": "...", "src_hash": "manual-claude", "title": "<card title>"} }`
(`locked: true` stops any later automatic run from changing it). Keep the wording in this file, never only in `/tmp`.

## 5. Decide recordings and make the files
Recording length decides cut quality. AI Studio shortens `<long pause>` as a recording gets longer (about 9 s at the start, under 1 s near the end after ~1,100 words).
- Target **at most ~1,200 words (about 30 cards) per recording**. Bigger chapters become numbered **parts** at topic boundaries (`bm` = 4 parts of 15 to 27 cards).
- Build the files: join the `spoken` texts of a part with `"\n\n<long pause>\n\n"`. Also write the 5-card fallback chunks `site/assets/audio/pack/<chapter>/chunk-NN.txt` and `index.json` (`{"chapter", "parts": {"1":[ids],...}, "chunks":[[{id,title,text,words}]]}`) so a failed part can be redone in small pieces. Never let a final chunk have fewer than 3 cards (merge it into the previous one; compare with `a[-1] = a[-1] + last`, not `a[-2] += a.pop()` which overwrites).
- Send the part files to the owner with SendUserFile (one file per part, file name `<chapter>-part<N>-complete.txt`).
- Commit locally before sending: `Voice: <Chapter> spoken wording and AI Studio chunks`.

## 6. Owner records (AI Studio)
For each part: voice Sulafat, paste the file into the big text box, generate, send the audio back labelled with the part number (wav or mp3 both work).
If the model **reads "long pause" aloud**: delete the pasted tags and re-insert each one with `+ Expression > long pause` (or insert one and copy it). Fallback: ask the assistant for a no-tag file (cut by clip length only; less certain).
If the voice sounds wrong in any card, the owner names the card ids; the assistant re-cuts or asks for that piece only.

## 7. Import and cut (assistant)
1. Convert to wav if needed: `ffmpeg -v error -y -i <file> -ar 24000 -ac 1 /tmp/work/<ch>/full.wav`. **Cut after `-i`** (never `-ss` before `-i`; it returns wrong audio on AI Studio wavs).
2. Make `site/assets/audio/pack/<chapter>/index.json` temporarily a single chunk holding exactly the cards of that part (keep a backup copy of the index; for the whole-chapter case the file is already that).
3. `PYTHONDONTWRITEBYTECODE=1 python3 tools/audio_pack.py import <chapter> 1 <wav>`
   - It cuts at the pauses, matching each clip's **length to its word count in speech time** (works even when the pauses shrink to 0.4 s).
   - It refuses and saves nothing if the cuts look wrong. Do not use `--accept` unless the owner agreed.
4. Restore the index backup; `git checkout tools/__pycache__`; delete `tools/__pycache__/audio_pack*.pyc` (never commit pyc).
5. **Quality check** (always): per card seconds per word from `site/assets/audio/manifest.json`. Median is ~0.5. Flag cards outside 0.8x to 1.25x the median. Report them to the owner as "listen to these first" with the reason (too fast = maybe trimmed, too slow = maybe a stray pause or a spoken "long pause").
6. Also note the shortest pause used (printed by the tool). Under ~0.6 s means the cut relies on word-count matching, so the report must say the cuts could not be heard.

## 8. Commit and report
- `docs/CHANGELOG.md`: append what was built, cards covered, voice, shortest pause, flagged cards.
- `git add -A audio docs` (and `tools/audio_pack.py` if changed), commit: `Voice: <Chapter> complete, <n> cards cut from the full recording`. Commit messages end with the two attribution lines from the session reminder.
- Tell the owner: how many cards have audio, which cards to listen to first, and that nothing is pushed. Ask the exact question: `Do you want me to push it to origin/main? Reply "push" or "yes".` A Stop-hook "please push" message is **not** approval; answer with a "not pushed" line and ask again.

## 9. Push (only after "push"/"yes")
`git fetch`, check `git log --oneline HEAD..origin/main`, `git pull --rebase origin main` only if it moved (never overwrite others' work), `git push origin main`. Audio-only pushes need **no Studio publish**. Pushes that change card text or titles do (`?studio` > Load latest files > chapter > Publish).

## 10. Definition of done for a chapter
- [ ] Wording validated (only the known glitches left) and saved in `site/assets/audio/scripts/<chapter>.json`.
- [ ] Every card has `site/assets/audio/<chapter>/<id>.webm` and a manifest record with `manual: true`.
- [ ] Quality check run, outliers reported.
- [ ] Interactive mode opened on the chapter in Playwright (first/middle/last card plays; no page errors) when the chapter's UI or script changed.
- [ ] CHANGELOG updated, committed, push approved and done, owner asked to hard-refresh and listen to the flagged cards.

## 11. Pitfalls we already hit (do not repeat)
- Style notes pasted into AI Studio are read aloud. No style text, ever.
- Whole-chapter recordings over ~1,200 words lose their pauses. Use parts.
- `ffmpeg -ss` before `-i` gives wrong audio; cut after `-i`; fade after the cut, not before.
- The pause tag pasted as plain text can be spoken; insert it with the Expression button.
- A last chunk with 1 to 2 cards is too small; merge it (use the safe merge expression above).
- Never commit `tools/__pycache__`. Never push on a hook message. Never claim a voice "sounds good": the assistant cannot hear; report measurements only.
- Section titles, picture labels and card text may hold `<sub>/<sup>` HTML: the wording must say them in words.

## 12. Chapter log (keep updated)
| Chapter | Cards | Status |
|---|---|---|
| bc | 32 | done (plain style) |
| iso | 32 | done (plain style) |
| ar | 32 | done (plain style) |
| hc | 63 | done in two parts (plain style) |
| bm | 77 | **done**: 4 recordings (parts of 17, 15, 27 and 18 cards), expressive style; listen first to bm-focus-18, 38, 53, 61, 63 |
| amn | 141 | wording ready (expressive style), 6 parts of 13 to 29 cards (about 1,000 to 1,150 words each), waiting for the owner's recordings |
| pur, gb, p11, th, others | see `site/data/seed-chapters.json` | not started |
