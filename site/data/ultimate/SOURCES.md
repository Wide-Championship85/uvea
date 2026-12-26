# UVEA Ultimate source register

All source records are in [`tools/ultimate/sources.json`](../../../tools/ultimate/sources.json). `publish_ok` defaults to `false`. Collection, matching and answer review do not publish content; source data only becomes eligible when the owner changes that flag and rebuilds. No source pages were fetched as part of this implementation.

| Source | Current use | Terms record | Publish |
|---|---|---|---|
| SATHEE | parser fixture only; no live items | terms pages not inspected | No |
| NTA | considered; no live items | terms pages not inspected | No |
| Chemistry LibreTexts | no new items | terms pages not inspected | No |
| Collegedunia | legacy URLs exist in preserved Basicity pilot only | legacy references; no new content | No |

The 818-concept topic registry is built from the repository's existing NCERT chapter cards. That means linked NCERT note cards and their in-repository image map, not copied external prose. The exact legacy `amn-basicity.json` remains preserved and has a legacy provenance-review caveat; it is excluded from the new source pipeline.

The source report script produces collected, verified and ready-to-ship counts from staged items. Empty staging currently means zero collected, zero verified and zero ready-to-ship. To publish a source, review its terms and contents, then set its `publish_ok` field to `true`. Run `python tools/ultimate/drop_noncommercial.py --apply` to disable enabled sources whose recorded terms include `NC`.
