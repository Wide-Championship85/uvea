"""Parser test on a made-up page (fixtures/pyq-page.html). The fixture is test data only and is never loaded into the question bank."""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import scrape
lines = scrape.page_lines((pathlib.Path(__file__).parent / "fixtures/pyq-page.html").read_text(encoding="utf-8"))
items, skipped = scrape.extract(lines)
r = [scrape.finish(x, "Test", "https://example.org/t", "test") for x in items]
assert len(r) == 2 and len(skipped) == 1, (len(r), len(skipped))
assert r[0]["a"] == [1] and r[0]["type"] == "single" and r[0]["exam"] == "JEE Main" and r[0]["year"] == "2023" and "Shift 1" in r[0]["t"], r[0]
assert r[0]["o"] == ["first option", "second option", "third option", "fourth option"] and r[0]["s"].startswith("Parser test explanation line one"), r[0]
assert r[1]["a"] == [0, 2] and r[1]["type"] == "multi" and r[1]["exam"] == "JEE Advanced" and r[1]["o"][2] == "gamma", r[1]
assert all(x["status"] == "unverified" for x in r)
print("scrape parser: PASS")
