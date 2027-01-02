# SOP 11 - Video lectures (handwritten whiteboard + voice)

A video lecture is a handwritten whiteboard that draws itself while a human voice teaches. It is **not a rendered video file**: it is a script of drawing steps (`lecture-N.js`) that the player (`site/pages/lecture.html`) draws live, plus saved voice audio. Normal playback uses repository files; optional personal Kore mode can generate and save cue audio from page-session API keys.

## Where things live
| Thing | Path |
|---|---|
| Player page (YouTube-style overlay controls, skip/double-tap, focus camera on phones, lecture list, end card) | `site/pages/lecture.html` (`?ch=<chapter id>&n=<lecture number>`) |
| Lecture script, one file per lecture | `site/lectures/<chapter id>/lecture-N.js` |
| List of lectures + voice file for each | `site/data/lectures/manifest.json` |
| Voice files | `site/assets/lectures/<chapter id>/lecture-N.mp3` |
| Choice "Cards / Video lectures" after tapping Interactive | `site/scripts/interactive.js` (`modeChoice`); shown only for chapters present in the manifest |
| Checker | `python3 tools/check_lectures.py` (also run by `tools/sync_content.py`) |

First chapter: `hal` (Unit 6, Haloalkanes and Haloarenes), 9 lectures. Content source is the NCERT chapter only.

## Add the voice to a lecture
1. Record or generate the voice for ONE lecture (AI Studio is fine, offline, by the owner). Listen to it fully; wrong chemistry stays wrong forever.
2. Save it as `site/assets/lectures/<ch>/lecture-N.mp3` (mp3, mono, 64-96 kbps is enough).
3. In `site/data/lectures/manifest.json` set that lecture's `"audio": "assets/lectures/<ch>/lecture-N.mp3"`.
4. Open `lecture.html?ch=<ch>&n=N&sync=1`. The **Add audio** button loads a file locally for testing; **Mark part (M)** records the time each camera cue should start while the voice plays. Copy the times, then edit the `t:` values of `camCues` and the start times of the drawings in `lecture-N.js` so the writing matches the voice. Re-run `python3 tools/check_lectures.py`. If the voice is longer or shorter than `totalDuration`, update `totalDuration` in the script and `duration` in the manifest.
5. Commit; push only when the owner says "push".

Until a voice file is set the lecture plays silently on a timer and the player shows "Voice not added yet".

## Temporary personal Kore Hinglish voice
Open any chapter lecture with ?ch=CH&n=N&live=1 to show **Kore Hinglish**. Enter a Gemini API key and a fine-grained GitHub token with Contents read/write access to this repository. Both credentials stay in page memory only; neither is written to site files or browser storage.

The player loads any voice already saved for the lecture, then reads its narration comment (or the saved Hinglish script when one exists). Gemini prepares one faithful, clean Roman-script Hinglish cue at a time, and Kore generates its audio. The player uploads that WAV under site/assets/lectures/CH/lecture-N-cue-K.wav, verifies it on GitHub, then adds its path to that lecture's cueAudio array in the manifest. Only after the link is saved does the current player expose and retime that cue. The active page keeps a temporary stitched buffer for playback; it does not cache generated audio in browser storage.

After every cue succeeds, the player also writes site/assets/lectures/CH/lecture-N.wav and records per-cue timing in cueDur. If generation, quota, or the final stitched-file save fails, completed cue files and mappings remain saved; playback offers the saved prefix with the remaining board sections silent, or a fully silent watch. Every board section remains visible and sections without voice show “Voice not added yet.” Switching lectures cancels further generation for the old lecture so its voice cannot attach to the new one.


## Make a lecture with AI Studio
Give it the NCERT text of ONE topic block and ask for a `registerLecture({...})` script in the same format as `site/lectures/hal/lecture-1.js` (use that file as the sample): `title: "Unit N - Lecture K: ..."`, `totalDuration`, `camCues` (time, centre, size, caption) and `build({handLine, ...})` with the whiteboard drawing calls. Rules for the prompt: NCERT content only, nothing added; exam traps shown in red; each camera cue 20-50 seconds; draw structures with the helper functions, never leave text off the board. Then:
1. Put the file at `site/lectures/<ch>/lecture-K.js` and add it to `manifest.json` (`n`, `title` without the "Unit - Lecture" prefix, `file`, `duration`, `audio: null`).
2. `python3 tools/check_lectures.py` -> `RESULT: PASS`.
3. Open it in the player and watch the whole lecture; check every formula and structure against the NCERT page.
4. A new chapter id in the manifest automatically gets the Cards / Video choice after Interactive.

