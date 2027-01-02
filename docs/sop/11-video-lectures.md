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
Open the player with `&live=1` to show **Kore Hinglish**. Enter a Gemini API key when prompted; it is used in memory for that request and is not saved to the site or browser storage. The player reads the current lecture's narration comment, asks Gemini to translate each cue into Roman-script Hinglish, generates a Kore clip per cue, and retimes each cue's board animation to its clip. The player prompts for a fine-grained GitHub token, uploads each finished cue immediately as `site/assets/lectures/p12/lecture-N-cue-K.wav`, and adds its path to the lecture's `cueAudio` array in the manifest. All board sections remain visible with partial cue lists; sections without audio play silently and show “Voice not added yet.” After all cue clips finish, it also writes the stitched `lecture-N.wav` and sets the lecture's `audio` path. Gemini and GitHub tokens are kept only in page memory. Once the repository deployment updates, later visits load saved cue audio without calling Gemini; incomplete lectures keep Kore Hinglish available for remaining cues.

## Make a lecture with AI Studio
Give it the NCERT text of ONE topic block and ask for a `registerLecture({...})` script in the same format as `site/lectures/hal/lecture-1.js` (use that file as the sample): `title: "Unit N - Lecture K: ..."`, `totalDuration`, `camCues` (time, centre, size, caption) and `build({handLine, ...})` with the whiteboard drawing calls. Rules for the prompt: NCERT content only, nothing added; exam traps shown in red; each camera cue 20-50 seconds; draw structures with the helper functions, never leave text off the board. Then:
1. Put the file at `site/lectures/<ch>/lecture-K.js` and add it to `manifest.json` (`n`, `title` without the "Unit - Lecture" prefix, `file`, `duration`, `audio: null`).
2. `python3 tools/check_lectures.py` -> `RESULT: PASS`.
3. Open it in the player and watch the whole lecture; check every formula and structure against the NCERT page.
4. A new chapter id in the manifest automatically gets the Cards / Video choice after Interactive.

## Rules
* Never commit an API key. The optional Kore Hinglish mode is only exposed with `&live=1`; never commit either API token. The generated WAV is intentionally committed to `site/assets/lectures/p12/` and linked in the manifest after the owner enters a repository-scoped GitHub token.
* The player's drawing functions are fixed. A lecture file may only use `handLine, handDoubleLine, handArrow, handBenzene, handCyclohexane, handCyclohexene, handCircle, handHighlight, handBox, handText`; the checker fails anything else.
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
