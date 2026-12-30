// Keep repository-backed chapters and lab supplements available in public readers.
// Preserve published notes outside the supplemented sections.
(function () {
  var repositoryIds = ["p12", "colloid", "ogtest"];
  var supplementIds = ["sol", "kin", "pur", "sa", "hc", "alc", "ald", "amn", "ar", "hal", "gb", "iso", "orm", "bm"];

  function insertChapter(chapters, seed, index) {
    var next = seed.slice(index + 1).find(function (c) {
      return chapters.some(function (p) { return p.id === c.id; });
    });
    var at = next ? chapters.findIndex(function (c) { return c.id === next.id; }) : chapters.length;
    chapters.splice(at, 0, seed[index]);
  }

  function mergeLabSections(publishedChapter, seedChapter) {
    var sections = (publishedChapter.secs || []).slice();
    function matches(a, b) {
      return a.t === b.t || (b.p.length && a.p && a.p.some(function (p) { return p.id === b.p[0].id; }));
    }
    seedChapter.secs.forEach(function (section, position) {
      if (!section.t.startsWith("NCERT Lab Manual") || !section.p.length) return;
      var index = sections.findIndex(function (s) {
        return matches(s, section);
      });
      if (index >= 0) sections[index] = section;
      else {
        var next = seedChapter.secs.slice(position + 1).find(function (candidate) {
          return sections.some(function (s) { return matches(s, candidate); });
        });
        var at = next ? sections.findIndex(function (s) { return matches(s, next); }) : sections.length;
        sections.splice(at, 0, section);
      }
    });
    return Object.assign({}, publishedChapter, { secs: sections });
  }

  function merge(published, seed, seedImages, supplementImagesOnly) {
    if (!published || !Array.isArray(published.chapters) || !Array.isArray(seed)) return published;
    var chapters = published.chapters.slice();
    var images = Object.assign({}, published.images || {});

    repositoryIds.concat(supplementIds).forEach(function (id) {
      var index = seed.findIndex(function (c) { return c.id === id; });
      if (index < 0) return;
      var chapter = seed[index];
      var existing = chapters.findIndex(function (c) { return c.id === id; });
      if (existing < 0) insertChapter(chapters, seed, index);
      else if (repositoryIds.indexOf(id) >= 0) chapters[existing] = chapter;
      else chapters[existing] = mergeLabSections(chapters[existing], chapter);

      chapter.secs.forEach(function (section) {
        if (repositoryIds.indexOf(id) < 0 && (existing >= 0 || supplementImagesOnly) &&
            !section.t.startsWith("NCERT Lab Manual")) return;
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
