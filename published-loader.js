// Loads notes before the page renders. Visitors get the PUBLISHED copy.
// The signed-in owner, on ?studio, gets the private DRAFT instead. Any failure falls back to built-in content.
(function () {
  try {
    var c = window.UVEA_SB; if (!c || /PASTE/.test(c.anon)) return;
    function get(path, bearer) {
      var x = new XMLHttpRequest(); x.open("GET", c.url + "/rest/v1/" + path, false);
      x.setRequestHeader("apikey", c.anon);
      if (bearer) x.setRequestHeader("Authorization", "Bearer " + bearer);
      else if (!/^sb_/.test(c.anon)) x.setRequestHeader("Authorization", "Bearer " + c.anon);
      x.send(); return x.status === 200 ? JSON.parse(x.responseText) : null;
    }
    var tok = null;
    if (/[?&]studio\b/.test(location.search)) {
      try {
        var ref = c.url.match(/https:\/\/([^.]+)\./)[1];
        var s = JSON.parse(localStorage.getItem("sb-" + ref + "-auth-token") || "null");
        if (s && s.access_token && s.expires_at * 1000 > Date.now() + 30000) tok = s.access_token;
      } catch (e) {}
    }
    var rows = tok ? get("site_content?select=key,draft", tok) : null;
    var pub = {}, useDraft = !!(rows && rows.some(function (r) { return r.key === "chapters" && r.draft; }));
    if (useDraft) rows.forEach(function (r) { if (r.draft) pub[r.key] = r.draft; });
    else { rows = get("published_content?select=key,published"); if (!rows) return; rows.forEach(function (r) { pub[r.key] = r.published; }); }
    if (pub.chapters) { window.__PUB = pub; window.__DRAFT_LOADED = useDraft; }
  } catch (e) {}
})();
