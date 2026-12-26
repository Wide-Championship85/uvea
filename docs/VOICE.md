# Voice ("Teach me") audio generator

**Building a chapter's voice: follow `docs/VOICE_SOP.md` (the step-by-step procedure).**

`tools/make_audio.py` makes one saved audio file per card with Gemini. Gemini is called only for new or changed cards, never when a visitor clicks. The website only plays the saved files.

## One-time setup (owner's computer)
1. Create a key at https://aistudio.google.com/apikey. A Gemini Pro subscription is not an API key.
2. Install Python 3 and ffmpeg (with libopus).
3. Never paste the key in chat, files or git. The script asks for it in a hidden prompt, or reads `GEMINI_API_KEY`.

## Commands
- Preview only, no Gemini call: `python3 tools/make_audio.py sa --dry-run --card sa6-0`
- Check model names: `python3 tools/make_audio.py --list-models`
- First real test, one card: `python3 tools/make_audio.py sa --card sa6-0`
- Whole chapter: `python3 tools/make_audio.py sa` (safe to rerun; finished cards are skipped)
- Useful flags: `--limit N`, `--stage script|audio|both`, `--voice`, `--tts-model`, `--text-model`, `--delay`.

## Files
- `site/assets/audio/scripts/<chapter>.json`: spoken wording per card. Set `"locked": true` on a card to keep your own edits.
- `site/assets/audio/manifest.json`: hash, length and size per card. A card is regenerated only if its hash changes.
- `site/assets/audio/<chapter>/<card id>.webm`: Opus, mono, about 20 kbps.

## Safeguards
Wording is validated (length, banned phrases, every number kept, highlighted ideas spoken). It is retried 3 times with feedback, then a plain fallback is used and reported. The audio length is checked against the word count. A daily-quota error stops the run cleanly, and rerunning resumes.

## Tested
Only against a local stub server. The real Gemini call was not tested from the sandbox, so run one card first and report the result.

## Making all chapters (no terminal)
1. On GitHub: Settings > Secrets and variables > Actions > New repository secret. Name `GEMINI_API_KEY`, value = your key. Type it only there.
2. Actions tab > "Make voice audio" > Run workflow. Leave chapter as `all` (or type one id such as `sa`). Optional: a limit.
3. It makes audio, then saves it into the repo (`site/assets/audio/`). When Gemini's daily limit is hit it stops cleanly and still saves what it made. Run it again later and it carries on.
4. Terminal alternative: `python3 tools/make_audio.py all` (same behaviour).

Size and limits: about 2,600 cards over 26 chapters, two Gemini calls per card. The free tier will need many daily runs, or billing. Audio is roughly 100 KB per card at 20 kbps.

## Manual route (free, no key): Google AI Studio by hand
Use this when the API's daily limit is the problem.
1. `python3 tools/audio_pack.py export <chapter> --per 5` writes `site/assets/audio/pack/<chapter>/STYLE.txt` and `chunk-01.txt`, `chunk-02.txt`, ... (one card per paragraph; cards that already have audio are left out).
2. In AI Studio (speech generation): choose the voice Sulafat (the speaker dropdown above the text), paste one chunk into the text box (the cards are separated by `<long pause>` tags), generate, download the audio. Do not paste STYLE.txt into the text box, because the voice reads it aloud; this AI Studio has no style box.
3. `python3 tools/audio_pack.py import <chapter> <chunk number> <audio file>` cuts the chunk at the pauses between cards (ffmpeg silencedetect, matched to each card's word count), checks every clip's length, and saves one clip per card. If the pauses do not match the cards it saves nothing and says which chunk to redo (`--accept` overrides).
4. Cards saved this way are marked `manual` in `site/assets/audio/manifest.json`, so `make_audio.py` and the workflow never overwrite them.
Spoken wording for a chapter can also be written by hand into `site/assets/audio/scripts/<chapter>.json` (`"locked": true`); `bc` was done this way and checked with the same validator.
