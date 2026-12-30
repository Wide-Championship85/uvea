// Exercise the public reader's repository/published merge with the real seed data.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const seed = JSON.parse(read("site/data/seed-chapters.json"));
const images = JSON.parse(read("site/data/seed-images.json"));
const context = { window: {} };
vm.runInNewContext(read("site/scripts/repository-p12.js"), context);
const merge = context.window.UVEARepositoryP12.merge;
const other = { id: "other", secs: [] };
const published = {
  chapters: [other, { id: "ogtest", secs: [] }, { id: "p12", secs: [] }],
  images: { untouched: "published" },
};
const result = merge(published, seed, images);
assert.equal(result.chapters[0], other);
for (const id of ["p12", "ogtest"]) {
  const chapter = seed.find((c) => c.id === id);
  assert.ok(chapter, id + " is in the seed");
  assert.equal(result.chapters.find((c) => c.id === id), chapter);
  for (const section of chapter.secs) {
    for (const point of section.p) {
      for (const key of point.img || []) {
        if (Object.prototype.hasOwnProperty.call(images, key)) assert.equal(result.images[key], images[key]);
      }
    }
  }
}
assert.equal(result.images.untouched, "published");
assert.equal(published.chapters[1].secs.length, 0);
const missing = merge({ chapters: [other], images: {} }, seed, images);
assert.ok(missing.chapters.some((c) => c.id === "ogtest"));
console.log("Repository chapter merge: PASS");
