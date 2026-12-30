"""Parser test on a made-up page (fixtures/pyq-page.html). The fixture is test data only and is never loaded into the question bank."""
import pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import scrape
lines = scrape.page_lines((pathlib.Path(__file__).parent / "fixtures/pyq-page.html").read_text(encoding="utf-8"))
items, skipped = scrape.extract(lines)
r = [scrape.finish(x, "Test", "https://example.org/t", "test") for x in items]
assert len(r) == 3 and len(skipped) == 1, (len(r), len(skipped))
assert r[0]["a"] == [1] and r[0]["type"] == "single" and r[0]["exam"] == "JEE Main" and r[0]["year"] == "2023" and "Shift 1" in r[0]["t"], r[0]
assert r[0]["o"] == ["first option", "second option", "third option", "fourth option"] and r[0]["s"].startswith("Parser test explanation line one"), r[0]
assert r[1]["a"] == [0, 2] and r[1]["type"] == "multi" and r[1]["exam"] == "JEE Advanced" and r[1]["o"][2] == "gamma", r[1]
assert r[2]["needs_image"] is True and r[2]["page"] is None, r[2]
assert all(x["status"] == "unverified" for x in r)

# Small invented regression sample only; this fixture is never copied into the published bank.
sample = (pathlib.Path(__file__).parent / "fixtures/advanced-defects.txt").read_text(encoding="utf-8")
items, skipped = scrape.extract(scrape.tidy(sample.splitlines()), ("JEE Advanced", "2024", ""))
rows = [scrape.finish(x, "Test fixture", "https://example.org/test", "test") for x in items]
assert len(rows) == 5, [(x.get("question_number"), x["q"][:80]) for x in rows]
assert rows[0]["question_number"] == 1 and rows[0]["o"] == ["alpha option", "beta option", "gamma option", "delta option"]
assert rows[1]["question_number"] == 2 and rows[1]["o"] == ["own one", "own two", "own three", "own four"]
assert "own one" not in rows[0]["q"] and "alpha option" not in rows[1]["q"]
assert rows[2]["type"] == "multi" and rows[2]["a"] == [0, 2]
assert rows[3]["type"] == "int" and rows[3]["a"] == 7
assert rows[4]["needs_image"] is True and rows[4]["page"] == 4
assert len(skipped) == 1 and skipped[0]["page"] == 4
assert not any(re.search(r"\b\d+/\d+\b", x["q"]) for x in rows)
print("scrape parser: PASS")
