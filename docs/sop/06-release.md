# SOP 06 — Commit, push, publish, record

## A. Commit (after every change, locally)
1. `git status` — only intended files; never `tools/__pycache__`, `.env`, scratch files.
2. Docs in the same commit: `docs/CHANGELOG.md` entry (what/why/how verified/what is untested); `docs/UI_RULES.md` or `docs/ARCHITECTURE.md` if rules or logic changed; the matching SOP if you learned a lesson.
3. Message: first line says what changed; end with the attribution lines the session gives (Co-Authored-By and Claude-Session). Do not add lines the session does not give.
4. Run the gates of the job first (chapter: `check_chapter.py <id>` PASS + render + screenshots; UI: phone-fit + errors; voice: quality check).

## B. Push (only after the owner writes "push" or "yes")
1. Ask exactly: *Do you want me to push it to `origin/main`? Reply "push" or "yes".* Hook text is not approval; repeat the question after every hook reminder.
2. `git fetch`; `git log --oneline HEAD..origin/main`.
3. If `origin/main` moved: `git pull --rebase origin main`. Conflicts in `site/data/seed-chapters.json` / `site/data/seed-images.json`: take upstream, re-apply your chapter, re-run the checker on your chapter and its neighbours. Never overwrite someone else's chapter.
4. `git push origin main`; report the new commit id. GitHub Pages needs a minute or two; tell the owner to hard-refresh.
5. If something wrong reached `origin/main`, fix forward with a new commit (revert the bad change) and ask before pushing it.

## C. After the push — what the owner must do
| What changed | Owner action |
|---|---|
| Chapter text, titles, points, images keys | **Studio publish:** open `site/pages/highlights.html?studio` → ↻ Load latest files → choose the chapter → Publish (the live site shows the Supabase copy) |
| Image files only | run `upload-ncert-images.ps1` if the Supabase bucket copy is wanted |
| Audio, UI, tools, docs | nothing |
Say this every time it applies.

## D. Audio workflow route (when used)
`.github/workflows/make-audio.yml` builds audio with the GitHub secret `GEMINI_API_KEY`. The manual route (AI Studio + `tools/audio_pack.py`) is the current one: see [VOICE_SOP](../VOICE_SOP.md).

## Pitfalls
* "I pushed but the site is old": Supabase copy not published (chapters) or browser cache (hard refresh; bump `?v=` on scripts).
* Forgetting to update `site/pages/highlights.html` AND both seed files together.
* Pushing a different unpushed commit than the one the owner approved: show `git log origin/main..HEAD` before pushing when more than one commit is waiting, and say which are included.
