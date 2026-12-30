// Keep repository-backed chapters and their images available in the public reader.
// Other chapters continue to use the published copy.
(function () {
  var repositoryIds = ["p12", "ogtest"];

  function merge(published, seed, seedImages) {
    if (!published || !Array.isArray(published.chapters) || !Array.isArray(seed)) return published;
    var chapters = published.chapters.slice();
    var images = Object.assign({}, published.images || {});

    repositoryIds.forEach(function (id) {
      var index = seed.findIndex(function (c) { return c.id === id; });
      if (index < 0) return;
      var chapter = seed[index];
      var existing = chapters.findIndex(function (c) { return c.id === id; });
      if (existing >= 0) chapters[existing] = chapter;
      else {
        var next = seed.slice(index + 1).find(function (c) {
          return chapters.some(function (p) { return p.id === c.id; });
        });
        var at = next ? chapters.findIndex(function (c) { return c.id === next.id; }) : chapters.length;
        chapters.splice(at, 0, chapter);
      }

      chapter.secs.forEach(function (section) {
        section.p.forEach(function (point) {
          (point.img || []).forEach(function (key) {
            if (seedImages && Object.prototype.hasOwnProperty.call(seedImages, key)) images[key] = seedImages[key];
          });
        });
      });
    });
    return { chapters: chapters, images: images };
  }

  window.UVEARepositoryP12 = { merge: merge };
})();