## Rules
* Never commit an API key. The optional Kore Hinglish mode is only exposed with ?live=1; never commit either API token. Generated cue and stitched WAV files are intentionally committed under site/assets/lectures/CH/ and linked in the manifest after the owner enters a repository-scoped GitHub token.
* The player's drawing functions are fixed. A lecture file may only use `handCurve, handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText`; the checker fails anything else.
* Changing a lecture script changes what the voice must say: re-record or re-time the voice afterwards.
* Do not label the feature new or beta on the site.

## Sections (outline and progress)
Every camera cue of a lecture is one **section**. The player shows "Section 3 of 6 · name", a segmented progress bar (click a segment to jump), "Lecture 38% · Chapter 6% covered", and in the Lectures drawer each lecture with its sections (tick marks for sections already seen, tap a section to jump, also into another lecture). Section names come from `sections` in `site/data/lectures/manifest.json`, which is generated: after adding or changing any lecture run `python3 tools/lecture_sections.py` (name = optional `title` on the cue, else the first `title:true` heading of the scene, else the caption; weak names are fixed in `OVERRIDES` inside the tool). `check_lectures.py` fails if the sections do not match the camera cues.


## Voice (automatic, Hinglish)
Every lecture gets its voice by itself. You do nothing per lecture.
- **What runs:** `.github/workflows/lecture-audio.yml` ("Make lecture audio") runs `tools/make_lecture_audio.py`. It starts when a lecture file or a Hinglish script is pushed, every day at 08:00 IST (to continue after Gemini's daily limit), and by hand (GitHub > Actions > Make lecture audio > Run workflow; optional chapter and lecture number).
- **Keys:** only GitHub secrets, never in the site, chat or repo. Add them at Settings > Secrets and variables > Actions. Names: `GEMINI_API_KEY`, `GEMINI_API_KEYS` (several keys separated by commas or new lines), `GEMINI_API_KEY_2` ... `_5`. Calls are spread over all keys; a key that hits its daily limit is skipped. No GitHub token is needed: the job uses its own write permission.
- **Steps per lecture:** narration cues (top comment of the lecture file; lectures without one use the cue captions plus the words on the board) -> Hinglish wording `site/data/lectures/hinglish/<ch>/lecture-N.json` -> one voice clip per cue `site/assets/lectures/<ch>/clips/<key>.mp3` -> one joined file `lecture-N.<id>.mp3` -> `audio` and `cueDur` (length of every cue) in the manifest.
- **Cache:** a cue is only sent to Gemini if it is new or its wording changed. Edit any Hinglish line in the JSON to change what is said (only that cue is re-voiced); add `"locked": true` to keep your wording even if the English narration changes. A lecture with only some cues done plays up to the last finished cue; the next run continues.
- **Sync:** the player redraws the board to the real length of each cue (`cueDur`), so the drawing follows the voice with no manual timing. `?sync=1` is only for a voice you recorded yourself.
- **Settings:** voice, models, skipped chapters in `site/data/lectures/audio-settings.json`.
- **Local run:** `python3 tools/make_lecture_audio.py <chapter|all> [--lecture N] [--dry-run|--offline]` with the key in the environment variable.
- **Player:** the voice file starts loading as soon as the lecture opens; the lecture starts by itself when the browser allows sound without a tap, otherwise the first tap on Start begins it at once. Switching lectures stops the old voice and clears the old board.


## NCERT figures in a lecture
- `tools/lecture_figures.py` writes `site/data/lectures/figures.json`: for every part of a lecture, the NCERT crops to show. A crop is attached when the part's narration, caption or board text says "Fig. 6.1", "Table 6.3", "Example 6.2" or "Problem 8.20" and the crop exists in `site/assets/images/ncert-images/`, or when it is listed by hand in `MANUAL` in that tool (mechanisms and schemes without a figure number).
- The player opens the first figure of a part large for about 5 seconds before the part is taught, then keeps all of them as small cards at the top right (tap one to open it, tap again to close).
- Run `python3 tools/lecture_figures.py` after adding or changing a lecture, and commit `figures.json`. Lectures written from the AI Studio prompt get figures automatically as long as they name the NCERT item (rule M4).
- Mechanisms: use `handCurve` for electron-flow arrows; see MECHANISM RULES in `docs/AI_STUDIO_LECTURE_PROMPT.md`.

## Picture quality and camera
- The camera frames the union of the planned area and everything actually drawn in that part, so nothing is cut at the corners (`cueBounds`).
- The board layer is never pinned to one raster size (no `will-change: transform`), so text stays sharp after zooming or entering full screen.
