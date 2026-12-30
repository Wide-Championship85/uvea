const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../site/scripts/repository-p12.js"), "utf8"), context);
const merge = context.window.UVEARepositoryP12.merge;
const repo = [
  { id: "a", secs: [] },
  { id: "p12", secs: [{ p: [{ img: ["p12-figure"] }] }] },
  { id: "b", secs: [] }
];
const images = { "p12-figure": "repo.png", other: "repo-other.png" };

test("only p-Block and its referenced images come from the repository", () => {
  const published = {
    chapters: [{ id: "a", secs: [], name: "Published A" }, { id: "p12", secs: [] }],
    images: { "p12-figure": "old.png", other: "published.png" }
  };
  const result = merge(published, repo, images);
  assert.equal(result.chapters[0], published.chapters[0]);
  assert.equal(result.chapters[1], repo[1]);
  assert.equal(result.images["p12-figure"], "repo.png");
  assert.equal(result.images.other, "published.png");
  assert.equal(published.images["p12-figure"], "old.png");
  assert.notEqual(published.chapters[1], repo[1]);
});

test("a missing p-Block chapter is inserted in repository order", () => {
  const result = merge({ chapters: [repo[0], repo[2]], images: {} }, repo, images);
  assert.equal(Array.from(result.chapters, c => c.id).join(","), "a,p12,b");
});

test("unavailable repository data leaves the published copy unchanged", () => {
  const published = { chapters: [] };
  assert.equal(merge(published, [], images), published);
});
