# Voice ("Teach me") audio generator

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
- `audio/scripts/<chapter>.json`: spoken wording per card. Set `"locked": true` on a card to keep your own edits.
- `audio/manifest.json`: hash, length and size per card. A card is regenerated only if its hash changes.
- `audio/<chapter>/<card id>.webm`: Opus, mono, about 20 kbps.

## Safeguards
Wording is validated (length, banned phrases, every number kept, highlighted ideas spoken). It is retried 3 times with feedback, then a plain fallback is used and reported. The audio length is checked against the word count. A daily-quota error stops the run cleanly, and rerunning resumes.

## Tested
Only against a local stub server. The real Gemini call was not tested from the sandbox, so run one card first and report the result.
