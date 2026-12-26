// Public visitors render the built-in notes first, then refresh from Supabase in the background.
// Studio keeps its synchronous draft bootstrap so the authenticated editor can start from the draft.
(function () {
  try {
    var c = window.UVEA_SB;
    if (!c || /PASTE/.test(c.anon)) return;
    var studio = /[?&]studio\b/.test(location.search);
    var page = location.pathname.split("/").pop();

    function authToken() {
      if (!studio) return null;
      try {
        var ref = c.url.match(/https:\/\/([^.]+)\./)[1];
        var s = JSON.parse(localStorage.getItem("sb-" + ref + "-auth-token") || "null");
        return s && s.access_token && s.expires_at * 1000 > Date.now() + 30000 ? s.access_token : null;
      } catch (e) { return null; }
    }

    function headers(bearer) {
      var h = { apikey: c.anon };
      if (bearer) h.Authorization = "Bearer " + bearer;
      else if (!/^sb_/.test(c.anon)) h.Authorization = "Bearer " + c.anon;
      return h;
    }

    function publish(rows, key) {
      if (!rows) return null;
      var pub = {};
      rows.forEach(function (r) {
        if (!r[key]) return;
        var value = r[key];
        if (r.key === "images" && value && typeof value === "object") {
          Object.keys(value).forEach(function (imageKey) {
            var image = value[imageKey];
            if (typeof image === "string" && image.indexOf("ncert-images/") === 0) value[imageKey] = "../assets/images/" + image;
            else if (Array.isArray(image) && typeof image[0] === "string" && image[0].indexOf("ncert-images/") === 0) image[0] = "../assets/images/" + image[0];
          });
        }
        pub[r.key] = value;
      });
      return pub.chapters ? pub : null;
    }

    // This is the only route that needs the editor's private draft before its scripts start.
    if (studio) {
      function getSync(path, bearer) {
        var x = new XMLHttpRequest();
        x.open("GET", c.url + "/rest/v1/" + path, false);
        Object.keys(headers(bearer)).forEach(function (k) { x.setRequestHeader(k, headers(bearer)[k]); });
        x.send();
        return x.status === 200 ? JSON.parse(x.responseText) : null;
      }
      var tok = authToken();
      var rows = tok ? getSync("site_content?select=key,draft", tok) : null;
      var useDraft = !!(rows && rows.some(function (r) { return r.key === "chapters" && r.draft; }));
      var pub = useDraft ? publish(rows, "draft") : publish(getSync("published_content?select=key,published"), "published");
      if (pub) { window.__PUB = pub; window.__DRAFT_LOADED = useDraft; }
      window.__PUB_READY = Promise.resolve(pub);
      return;
    }

    // The large built-in CH array can render while this request is in flight or unavailable.
    window.__PUB_READY = fetch(c.url + "/rest/v1/published_content?select=key,published", {
      headers: headers(null),
      cache: "no-cache"
    }).then(function (r) {
      if (!r.ok) return null;
      return r.json();
    }).then(function (rows) {
      var pub = publish(rows, "published");
      if (pub) window.__PUB = pub;
      return pub;
    }).catch(function () { return null; });
  } catch (e) {
    window.__PUB_READY = Promise.resolve(null);
  }
})();
