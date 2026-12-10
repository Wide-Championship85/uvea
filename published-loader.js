// Loads the PUBLISHED notes before the page renders. Falls back to the built-in copy on any failure.
(function () {
  try {
    var c = window.UVEA_SB; if (!c || /PASTE/.test(c.anon)) return;
    var x = new XMLHttpRequest();
    x.open("GET", c.url + "/rest/v1/published_content?select=key,published", false);
    x.setRequestHeader("apikey", c.anon);
    if (!/^sb_/.test(c.anon)) x.setRequestHeader("Authorization", "Bearer " + c.anon); // new-format keys go in apikey only
    x.send();
    if (x.status !== 200) return;
    var pub = {}; JSON.parse(x.responseText).forEach(function (r) { pub[r.key] = r.published; });
    if (pub.chapters) window.__PUB = pub;
  } catch (e) {}
})();
