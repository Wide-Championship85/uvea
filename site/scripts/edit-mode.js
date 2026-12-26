// Visual editor. Only loads on ?studio. Needs the owner's login; the database enforces it.
(function () {
  const C = window.UVEA_SB, $ = (s, r) => (r || document).querySelector(s);
  const css = document.createElement("style");
  css.textContent = `.uv-edit{position:absolute;top:8px;right:8px;z-index:50;width:32px;height:32px;border-radius:50%;border:0;background:#4b3fd6;color:#fff;font-size:16px;cursor:pointer;box-shadow:0 2px 8px #0004}
  .uv-bar{position:fixed;right:14px;bottom:14px;z-index:9998;display:flex;gap:8px;align-items:center;background:#16144a;color:#fff;padding:9px 12px;border-radius:14px;font:13px Inter,system-ui,sans-serif;box-shadow:0 6px 24px #0006}
  .uv-bar button,.uv-box button{font:inherit;border:1px solid #fff4;background:#0000;color:inherit;border-radius:8px;padding:6px 11px;cursor:pointer}
  .uv-bar .p{background:#12805c;border-color:#12805c}.uv-bar .d{color:#ffb3c1}
  .uv-m{position:fixed;inset:0;z-index:9999;background:#0008;display:grid;place-items:center;font:14px Inter,system-ui,sans-serif}
  .uv-box{background:#fff;color:#16144a;border-radius:14px;padding:16px;width:min(900px,96vw);max-height:92vh;overflow:auto;display:grid;gap:8px}
  .uv-box button{border-color:#c9cbe0;color:#16144a}.uv-box .uv-p{background:#4b3fd6;color:#fff;border-color:#4b3fd6}
  .uv-box input,.uv-raw{width:100%;border:1px solid #c9cbe0;border-radius:8px;padding:8px;font:inherit;color:#16144a;background:#fff}.uv-raw{min-height:200px;font:12px ui-monospace,monospace}
  .uv-ed{border:1px solid #c9cbe0;border-radius:8px;padding:10px;min-height:140px;max-height:42vh;overflow:auto;background:#fff;color:#111}.uv-x{min-height:60px}
  .uv-r,.uv-tb{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.uv-r b{flex:1}.uv-box label{font-size:12px;color:#6b6f8a}
  .uv-ir{display:flex;gap:8px;align-items:center;border:1px solid #e1e3ee;border-radius:8px;padding:6px}.uv-ir img{height:64px;max-width:120px;object-fit:contain;background:#fff;border-radius:4px;border:1px solid #e1e3ee}.uv-ir span{flex:1;color:#6b6f8a}.uv-im{display:grid;gap:6px}
  [hidden]{display:none!important}.uv-art{margin:0!important;box-shadow:none!important;display:block!important;width:auto!important}.uv-art .uv-ed{border:0;padding:0;max-height:46vh;min-height:160px}.uv-box input[type=color]{width:34px;height:26px;padding:0;border:1px solid #c9cbe0;border-radius:6px}.uv-tt{display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:#eeeaff;padding:6px 8px;border-radius:8px}.uv-tt b{font-size:12px}
  .uv-sctl{margin-left:auto;display:inline-flex;gap:4px}.uv-sctl button{font:13px Inter,sans-serif;border:1px solid #4b3fd6;background:#fff;color:#4b3fd6;border-radius:6px;padding:2px 8px;cursor:pointer}.uv-sctl button:hover{background:#4b3fd6;color:#fff}h2.sec{display:flex;align-items:center;gap:10px}
  .uv-ctl .uv-edit.g{background:#16144a;cursor:grab;font-size:15px}.pt.uv-drag{opacity:.35;outline:2px dashed #4b3fd6}.pt.uv-b{box-shadow:0 -5px 0 #4b3fd6!important}.pt.uv-a{box-shadow:0 5px 0 #4b3fd6!important}h2.sec.uv-in,#rail a.uv-in{outline:3px solid #4b3fd6;outline-offset:2px;background:#eeeaff}
  .uv-ctl .uv-edit.s{background:#8a8fa8}.uv-ctl .uv-edit.s.on{background:#e0a800;box-shadow:0 0 0 2px #fff,0 0 0 4px #e0a800}
  .uv-sw{width:30px;height:26px;padding:0!important;border-radius:6px!important}
  .uv-ctl{position:absolute;top:8px;right:8px;z-index:50;display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;max-width:75%}
  .uv-ctl .uv-edit{position:static;width:28px;height:28px;font-size:13px;padding:0}.uv-ctl .uv-edit.o{background:#6b6f8a}.uv-ctl .uv-edit.x{background:#d0183c}
  .uv-box select{width:100%;border:1px solid #c9cbe0;border-radius:8px;padding:8px;font:inherit;color:#16144a;background:#fff}.uv-math{display:inline-block;cursor:pointer;border-radius:3px}.uv-math:hover{outline:2px dashed #7719aa}.uv-md{display:block;text-align:center;margin:8px 0}`;
  document.head.appendChild(css);
  let sb, dirty = false, bar;
  const flash = (t, bad) => { if (bar) { $(".uv-s", bar).textContent = t; $(".uv-s", bar).style.color = bad ? "#ffb3c1" : "#fff"; } };
  const mk = () => { dirty = true; flash("Unsaved changes", 1); };

  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js";
  s.onload = start; document.head.appendChild(s);

  async function start() {
    if (window.__PUB_READY) await window.__PUB_READY;
    sb = supabase.createClient(C.url, C.anon);
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return loginUI();
    if (!window.__DRAFT_LOADED && !sessionStorage.uvReload) { sessionStorage.uvReload = 1; location.reload(); return; }
    sessionStorage.removeItem("uvReload"); barUI(); dnd(); decorate();
    new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });
  }

  // Load the newest committed content (seed-chapters.json / seed-images.json from the site files) into the draft.
  // Nothing goes live until you press Publish.
  async function syncUI() {
    const m = document.createElement("div"); m.className = "uv-m";
    m.innerHTML = `<div class="uv-box" style="width:min(460px,96vw)"><b>Load latest files into this draft</b><label>This replaces the chosen chapter(s) in your draft with the newest version saved in the website files. Your draft edits to those chapters are overwritten. Press Publish afterwards to make it live.</label><select class="uv-sc"><option value="*">Choose…</option></select><div class="uv-r"><button class="uv-p uv-go" disabled>Load into draft</button><button class="uv-no">Cancel</button></div><div class="uv-e" style="color:#b00020;font-size:12px"></div></div>`;
    document.body.appendChild(m);
    const sel = $(".uv-sc", m), go = $(".uv-go", m), er = $(".uv-e", m); let files;
    $(".uv-no", m).onclick = () => m.remove();
    try {
      const v = "?v=" + Date.now(), [c, i] = await Promise.all(["../data/seed-chapters.json", "../data/seed-images.json"].map((f) => fetch(f + v, { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(f + " " + r.status); return r.json(); })));
      files = { c: Array.isArray(c) ? c : c.chapters, i };
      sel.innerHTML = `<option value="">Choose…</option><option value="*">ALL chapters and images</option>` + files.c.map((x) => `<option value="${x.id}">${(x.name || x.id).replace(/</g, "&lt;")}</option>`).join("");
      go.disabled = false;
    } catch (e) { er.textContent = "Could not read the site files: " + e.message; return; }
    go.onclick = () => {
      const v = sel.value; if (!v) { er.textContent = "Choose what to load."; return; }
      // Runtime fields (icon svg etc.) are added by highlights.html after load; keep/rebuild them or the chapter title shows "undefined".
      const RT = ["ico", "acc", "branch", "icon"], icon = (c) => "<svg class=\"ci\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" + ((typeof ICP !== "undefined" && (ICP[c.id] || ICP.cp)) || "") + "</svg>";
      const put = (old, nc) => { const keep = {}, o = old || {}; RT.forEach((k) => { if (o[k] != null) keep[k] = o[k]; }); for (const k of Object.keys(o)) delete o[k]; Object.assign(o, nc); RT.forEach((k) => { if (o[k] == null && keep[k] != null) o[k] = keep[k]; }); if (o.ico == null) o.ico = icon(o); return o; };
      if (v === "*") { const olds = CH.slice(); CH.length = 0; files.c.forEach((x) => CH.push(put(olds.find((o) => o.id === x.id) ? { ...olds.find((o) => o.id === x.id) } : null, JSON.parse(JSON.stringify(x))))); }
      else {
        const nc = JSON.parse(JSON.stringify(files.c.find((x) => x.id === v))), at = CH.findIndex((x) => x.id === v);
        if (at >= 0) put(CH[at], nc); else CH.push(put(null, nc));
      }
      Object.assign(IMG, files.i); mk(); m.remove();
      try { cur = Math.min(cur, CH.length - 1); render(); } catch (e) { location.reload(); }
      flash("Loaded from site files. Press Publish to make it live.", 1);
    };
  }
  function loginUI() {
    const m = document.createElement("div"); m.className = "uv-m";
    m.innerHTML = `<form class="uv-box" style="width:320px"><b>Studio sign-in</b><input type="email" placeholder="Email" autocomplete="username"><input type="password" placeholder="Password" autocomplete="current-password"><button class="uv-p">Sign in</button><div class="e" style="color:#d0183c"></div></form>`;
    document.body.appendChild(m);
    $("form", m).onsubmit = async (e) => {
      e.preventDefault(); const i = m.querySelectorAll("input");
      const { error } = await sb.auth.signInWithPassword({ email: i[0].value.trim(), password: i[1].value });
      if (error) $(".e", m).textContent = "Sign-in failed."; else location.reload();
    };
  }
  function barUI() {
    bar = document.createElement("div"); bar.className = "uv-bar";
    bar.innerHTML = `<span>✎ Editing draft</span><span class="uv-s" style="opacity:.85"></span><button data-a="save">Save draft</button><button data-a="sync" title="Replace this draft with the latest files from the website repo">↻ Load latest files</button><button class="p" data-a="pub">Publish</button><button class="d" data-a="exit">Exit</button>`;
    document.body.appendChild(bar);
    bar.onclick = async (e) => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === "exit") { if (!dirty || confirm("Leave without saving your changes?")) location.href = location.pathname; return; }
      if (a === "sync") { syncUI(); return; }
      try { await save(a === "pub"); } catch (err) { flash("Failed: " + err.message, 1); }
    };
    addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); save(false).catch((x) => flash("Failed: " + x.message, 1)); } });
    addEventListener("beforeunload", (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } });
  }
  async function save(publish) {
    if (publish && !confirm("Publish the current draft to the live site?")) return;
    const now = new Date().toISOString(), data = { chapters: CH, images: IMG }, keys = ["chapters", "images"];
    let r = await sb.from("site_content").upsert(keys.map((k) => ({ key: k, draft: data[k], updated_at: now })), { onConflict: "key" });
    if (r.error) throw r.error;
    r = await sb.from("content_versions").insert(keys.map((k) => ({ key: k, data: data[k], kind: publish ? "publish" : "draft" })));
    if (r.error) throw r.error;
    if (publish) for (const k of keys) { r = await sb.from("site_content").update({ published: data[k], published_at: now }).eq("key", k); if (r.error) throw r.error; }
    dirty = false; flash((publish ? "Published " : "Draft saved ") + new Date().toLocaleTimeString());
  }

  function findPoint(id) { for (const c of CH) for (const s of c.secs) for (const p of s.p) if (String(p.id) === String(id)) return p; }
  const strip = (h) => String(h || "").replace(/<[^>]+>/g, "");
  function where(pt) { for (const c of CH) for (const sc of c.secs) { const i = sc.p.indexOf(pt); if (i >= 0) return { c, s: sc, i }; } }
  function addAfter(pt) { const w = where(pt), n = { id: "uv" + Date.now().toString(36) + Math.random().toString(36).slice(2, 4), t: "New point", h: "<p>Type here…</p>", tags: "" }; w.s.p.splice(w.i + 1, 0, n); return n; }
  function shift(pt, d) { const w = where(pt), j = w.i + d; if (j < 0 || j >= w.s.p.length) return false; [w.s.p[w.i], w.s.p[j]] = [w.s.p[j], w.s.p[w.i]]; return true; }
  function delPoint(pt) { const w = where(pt); w.s.p.splice(w.i, 1); return w; }
  function dupPoint(pt) { const w = where(pt), n = JSON.parse(JSON.stringify(pt)); n.id = "uv" + Date.now().toString(36) + Math.random().toString(36).slice(2, 4); n.t = strip(pt.t) + " (copy)"; w.s.p.splice(w.i + 1, 0, n); return n; }
  function moveModal(pt, done) {
    const w = where(pt), m = document.createElement("div"); m.className = "uv-m"; m.style.zIndex = 10003;
    m.innerHTML = `<div class="uv-box" style="width:min(520px,96vw)"><b>Move “${E(strip(pt.t))}”</b><label>Chapter</label><select class="mv-c"></select><label>Section</label><select class="mv-s"></select><input class="mv-n" placeholder="Name of the new section" hidden><label>Position</label><select class="mv-p"><option value="end">At the end of the section</option><option value="start">At the start of the section</option></select><div class="uv-r"><button class="uv-p" data-ok>Move</button><button data-x>Cancel</button></div></div>`;
    document.body.appendChild(m);
    const $c = $(".mv-c", m), $s = $(".mv-s", m), $n = $(".mv-n", m);
    $c.innerHTML = CH.map((c, i) => `<option value="${i}">${E((c.cls ? c.cls + " · " : "") + strip(c.name))}</option>`).join(""); $c.value = CH.indexOf(w.c);
    const fill = () => { const c = CH[+$c.value]; $s.innerHTML = c.secs.map((x, i) => `<option value="${i}">${E(strip(x.t))}</option>`).join("") + `<option value="-1">＋ New section…</option>`; if (c === w.c) $s.value = c.secs.indexOf(w.s); $n.hidden = true; };
    fill(); $c.onchange = fill; $s.onchange = () => { $n.hidden = $s.value !== "-1"; };
    m.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-x")) return m.remove();
      if (!b.hasAttribute("data-ok")) return;
      const c = CH[+$c.value]; let sc;
      if ($s.value === "-1") { const nm = $n.value.trim(); if (!nm) { $n.focus(); return; } sc = { t: nm, p: [] }; c.secs.push(sc); } else sc = c.secs[+$s.value];
      delPoint(pt); if ($(".mv-p", m).value === "start") sc.p.unshift(pt); else sc.p.push(pt);
      m.remove(); done();
    };
  }
  function cardOp(id, op) {
    const pt = findPoint(id); if (!pt) return; const keep = () => { render(); mk(); const el = document.querySelector(`article.pt[data-id="${CSS.escape(String(id))}"]`); if (el) el.scrollIntoView({ block: "center" }); };
    if (op === "up" || op === "down") { if (shift(pt, op === "up" ? -1 : 1)) keep(); else flash("Already at the " + (op === "up" ? "start" : "end") + " of its section"); }
    else if (op === "star") { const on = String(pt.tags || "").includes("k"); pt.tags = on ? String(pt.tags).replace(/k/g, "") : String(pt.tags || "") + "k"; keep(); flash(on ? "Unstarred" : "Starred ★"); }
    else if (op === "add") { const n = addAfter(pt); render(); mk(); openEd(n.id); }
    else if (op === "move") moveModal(pt, () => { render(); mk(); flash("Moved — remember to Save draft"); });
    else if (op === "del") { if (confirm("Delete this note?\n\n" + strip(pt.t))) { delPoint(pt); render(); mk(); } }
  }
  /* ---- drag & drop: move a note before/after another note, to the start of a section (heading) or the end of one (left list) ---- */
  function dnd() {
    let drag = null, tgt = null;
    const clear = () => document.querySelectorAll(".uv-b,.uv-a,.uv-in,.uv-drag").forEach((e) => e.classList.remove("uv-b", "uv-a", "uv-in", "uv-drag"));
    const find = (e) => { const t = e.target.closest ? e.target : e.target.parentElement; if (!t) return null; const a = t.closest("article.pt[data-id]"); if (a) { const r = a.getBoundingClientRect(); return { k: "card", el: a, before: e.clientY < r.top + r.height / 2 }; } const h = t.closest("h2.sec[id^='s']"); if (h) return { k: "head", el: h }; const l = t.closest("#rail a[data-s]"); if (l) return { k: "rail", el: l }; return null; };
    document.addEventListener("dragstart", (e) => { const a = e.target.closest && e.target.closest("article.pt[data-id]"); if (!a || !a.draggable) return; drag = a.dataset.id; e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", drag); e.dataTransfer.setDragImage(a, 20, 20); } catch (x) {} setTimeout(() => a.classList.add("uv-drag"), 0); });
    document.addEventListener("dragend", () => { document.querySelectorAll("article.pt[draggable=true]").forEach((a) => (a.draggable = false)); drag = null; tgt = null; clear(); });
    document.addEventListener("dragover", (e) => {
      if (!drag) return; const f = find(e); document.querySelectorAll(".uv-b,.uv-a,.uv-in").forEach((x) => x.classList.remove("uv-b", "uv-a", "uv-in"));
      if (e.clientY < 90) scrollBy(0, -22); else if (e.clientY > innerHeight - 90) scrollBy(0, 22);
      if (!f || (f.k === "card" && f.el.dataset.id === drag)) { tgt = null; return; }
      e.preventDefault(); e.dataTransfer.dropEffect = "move"; tgt = f; f.el.classList.add(f.k === "card" ? (f.before ? "uv-b" : "uv-a") : "uv-in");
    });
    document.addEventListener("drop", (e) => {
      if (!drag || !tgt) return; e.preventDefault(); const pt = findPoint(drag), t = tgt; clear(); if (!pt) return;
      const c = CH[cur]; let sec, at;
      if (t.k === "card") { const tp = findPoint(t.el.dataset.id), w = tp && where(tp); if (!w) return; delPoint(pt); const w2 = where(tp); sec = w2.s; at = w2.i + (t.before ? 0 : 1); }
      else { const si = t.k === "head" ? +t.el.id.slice(1) : +t.el.dataset.s; sec = c.secs[si]; if (!sec) return; delPoint(pt); at = t.k === "head" ? 0 : sec.p.length; }
      sec.p.splice(at, 0, pt); const id = pt.id; drag = null; tgt = null; render(); mk(); flash("Moved — remember to Save draft");
      const el = document.querySelector(`article.pt[data-id="${CSS.escape(String(id))}"]`); if (el) el.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }
  function secOp(si, op) {
    const c = CH[cur], sc = c.secs[si]; if (!sc) return; const keep = () => { render(); mk(); const el = document.getElementById("s" + (op === "up" ? si - 1 : op === "down" ? si + 1 : si)); if (el) el.scrollIntoView({ block: "start" }); };
    if (op === "up" || op === "down") { const j = si + (op === "up" ? -1 : 1); if (j < 0 || j >= c.secs.length) return flash("Already at the " + (op === "up" ? "top" : "bottom")); [c.secs[si], c.secs[j]] = [c.secs[j], c.secs[si]]; keep(); }
    else if (op === "ren") { const n = prompt("Section name:", strip(sc.t)); if (n && n.trim()) { sc.t = n.trim(); keep(); } }
    else if (op === "add") { const n = { id: "uv" + Date.now().toString(36) + Math.random().toString(36).slice(2, 4), t: "New point", h: "<p>Type here…</p>", tags: "" }; sc.p.unshift(n); render(); mk(); openEd(n.id); }
    else if (op === "new") { const n = prompt("Name of the new section (added below this one):", "New section"); if (n && n.trim()) { c.secs.splice(si + 1, 0, { t: n.trim(), p: [] }); const pt = { id: "uv" + Date.now().toString(36) + Math.random().toString(36).slice(2, 4), t: "New point", h: "<p>Type here…</p>", tags: "" }; c.secs[si + 1].p.push(pt); render(); mk(); openEd(pt.id); } }
    else if (op === "del") { if (confirm("Delete the section “" + strip(sc.t) + "” and its " + sc.p.length + " note(s)?\n\nUse Move on a note first if you want to keep any of them.")) { c.secs.splice(si, 1); render(); mk(); } }
  }
  function decorate() {
    document.querySelectorAll("h2.sec[id^='s']").forEach((h) => {
      if (h.querySelector(":scope>.uv-sctl")) return; const si = +h.id.slice(1); const g = document.createElement("span"); g.className = "uv-sctl";
      [["▲", "Move section up", "up"], ["▼", "Move section down", "down"], ["✎", "Rename section", "ren"], ["＋", "Add a note at the start of this section", "add"], ["▤", "New section below", "new"], ["🗑", "Delete this section", "del"]].forEach(([t, ti, op]) => { const b = document.createElement("button"); b.textContent = t; b.title = ti; b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); secOp(+h.id.slice(1), op); }; g.appendChild(b); });
      h.appendChild(g);
    });
    document.querySelectorAll("article.pt[data-id]").forEach((a) => {
      if (a.querySelector(":scope>.uv-ctl")) return;
      const g = document.createElement("div"); g.className = "uv-ctl";
      [["⠿", "Drag to move — drop on another note, a section heading or a section in the left list", "drag", "g"], ["✎", "Edit this note", "edit", ""], ["★", "Star / unstar this note (Highlight chip)", "star", "s"], ["▲", "Move up", "up", "o"], ["▼", "Move down", "down", "o"], ["＋", "Add a new note below this one", "add", "o"], ["⇄", "Move to another section or chapter", "move", "o"], ["🗑", "Delete this note", "del", "x"]].forEach(([t, ti, op, cl]) => {
        const b = document.createElement("button"); b.className = "uv-edit " + cl; if (op === "star") { const pt0 = findPoint(a.dataset.id); if (pt0 && String(pt0.tags || "").includes("k")) b.className += " on"; } b.textContent = t; b.title = ti;
        b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); if (op === "drag") return; if (op === "edit") openEd(a.dataset.id); else cardOp(a.dataset.id, op); }; if (op === "drag") { b.style.cursor = "grab"; b.onmousedown = () => { a.draggable = true; }; b.onmouseup = () => { a.draggable = false; }; } g.appendChild(b);
      });
      if (getComputedStyle(a).position === "static") a.style.position = "relative";
      a.appendChild(g);
    });
  }
  function swatch(cls) {
    const host = $("article.pt") || document.body, m = document.createElement("mark"); if (cls) m.className = cls; m.textContent = "x"; host.appendChild(m);
    const cs = getComputedStyle(m), bg = cs.backgroundImage !== "none" ? cs.backgroundImage : cs.backgroundColor; m.remove(); return bg;
  }
  const PS = [{ l: "★ Must-know", tag: "mark", cls: "m1", k: "m1" }, { l: "Important term", tag: "mark", cls: "m2", k: "m2" }, { l: "Name / reagent", tag: "b", cls: "nm", k: "nm" }, { l: "Exception / not", tag: "mark", cls: "ex", k: "ex" }, { l: "Key number", tag: "span", cls: "hi", k: "hi" }, { l: "Plain", tag: "mark", cls: "", k: "pl" }, { l: "Old: Term", tag: "mark", cls: "hl-term", k: "o" }, { l: "Old: Data", tag: "mark", cls: "hl-data", k: "o" }, { l: "Old: Compare", tag: "mark", cls: "hl-compare", k: "o" }, { l: "Old: Exception", tag: "mark", cls: "hl-exception", k: "o" }];
  const SELMK = "mark,b.nm,span.hi,span.hn,span.hx";
  const NBCSS = `.nb{position:fixed;inset:0;z-index:9999;background:#faf9f8;color:#201f1e;display:flex;flex-direction:column;font:14px Inter,system-ui,sans-serif}
  .nb button{font:inherit;border:1px solid #c8c6c4;background:#fff;color:#201f1e;border-radius:4px;padding:5px 9px;cursor:pointer}.nb button:hover{background:#f3e8fb}.nb button.on{background:#7719aa;border-color:#4d0d70;color:#fff;font-weight:700;box-shadow:inset 0 0 0 1px #fff7}
  .nb-top{display:flex;gap:10px;align-items:center;background:#7719aa;color:#fff;padding:7px 12px}.nb-top b{white-space:nowrap}.nb-top .nb-ti{flex:1;font:600 17px Inter,sans-serif;border:0;border-radius:4px;padding:5px 9px;background:#ffffff26;color:#fff}.nb-top .nb-ti::placeholder{color:#fffa}.nb-top button{background:#ffffff1f;color:#fff;border-color:#fff5}.nb-top .nb-star.on{background:#ffd23f;color:#4d3b00;border-color:#ffd23f;font-weight:700}.nb-top .nb-ok{background:#fff;color:#7719aa;font-weight:700}.nb-s{font-size:12px;opacity:.9}
  .nb-tabs{display:flex;gap:2px;background:#f3f2f1;padding:4px 10px 0;border-bottom:1px solid #d2d0ce}.nb-tabs button{border:0;border-radius:4px 4px 0 0;background:none;padding:6px 16px}.nb-tabs button.on{background:#fff;border-bottom:3px solid #7719aa;color:#7719aa;font-weight:600}
  .nb-rib{background:#fff;border-bottom:1px solid #d2d0ce;padding:8px 12px;min-height:48px}.nb-g{display:flex;gap:5px;flex-wrap:wrap;align-items:center}.nb-g i{width:1px;height:24px;background:#d2d0ce;margin:0 4px}.nb-g label{font-size:12px;display:flex;gap:4px;align-items:center;border:1px solid transparent;border-radius:5px;padding:3px 6px;cursor:pointer}.nb-g label.on{background:#7719aa;color:#fff;font-weight:700}
  .nb .nb-sw{width:30px;height:26px;padding:0!important;border-radius:5px!important}.nb .nb-sw.on{outline:2px solid #7719aa;outline-offset:1px}
  .nb button.nb-pb{border-width:2px;font-weight:600}.nb button.nb-pb.armed{outline:2px dashed #7719aa;outline-offset:2px}.nb button.nb-pb.on{outline:0}
  .nb-pbtn-m1{background:#fff3b0}.nb-pbtn-m2{background:#fff9d6}.nb-pbtn-nm{color:#1b1894}.nb-pbtn-ex{background:#fecaca}.nb-pbtn-hi{background:#dcfce7;color:#166534}
  .nb-ptool{display:flex;gap:3px;flex-wrap:wrap;margin-bottom:6px}.nb .nb-ptool button{padding:3px 7px;font-size:12px;border:1px solid #c8c6c4;border-left:1px solid #c8c6c4;background:#fff;border-radius:4px;text-align:center}.nb .nb-ptool button.x{color:#d0183c}.nb-pages h5{margin:6px 2px 2px;font-size:11px;color:#605e5c}
  .nb-tg label.on{background:#fff3b0;color:#4d3b00;border-color:#e0b800}
  .nb-b{flex:1;display:grid;grid-template-columns:190px minmax(0,1fr) minmax(0,.8fr);min-height:0}.nb-pages{background:#f3f2f1;border-right:1px solid #d2d0ce;padding:8px;overflow:auto;display:grid;gap:3px;align-content:start}.nb-pages button{text-align:left;border:0;background:none;border-left:3px solid transparent;border-radius:0;padding:7px 8px}.nb .nb-pages button.on{background:#fff;color:#7719aa;border-left-color:#7719aa;font-weight:700}
  .nb-paper{overflow:auto;padding:18px 22px;display:grid;gap:10px;align-content:start;background:#fff}.nb-paper{min-width:0;grid-template-columns:minmax(0,1fr)}.nb-paper>*{min-width:0;max-width:100%}.nb .uv-ed img,.nb .nb-pv img{max-width:100%!important;height:auto!important;max-height:60vh;object-fit:contain;display:block;margin:6px auto}.nb .uv-ed .uv-figwrap svg{max-width:100%;height:auto}.nb .uv-ed *{max-width:100%}.nb-paper .uv-ed{display:flow-root;height:auto!important;position:relative;contain:none;border:1px solid #edebe9;background:#fff;color:#111;border-radius:4px;padding:12px;min-height:200px;max-height:none;overflow:visible;outline:0}.nb-paper .uv-ed:focus{border-color:#7719aa}.nb-paper .uv-x{min-height:70px}
  /* pasted/legacy markup must never float, position or size itself over the other fields */
  .nb .uv-ed :not(.uv-math):not(.uv-math *):not(.uv-figwrap *){position:static!important;float:none!important;inset:auto!important}.nb .uv-ed :is(p,div,ul,ol,li,table,h1,h2,h3,h4,h5,h6,blockquote,pre,section,article,figure){height:auto!important;max-height:none!important;min-height:0!important;transform:none!important}.nb .uv-ed,.nb .uv-ed *{overflow-wrap:anywhere;word-break:break-word}.nb .uv-ed :not(.uv-math):not(.uv-math *){white-space:pre-wrap!important}.nb .uv-ed pre{max-width:100%;overflow-x:auto;white-space:pre-wrap!important}.nb-paper h4{position:relative;z-index:1;background:#fff}
  .nb-paper h4{margin:6px 0 0;color:#7719aa;font-size:13px}.nb-pvw{overflow:auto;background:#edebe9;padding:14px;border-left:1px solid #d2d0ce}.nb-pvw>small{display:block;margin-bottom:8px;color:#605e5c;font-weight:600}
  .nb mark{transition:none!important;background-size:100% 72%!important}.nb mark.m1{background-size:100% 100%!important}.nb mark.m2{background-size:100% 42%!important}.nb .pt{opacity:1!important;transform:none!important;animation:none!important;margin:0!important;max-width:none!important}
  .nb-ir{display:flex;gap:8px;align-items:center;flex-wrap:wrap;border:1px solid #e1dfdd;border-radius:6px;padding:7px;background:#faf9f8}.nb-ir img{height:70px;max-width:130px;object-fit:contain;background:#fff;border:1px solid #e1dfdd;border-radius:4px}.nb-ir span{flex:1;min-width:70px;color:#605e5c}
  .nb-drop{border:2px dashed #c8c6c4;border-radius:6px;padding:10px;text-align:center;color:#605e5c}.nb-drop.o{border-color:#7719aa;background:#f3e8fb}.nb img.nb-sel,.nb .nb-sel{outline:3px solid #7719aa}.nb-paper input[type=text]{border:1px solid #c8c6c4;border-radius:4px;padding:5px 8px;font:inherit;width:100%}
  @media(max-width:900px){.nb-b{grid-template-columns:1fr}.nb-pages,.nb-pvw{display:none}}`;
  const E = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PN = ["Highlight", "Must-know ★", "Important", "Exception", "Term", "Data", "Compare", "Except."];
  function openEd(id) {
    let p = findPoint(id); if (!p) return;
    if (!document.getElementById("uv-nbcss")) { const st = document.createElement("style"); st.id = "uv-nbcss"; st.textContent = NBCSS; document.head.appendChild(st); }
    const m = document.createElement("div"); m.className = "nb";
    const B = (a, l, t) => `<button ${a} title="${t || l.replace(/<[^>]+>/g, "")}">${l}</button>`;
    m.innerHTML = `<div class="nb-top"><b>▤ UVEA Notebook</b><input class="uv-t nb-ti" placeholder="Page title"><span class="nb-s"></span><button class="nb-star" data-star title="Star this note — it gets the Highlight chip and shows under the Highlight filter">☆ Star</button><button class="nb-ok" data-ok>Apply ✓</button><button data-x>Close</button></div>
    <div class="nb-tabs">${["Home", "Insert", "Draw", "View"].map((t, i) => `<button data-tab="${t}"${i ? "" : ' class="on"'}>${t}</button>`).join("")}</div>
    <div class="nb-rib">
     <div class="nb-g" data-pane="Home">${B('data-c="undo"', "↶")}${B('data-c="redo"', "↷")}<i></i>${B('data-c="bold"', "<b>B</b>")}${B('data-c="italic"', "<i>I</i>")}${B('data-c="underline"', "<u>U</u>")}${B('data-c="strikeThrough"', "<s>S</s>")}${B('data-c="subscript"', "x₂", "Subscript")}${B('data-c="superscript"', "x²", "Superscript")}<i></i>${B('data-b="h3"', "H", "Heading")}${B('data-b="p"', "¶", "Normal text")}${B('data-c="insertUnorderedList"', "• List")}${B('data-c="insertOrderedList"', "1. List")}${B('data-c="removeFormat"', "Tx", "Clear formatting")}<i></i>${B("data-del-sel", "🗑 Delete selection", "Delete the selected text / picture / drawing (or press Backspace / Delete)")}${B("data-tex", "∑ Math → LaTeX", "Ctrl+M")}${B("data-frac", "a⁄b Fraction", "Insert a fraction — select the numerator first, or type it in the box")}<label><input type="checkbox" class="nb-auto" checked> Auto-LaTeX</label></div>
     <div class="nb-g" data-pane="Home"><b style="font-size:12px">Highlight:</b><span class="nb-pal" style="display:flex;gap:5px;flex-wrap:wrap"></span>${B("data-clr", "✕ Remove highlight")}<label><input type="checkbox" class="nb-pen"> Highlighter pen</label></div>
     <div class="nb-g nb-tg" data-pane="Home"><b style="font-size:12px">This note is:</b><label><input type="checkbox" class="nb-tk"> ★ Starred (Highlight chip)</label><label><input type="checkbox" class="nb-tn"> Handwritten note</label><label><input type="checkbox" class="nb-tq"> Exam focus</label><label title="Off by default. Turn on to make the highlights sweep in when this note scrolls into view."><input type="checkbox" class="nb-anim"> ✨ Animate highlights on this note</label></div>
     <div class="nb-g" data-pane="Insert" hidden>${B("data-tb", "▦ Table")}${B("data-fig", "◇ Figure")}<i></i>${B('data-img="inline"', "🖼 Picture in text")}${B('data-img="inurl"', "🔗 Picture from URL")}${B("data-isrep", "⇄ Replace selected picture")}${B("data-isdel", "🗑 Delete selected picture")}<span style="font-size:12px;color:#605e5c">Click a picture/drawing in the text to select it. You can also paste or drag images in.</span>
       <span class="uv-tt" style="display:flex;gap:5px;flex-wrap:wrap;align-items:center" hidden><b>Table:</b>${[["addRow", "+ Row"], ["addCol", "+ Col"], ["delRow", "− Row"], ["delCol", "− Col"], ["header", "Header"], ["delTable", "Delete table"]].map(([k, l]) => B(`data-to="${k}"`, l)).join("")}</span></div>
     <div class="nb-g" data-pane="Draw" hidden>${[["pen", "✎ Pen"], ["line", "╱ Line"], ["arrow", "→ Arrow"], ["rect", "▭ Rectangle"], ["ell", "◯ Ellipse"], ["text", "T Text"]].map(([k, l]) => B(`data-draw="${k}"`, l)).join("")}<i></i>${B("data-dedit", "✎ Edit selected drawing")}<span style="font-size:12px;color:#605e5c">Opens a drawing canvas (colours, widths, fill, move, undo); the result is placed in the note.</span></div>
     <div class="nb-g" data-pane="View" hidden>${B("data-prev", "👁 Live website preview")}${B("data-raw", "&lt;/&gt; HTML source")}</div></div>
    <div class="nb-b"><div class="nb-pages"></div>
     <div class="nb-paper"><article class="pt in uv-art"><div class="uv-ed" contenteditable="true"></div></article><textarea class="uv-raw" hidden style="min-height:260px"></textarea>
      <h4>Extra info beyond NCERT (optional)</h4><div class="uv-ed uv-x" contenteditable="true"></div>
      <h4>NCERT source page image (the "NCERT source · p.N" box under the note)</h4><div class="nb-src" style="display:grid;gap:6px"></div>
      <h4>Images on this note</h4><div class="uv-im" style="display:grid;gap:6px"></div>
      <div class="nb-g"><button data-add>+ Upload image</button><button data-addurl>+ From URL</button><button data-undel>↶ Undo remove</button><label><input type="checkbox" class="nb-ev"> Replace everywhere this image is used</label><span class="uv-ist" style="color:#605e5c"></span></div>
      <div class="nb-drop">Drop or paste images here to add them to this note</div>
      <label style="font-size:12px;color:#605e5c">What kind of image is this?</label><select class="nb-kind" style="border:1px solid #c8c6c4;border-radius:4px;padding:6px 8px;font:inherit;width:100%"><option value="ncert">From NCERT (heading: “See the original NCERT figure / table”)</option><option value="extra">Outside NCERT (heading: “Figure from outside NCERT”)</option><option value="none">Blank — image only, no heading</option></select><input type="text" class="nb-lbl" placeholder="Image heading shown on the site (default: See the original NCERT figure / table)"><input type="text" class="nb-alt" placeholder="Image description (alt text)"><input type="file" accept="image/*" class="uv-f" hidden></div>
     <div class="nb-pvw"><small>LIVE ON THE WEBSITE</small><div class="nb-pv"></div></div></div>`;
    document.body.appendChild(m);
    const q = (s) => m.querySelector(s), ed = q(".uv-ed"), xb = q(".uv-x"), raw = q(".uv-raw"), ti = q(".uv-t"), pv = q(".nb-pv"), list = q(".uv-im"), fin = q(".uv-f"), ist = q(".uv-ist"), drop = q(".nb-drop"), lbl = q(".nb-lbl"), kind = q(".nb-kind"), alt = q(".nb-alt"), sdiv = q(".nb-src");
    let act = ed, rng = null, imgs = [], mode = "", tgt = null, lastSpec = null, last = "", removed = [], selEl = null, srcCur = null, srcBase = null;
    if (window.UVTools) UVTools.loadKatex();
    const srcOrig = (pt) => { try { const b = typeof SRC !== "undefined" ? SRC[pt.id] : null; return b ? [b[0], (b[1] || []).slice()] : null; } catch (e) { return null; } };
    const pgTxt = (a) => ((a && a[1]) || []).join(", ");
    const url = (k) => { const v = IMG[k]; return Array.isArray(v) ? v[0] : v || ""; };
    const clean = (el) => { const c = el.cloneNode(true); c.querySelectorAll(".nb-sel").forEach((i) => i.classList.remove("nb-sel")); return c.innerHTML; };
    const sel = () => { const s = getSelection(); return s.rangeCount && (ed.contains(s.anchorNode) || xb.contains(s.anchorNode)) ? s : null; };
    const note = (t) => { q(".nb-s").textContent = t; };
    function hydrate(root) { if (!window.katex) return; root.querySelectorAll(".uv-math[data-tex]").forEach((el) => { if (!el.querySelector(".katex")) { try { katex.render(el.dataset.tex, el, { throwOnError: false, displayMode: !!el.dataset.d }); } catch (e) {} } }); }
    function sync() {
      hydrate(ed); hydrate(xb);
      const h = clean(ed), x = clean(xb).trim(), body = /^\s*<(p|ul|div class='tw')/.test(h) ? h : "<p>" + h + "</p>";
      const pics = imgs.map((k) => `<img alt="${E(alt.value)}" src="${url(k)}">`).join(""), fig = !imgs.length ? "" : kind.value === "none" ? `<div class="sn sn-plain">${pics}</div>` : `<details class="sn${kind.value === "extra" ? " sn-x" : ""}" open><summary>${E(lbl.value || (kind.value === "extra" ? "Figure from outside NCERT" : "See the original NCERT figure / table"))}</summary>${pics}</details>`;
      pv.innerHTML = `<article class="pt in ${p.palette || ""}${q(".nb-anim") && q(".nb-anim").checked ? " hl-anim" : ""}"><div class="ph"><h3>${ti.value}</h3></div>${body}${x && x !== "<br>" ? `<div class="bx"><b>Extra info (beyond NCERT)</b>${x}</div>` : ""}${fig}${srcHTML()}</article>`;
    }
    function srcHTML() {
      if (!srcCur || !srcCur[0]) return "";
      const pg = pgTxt(srcCur);
      return `<details class="src" open><summary>${String(p.id).startsWith("p12") ? "NCERT paragraph" : "NCERT source"}${pg ? " · p." + E(pg) : ""}</summary><img alt="NCERT source paragraph" src="${E(srcCur[0])}"></details>`;
    }
    function drawSrc() {
      const rest = srcBase && !(srcCur && srcCur[0] === srcBase[0]) ? `<button data-srest>↶ Restore original</button>` : "";
      sdiv.innerHTML = srcCur && srcCur[0]
        ? `<div class="nb-ir"><img src="${E(srcCur[0])}" alt=""><span>Source page image</span><label>Page no.: <input type="text" class="nb-spg" value="${E(pgTxt(srcCur))}" style="width:90px" placeholder="e.g. 2"></label><button data-srep>⇄ Replace</button><button data-surl>🔗 From URL</button><button data-sdel>🗑 Remove</button>${rest}</div>`
        : `<div class="nb-ir"><span style="color:#605e5c">No source-page image on this note.</span><button data-sadd>+ Upload</button><button data-surl>🔗 From URL</button>${rest}</div>`;
    }
    sdiv.addEventListener("input", (e) => { if (e.target.classList.contains("nb-spg") && srcCur) { srcCur[1] = e.target.value.split(/[,\s]+/).map(Number).filter((n) => n > 0); sync(); } });
    function draw() {
      list.innerHTML = imgs.length ? imgs.map((k, i) => `<div class="nb-ir"><img src="${url(k)}" alt=""><span>Image ${i + 1}</span><button data-rep="${i}">⇄ Replace</button><button data-ins="${i}">Insert in text</button><button data-mv="${i}" data-d="-1" title="Move up">↑</button><button data-mv="${i}" data-d="1" title="Move down">↓</button><button data-del="${i}">🗑 Remove</button></div>`).join("") : "<i style=\"color:#605e5c\">No images on this note yet.</i>";
      drawSrc(); sync();
    }
    function pages() {
      const w = where(p), sec = w ? w.s : { p: [p], t: "" };
      const tools = [["pnew", "＋ New", "Add a new note after this one"], ["pdup", "⧉ Copy", "Duplicate this note"], ["pup", "↑", "Move this note up"], ["pdn", "↓", "Move this note down"], ["pmv", "⇄ Move", "Move to another section or chapter"], ["pdel", "🗑", "Delete this note"]];
      q(".nb-pages").innerHTML = `<div class="nb-ptool">${tools.map(([k, l, t]) => `<button data-${k} title="${t}"${k === "pdel" ? ' class="x"' : ""}>${l}</button>`).join("")}</div><h5>${E(strip(sec.t))}</h5>` + sec.p.map((x, i) => `<button data-pg="${i}" class="${x === p ? "on" : ""}">${E(String(x.t || "Untitled").replace(/<[^>]+>/g, ""))}</button>`).join(""); q(".nb-pages").pts = sec.p;
    }
    function loadP(pt) {
      p = pt; ti.value = p.t || ""; ed.innerHTML = p.h || ""; xb.innerHTML = p.x || ""; imgs = Array.isArray(p.img) ? p.img.slice() : [];
      kind.value = p.imgKind || "ncert"; lbl.value = p.imgLabel || ""; alt.value = p.imgAlt || ""; removed = []; selEl = null;
      { const tg = String(p.tags || ""); q(".nb-tk").checked = tg.includes("k"); q(".nb-tn").checked = tg.includes("n"); q(".nb-tq").checked = tg.includes("q"); q(".nb-anim").checked = !!p.hlAnim; }
      srcBase = srcOrig(p);
      srcCur = p.src === null || p.src === false ? null : Array.isArray(p.src) ? [p.src[0], (p.src[1] || []).slice()] : srcBase ? [srcBase[0], srcBase[1].slice()] : null;
      lbl.hidden = kind.value === "none"; pages(); draw(); last = ""; refresh();
    }
    function commit() {
      if (!raw.hidden) { ed.innerHTML = raw.value; raw.hidden = true; ed.parentNode.hidden = false; }
      { let tg = String(p.tags || "").replace(/[knq]/g, ""); if (q(".nb-tk").checked) tg += "k"; if (q(".nb-tn").checked) tg += "n"; if (q(".nb-tq").checked) tg += "q"; p.tags = tg; if (q(".nb-anim").checked) p.hlAnim = true; else delete p.hlAnim; }
      p.t = ti.value; p.h = clean(ed); const x = clean(xb).trim(); if (!x || x === "<br>") delete p.x; else p.x = x;
      if (imgs.length) p.img = imgs.slice(); else delete p.img;
      if (kind.value === "ncert") delete p.imgKind; else p.imgKind = kind.value; if (lbl.value.trim()) p.imgLabel = lbl.value.trim(); else delete p.imgLabel; if (alt.value.trim()) p.imgAlt = alt.value.trim(); else delete p.imgAlt;
      const same = srcCur && srcBase && srcCur[0] === srcBase[0] && JSON.stringify(srcCur[1]) === JSON.stringify(srcBase[1]);
      if (!srcCur || !srcCur[0]) { if (srcBase) p.src = null; else delete p.src; }
      else if (same) delete p.src; else p.src = [srcCur[0], srcCur[1] || []];
    }
    try { document.execCommand("defaultParagraphSeparator", false, "p"); } catch (e) {}
    m.addEventListener("focusin", (e) => { if (e.target === ed || e.target === xb) act = e.target; });
    const cellAt = () => { const s = sel(); if (!s) return null; const n = s.anchorNode; return (n.nodeType === 1 ? n : n.parentElement).closest("td,th"); };
    document.addEventListener("selectionchange", function sc() { if (!m.isConnected) return document.removeEventListener("selectionchange", sc); const s = sel(); if (s) { rng = s.getRangeAt(0).cloneRange(); q(".uv-tt").hidden = !cellAt(); } requestAnimationFrame(refresh); });
    const putNode = (html, r) => { const t = document.createElement("template"); t.innerHTML = html; const n = t.content.firstChild; r.deleteContents(); r.insertNode(n); const sp = document.createTextNode("\u00a0"); n.after(sp); const s = getSelection(), r2 = document.createRange(); r2.setStartAfter(sp); r2.collapse(true); s.removeAllRanges(); s.addRange(r2); return n; };
    const ins = (html) => { if (/^<span class="uv-math/.test(html)) { act.focus(); const s = getSelection(); let r = rng && act.contains(rng.commonAncestorContainer) ? rng.cloneRange() : null; if (!r) { r = document.createRange(); r.selectNodeContents(act); r.collapse(false); } putNode(html, r); hydrate(act); sync(); return; } act.focus(); const s = getSelection(); s.removeAllRanges(); if (rng && act.contains(rng.commonAncestorContainer)) s.addRange(rng); else { const r = document.createRange(); r.selectNodeContents(act); r.collapse(false); s.addRange(r); } document.execCommand("insertHTML", false, html); sync(); };
    const same = (el, sp) => !!el && el.tagName.toLowerCase() === sp.tag && (el.getAttribute("class") || "") === sp.cls;
    const mkAt = (node) => { const e = node && (node.nodeType === 1 ? node : node.parentElement), mm = e && e.closest(SELMK); return mm && (ed.contains(mm) || xb.contains(mm)) ? mm : null; };
    const unwrapEl = (el) => el.replaceWith(...el.childNodes);
    function refresh() {
      const s = sel(), pn = (n) => s && m.querySelector(n);
      m.querySelectorAll("[data-c]").forEach((b) => { let on = false; try { on = !!s && document.queryCommandState(b.dataset.c); } catch (e) {} if (/^(undo|redo|removeFormat)$/.test(b.dataset.c)) on = false; b.classList.toggle("on", on); });
      let fb = ""; try { fb = s ? String(document.queryCommandValue("formatBlock")).toLowerCase().replace(/[<>]/g, "") : ""; } catch (e) {}
      m.querySelectorAll("[data-b]").forEach((b) => b.classList.toggle("on", !!s && fb === b.dataset.b));
      const mk2 = s ? mkAt(s.anchorNode) : null;
      let tn = []; if (s && !s.isCollapsed) { const r0 = s.getRangeAt(0), root0 = ed.contains(r0.commonAncestorContainer) ? ed : xb.contains(r0.commonAncestorContainer) ? xb : null; if (root0) { const tw = document.createTreeWalker(r0.commonAncestorContainer.nodeType === 3 ? r0.commonAncestorContainer.parentNode : r0.commonAncestorContainer, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { if (!r0.intersectsNode(n) || !n.data.trim()) continue; if (n === r0.startContainer && r0.startOffset >= n.length) continue; if (n === r0.endContainer && r0.endOffset <= 0) continue; tn.push(n); } } }
      const spOn = (sp) => tn.length ? tn.every((t) => same(t.parentElement.closest(SELMK), sp)) : !!mk2 && same(mk2, sp);
      m.querySelectorAll(".nb-pb").forEach((b) => { const sp = PS[+b.dataset.ps]; b.classList.toggle("on", spOn(sp)); b.classList.toggle("armed", lastSpec === sp && penOn()); });
      { const sb2 = q(".nb-star"), on = q(".nb-tk").checked; sb2.classList.toggle("on", on); sb2.textContent = on ? "★ Starred" : "☆ Star"; }
      m.querySelectorAll(".nb-g label").forEach((l) => { const c = l.querySelector("input"); if (c) l.classList.toggle("on", c.checked); });
    }
    function wrapRange(r, sp, s) {
      snap();
      const root = ed.contains(r.commonAncestorContainer) ? ed : xb, tw = document.createTreeWalker(r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentNode : r.commonAncestorContainer, NodeFilter.SHOW_TEXT);
      let nodes = [], n; while ((n = tw.nextNode())) { if (r.intersectsNode(n) && n.data.length && !n.parentElement.closest(".uv-math")) nodes.push(n); }
      const parts = []; // split first / last text node at the range edges
      nodes.forEach((t) => { let a = 0, b = t.length; if (t === r.startContainer) a = r.startOffset; if (t === r.endContainer) b = r.endOffset; if (b <= a) return; let mid = t; if (b < t.length) t.splitText(b); if (a > 0) mid = t.splitText(a); parts.push(mid); });
      const blockish = /^(UL|OL|TABLE|THEAD|TBODY|TR)$/, todo = parts.filter((t) => t.data.trim() || !blockish.test(t.parentElement.tagName));
      const anc = (t) => { const e = t.parentElement.closest(SELMK); return e && root.contains(e) ? e : null; };
      const allSame = todo.length && todo.every((t) => same(anc(t), sp));
      const isolate = (t, a) => { const rb = document.createRange(); rb.setStart(a, 0); rb.setEnd(t, 0); const ra = document.createRange(); ra.setStart(t, t.length); ra.setEnd(a, a.childNodes.length);
        const fa = ra.extractContents(), fb = rb.extractContents(); if (fb.textContent) { const c = a.cloneNode(false); c.appendChild(fb); a.before(c); } if (fa.textContent) { const c = a.cloneNode(false); c.appendChild(fa); a.after(c); } };
      const done = [];
      todo.forEach((t) => {
        const a = anc(t); if (a) isolate(t, a);
        const a2 = anc(t);
        if (allSame) { if (a2) unwrapEl(a2); return; }
        if (a2) { const w = document.createElement(sp.tag); if (sp.cls) w.className = sp.cls; w.append(...a2.childNodes); a2.replaceWith(w); done.push(w); }
        else { const w = document.createElement(sp.tag); if (sp.cls) w.className = sp.cls; t.replaceWith(w); w.append(t); done.push(w); }
      });
      done.forEach((w) => { if (!w.isConnected) return; for (let n = w.nextSibling; n && n.nodeType === 1 && same(n, sp); n = w.nextSibling) { w.append(...n.childNodes); n.remove(); } for (let n = w.previousSibling; n && n.nodeType === 1 && same(n, sp); n = w.previousSibling) { w.prepend(...n.childNodes); n.remove(); } });
      root.normalize();
      if (done.length) { const live = done.filter((w) => w.isConnected); if (!live.length) { sync(); refresh(); return; } const r2 = document.createRange(); r2.setStartBefore(live[0]); r2.setEndAfter(live[live.length - 1]); s.removeAllRanges(); s.addRange(r2); if (sp.tag === "mark") q(".nb-tk").checked = true; }
      sync(); refresh();
    }
    function hl(sp) {
      const s = sel(); if (!s) { note("Click inside the text and select something first"); return; }
      const r = s.getRangeAt(0);
      if (s.isCollapsed) {
        const mm = mkAt(s.anchorNode); if (!mm) { note("Select some text first"); return; }
        if (same(mm, sp)) unwrapEl(mm); else { const n = document.createElement(sp.tag); if (sp.cls) n.className = sp.cls; n.append(...mm.childNodes); mm.replaceWith(n); }
        sync(); refresh(); return;
      }
      if (r.cloneContents().querySelector("li,p,ul,ol,table,div,h1,h2,h3,h4,br")) { wrapRange(r, sp, s); return; }
      const a = mkAt(r.startContainer), b2 = mkAt(r.endContainer);
      if (a && a === b2 && same(a, sp)) { unwrapEl(a); sync(); refresh(); return; }
      const d = document.createElement("div"); d.appendChild(r.cloneContents()); d.querySelectorAll(SELMK).forEach((x) => x.replaceWith(...x.childNodes));
      document.execCommand("insertHTML", false, `<${sp.tag} data-new="1"${sp.cls ? ` class="${sp.cls}"` : ""}>${d.innerHTML}</${sp.tag}>`);
      const n = act.querySelector("[data-new]"); if (n) { n.removeAttribute("data-new"); const r2 = document.createRange(); r2.selectNodeContents(n); s.removeAllRanges(); s.addRange(r2); }
      if (sp.tag === "mark") q(".nb-tk").checked = true;
      sync(); refresh();
    }
    PS.forEach((sp, i) => { const b = document.createElement("button"); b.className = "nb-pb nb-pbtn-" + sp.k; b.dataset.ps = i; b.textContent = sp.l; b.title = sp.l + " — click again on the same text to remove it"; q(".nb-pal").appendChild(b); });
    const penOn = () => q(".nb-pen").checked;
    /* ---- deleting: selected text / picture / drawing / maths ---- */
    const kill = (el) => { try { const s = getSelection(), r = document.createRange(); r.selectNode(el); s.removeAllRanges(); s.addRange(r); const b4 = act.innerHTML; document.execCommand("delete"); if (el.isConnected) el.remove(); void b4; } catch (e) { el.remove(); } };
    function delSel() {
      const s = sel();
      if (selEl && selEl.isConnected && (!s || s.isCollapsed)) { const e = selEl; selEl = null; kill(e); sync(); note("Deleted"); return true; }
      if (s && !s.isCollapsed) {
        const r = s.getRangeAt(0), b4 = act.innerHTML; document.execCommand("delete");
        if (act.innerHTML === b4) r.deleteContents();
        if (!act.textContent.trim() && !act.querySelector("img,table,.uv-figwrap,.uv-math")) act.innerHTML = act === ed ? "<p><br></p>" : "";
        sync(); refresh(); return true;
      }
      return false;
    }
    function adjacent(s, dir) {
      const n = s.anchorNode, o = s.anchorOffset; let c = null;
      if (n.nodeType === 3) {
        if (dir < 0 ? o > 0 : o < n.length) return null;
        c = dir < 0 ? n.previousSibling : n.nextSibling;
        if (!c) { let b = n.parentNode; while (b && b !== act && !(dir < 0 ? b.previousSibling : b.nextSibling)) b = b.parentNode; c = b && b !== act ? (dir < 0 ? b.previousSibling : b.nextSibling) : null; }
      } else c = n.childNodes[dir < 0 ? o - 1 : o] || null;
      return c && c.nodeType === 1 && c.matches("img,.uv-figwrap,.uv-math") ? c : null;
    }
    m.addEventListener("keydown", (e) => {
      e.stopPropagation();
      const inEd = ed.contains(e.target) || xb.contains(e.target);
      if (!inEd) return;
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z" && snapS && undoSnap()) { e.preventDefault(); return; }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "m") { e.preventDefault(); openMath(); return; }
      if (e.key === "Backspace" || e.key === "Delete") {
        if (delSel()) { e.preventDefault(); return; }
        const s = sel(); if (s && s.isCollapsed) { const el = adjacent(s, e.key === "Delete" ? 1 : -1); if (el) { e.preventDefault(); kill(el); sync(); } }
      }
    });
    m.addEventListener("keyup", (e) => { e.stopPropagation(); refresh(); });
    m.addEventListener("change", refresh);
    /* ---- maths ---- */
    /* one-step undo for edits made through the DOM (maths, highlights) — the browser's own undo can't see those */
    let snapS = null; const snap = () => { snapS = { el: act, html: act.innerHTML }; }, undoSnap = () => { if (!snapS || !snapS.el.isConnected) return false; snapS.el.innerHTML = snapS.html; hydrate(snapS.el); snapS = null; sync(); refresh(); note("Undone"); return true; };
    [ed, xb].forEach((el) => el.addEventListener("beforeinput", (e) => { if (!/^history/.test(e.inputType)) snapS = null; }));
    function mathifySel() {
      const s = sel(); if (!s || s.isCollapsed || !window.UVTools) return false; const r = s.getRangeAt(0); snap();
      const base = r.commonAncestorContainer.nodeType === 3 ? r.commonAncestorContainer.parentNode : r.commonAncestorContainer, tw = document.createTreeWalker(base, NodeFilter.SHOW_TEXT), nodes = [];
      let n0; while ((n0 = tw.nextNode())) if (r.intersectsNode(n0) && n0.data.trim() && !n0.parentElement.closest(".uv-math,pre,code")) nodes.push(n0);
      const todo = []; nodes.forEach((t) => { let a = 0, b = t.length; if (t === r.startContainer) a = r.startOffset; if (t === r.endContainer) b = r.endOffset; if (b <= a) return; let mid = t; if (b < t.length) t.splitText(b); if (a > 0) mid = t.splitText(a); todo.push(mid); });
      let n = 0; todo.forEach((t) => { const parts = UVTools.mathify(t.data); if (!parts.some((p) => p.t === "m")) return; const fr = document.createDocumentFragment();
        parts.forEach((p) => { if (p.t === "t") fr.append(p.v); else { const tp = document.createElement("template"); tp.innerHTML = UVTools.mathHTML(p.tex, p.d, p.src); fr.append(tp.content.firstChild); n++; } }); t.replaceWith(fr); });
      act.normalize(); hydrate(ed); hydrate(xb); sync(); note(n ? "Converted " + n + " formula" + (n > 1 ? "s" : "") + " inside your text — the words were left alone (↶ undoes it)" : "No formulas found in that text"); return true;
    }
    function openMath(el, frac) {
      if (!window.UVTools) return; const s = sel(); let text = !el && s && !s.isCollapsed ? s.toString() : "";
      if (!el && text && UVTools.isProse(text)) { mathifySel(); return; }
      if (frac && !el) text = text.trim() ? "(" + text.trim() + ")/(b)" : "(a)/(b)";
      UVTools.mathModal(el ? { tex: el.dataset.tex, disp: !!el.dataset.d } : { text }, (tex, disp, srcIn) => { if (!el && srcIn && UVTools.isProse(srcIn)) { snap(); const parts = UVTools.mathify(srcIn); ins(parts.map((p) => (p.t === "t" ? E(p.v) : UVTools.mathHTML(p.tex, p.d, p.src))).join("")); note("Only the formulas inside your text were converted"); return; } snap(); const html = UVTools.mathHTML(tex, disp, srcIn || ""); if (el && el.isConnected) { el.outerHTML = html; hydrate(ed); hydrate(xb); sync(); } else ins(html); note("Math inserted ✓"); });
    }
    function autoTex(e) {
      if (!q(".nb-auto").checked || e.inputType !== "insertText" || !/^[\s ]$/.test(e.data || "")) return;
      const s = getSelection(); if (!s.rangeCount || !s.isCollapsed || s.anchorNode.nodeType !== 3) return;
      const n = s.anchorNode; if (n.parentElement.closest(".uv-math,pre,code")) return;
      const before = n.data.slice(0, s.anchorOffset - 1), t = /(\S+)$/.exec(before); if (!t) return;
      const tok = t[1].replace(/[.,;:!?]+$/, ""); if (!tok || !UVTools.looksMath(tok)) return;
      let tex = /^\$.+\$$/.test(tok) ? tok.slice(1, -1) : tok; if (!/[\\{}]/.test(tex)) tex = UVTools.toTex(tex); if (!tex) return;
      const r = document.createRange(); r.setStart(n, t.index); r.setEnd(n, t.index + tok.length); s.removeAllRanges(); s.addRange(r);
      snap(); putNode(UVTools.mathHTML(tex, false, tok), r); hydrate(ed); hydrate(xb); note("Converted to LaTeX: " + tex + "  (Ctrl+Z to undo)"); sync();
    }
    [ed, xb].forEach((el) => { el.addEventListener("dblclick", (e) => { const f = e.target.closest && e.target.closest(".uv-math"); if (f) { e.preventDefault(); openMath(f); } }); el.addEventListener("mouseup", () => { if (penOn() && last !== null) setTimeout(() => { const s = sel(); if (s && !s.isCollapsed) hl(last); }, 0); }); el.addEventListener("input", (e) => { autoTex(e); sync(); }); el.addEventListener("mouseup", () => setTimeout(refresh, 0)); el.addEventListener("keyup", refresh); });
    [ti, lbl, alt].forEach((el) => el.addEventListener("input", sync)); kind.addEventListener("change", () => { lbl.hidden = kind.value === "none"; sync(); });
    m.querySelectorAll(".nb button").forEach((b) => (b.onmousedown = (e) => { if (!b.closest(".nb-tabs")) e.preventDefault(); }));
    ed.addEventListener("click", (e) => { m.querySelectorAll(".nb-sel").forEach((i) => i.classList.remove("nb-sel")); selEl = e.target.closest("img,.uv-figwrap"); if (selEl) selEl.classList.add("nb-sel"); });
    ed.addEventListener("dblclick", (e) => { const f = e.target.closest(".uv-figwrap"); if (f) UVTools.figure(UVTools.decode(f), (html) => { f.outerHTML = html; sync(); }); });
    async function up(f, how) {
      if (!f || !/^image\//.test(f.type)) return; note("Uploading…");
      try {
        const u = await upload(f), k = "uv_" + Date.now() + Math.random().toString(36).slice(2, 5);
        if (how === "inline") ins(`<img src="${u}" alt="" style="max-width:100%">`);
        else if (how === "inrep" && selEl && selEl.tagName === "IMG") { selEl.src = u; sync(); }
        else if (how === "rep" && tgt !== null) { if (q(".nb-ev").checked) { const o = imgs[tgt]; IMG[o] = Array.isArray(IMG[o]) ? [u, ...IMG[o].slice(1)] : u; } else { IMG[k] = u; imgs[tgt] = k; } }
        else if (how === "src") { srcCur = [u, srcCur ? srcCur[1] : srcBase ? srcBase[1].slice() : []]; }
        else { IMG[k] = u; imgs.push(k); }
        note("Image saved ✓"); draw();
      } catch (e) { note("Upload failed: " + (e.message || e)); }
    }
    fin.onchange = async () => { const fs = [...fin.files]; fin.value = ""; for (const f of fs) await up(f, mode); };
    const pick = (md, t) => { mode = md; tgt = t === undefined ? null : t; fin.click(); };
    m.addEventListener("paste", (e) => {
      const hx = e.clipboardData && e.clipboardData.getData("text/html"), tgtEl = (e.target.closest && e.target.closest(".uv-ed")) || null;
      if (hx && tgtEl && !(e.clipboardData.files && e.clipboardData.files.length)) {
        e.preventDefault(); const t = document.createElement("template"); t.innerHTML = hx.replace(/<!--[\s\S]*?-->/g, "");
        t.content.querySelectorAll("script,style,meta,link,iframe,object,embed,form,input,button,textarea,select,title,head").forEach((n) => n.remove());
        t.content.querySelectorAll("*").forEach((n) => { [...n.attributes].forEach((a) => { const k = a.name.toLowerCase(); const keep = (k === "class" && /(^|\s)(uv-math|m1|m2|nm|ex|hi)(\s|$)/.test(a.value)) || k === "data-tex" || (n.tagName === "IMG" && (k === "src" || k === "alt")) || ((n.tagName === "TD" || n.tagName === "TH") && (k === "colspan" || k === "rowspan")) || (n.tagName === "A" && k === "href"); if (!keep) n.removeAttribute(a.name); }); if (n.tagName === "SPAN" && !n.attributes.length) n.replaceWith(...n.childNodes); });
        document.execCommand("insertHTML", false, t.innerHTML); sync(); return;
      } const fs = [...(e.clipboardData?.files || [])].filter((f) => /^image\//.test(f.type)); if (fs.length) { e.preventDefault(); fs.forEach((f) => up(f, ed.contains(e.target) ? "inline" : "add")); } });
    drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("o"); }; drop.ondragleave = () => drop.classList.remove("o");
    drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove("o"); [...e.dataTransfer.files].forEach((f) => up(f, "add")); };
    ed.addEventListener("drop", (e) => { const fs = [...e.dataTransfer.files].filter((f) => /^image\//.test(f.type)); if (fs.length) { e.preventDefault(); fs.forEach((f) => up(f, "inline")); } });
    m.onclick = (e) => {
      const t = e.target.closest("button"); if (!t) return; const d = t.dataset; setTimeout(refresh, 0);
      if (d.tab) { m.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b === t)); m.querySelectorAll("[data-pane]").forEach((g) => (g.hidden = g.dataset.pane !== d.tab)); }
      else if (t.hasAttribute("data-star")) { const c = q(".nb-tk"); c.checked = !c.checked; refresh(); }
      else if (t.hasAttribute("data-srep") || t.hasAttribute("data-sadd")) pick("src");
      else if (t.hasAttribute("data-surl")) { const u = prompt("Source-page image URL:"); if (u && u.trim()) { srcCur = [u.trim(), srcCur ? srcCur[1] : srcBase ? srcBase[1].slice() : []]; draw(); } }
      else if (t.hasAttribute("data-sdel")) { srcCur = null; draw(); note("Source image removed — press Apply ✓ to keep this (or Restore original)"); }
      else if (t.hasAttribute("data-srest")) { srcCur = srcBase ? [srcBase[0], srcBase[1].slice()] : null; draw(); note("Original source image restored"); }
      else if (d.ps !== undefined) { const sp = PS[+d.ps]; lastSpec = sp; last = sp; hl(sp); }
      else if (t.hasAttribute("data-tex")) openMath(selEl && selEl.classList.contains("uv-math") ? selEl : undefined);
      else if (t.hasAttribute("data-frac")) openMath(undefined, true);
      else if (d.c === "undo" && snapS && undoSnap()) { }
      else if (d.c) { document.execCommand(d.c); sync(); }
      else if (d.hl !== undefined) { last = d.hl; m.querySelectorAll(".nb-sw").forEach((b) => b.classList.toggle("on", b === t)); hl(d.hl); note(PN[PAL2.indexOf(d.hl)] + " selected"); }
      else if (d.b) { document.execCommand("formatBlock", false, "<" + d.b + ">"); sync(); }
      else if (t.hasAttribute("data-clr")) { const s = sel(); if (s) { act.querySelectorAll(SELMK).forEach((el) => { if (s.getRangeAt(0).intersectsNode(el)) el.replaceWith(...el.childNodes); }); act.normalize(); sync(); refresh(); } }
      else if (t.hasAttribute("data-tb")) { const v = prompt("Table size: rows x columns", "4x3"), mt = v && v.match(/(\d+)\D+(\d+)/); if (mt) ins(UVTools.tableHTML(Math.min(+mt[1], 40), Math.min(+mt[2], 12))); }
      else if (t.hasAttribute("data-fig")) UVTools.figure([], (h) => ins(h));
      else if (d.draw) UVTools.figure([], (h) => ins(h), d.draw);
      else if (t.hasAttribute("data-dedit")) { if (selEl && selEl.classList.contains("uv-figwrap")) UVTools.figure(UVTools.decode(selEl), (h) => { selEl.outerHTML = h; sync(); }); else note("Click a drawing in the text first"); }
      else if (d.to) { const c = cellAt(); if (c) { UVTools.tableOp(d.to, c); q(".uv-tt").hidden = true; sync(); } }
      else if (d.img === "inline") pick("inline");
      else if (d.img === "inurl") { const u = prompt("Image URL:"); if (u) ins(`<img src="${E(u)}" alt="" style="max-width:100%">`); }
      else if (t.hasAttribute("data-isrep")) { if (selEl && selEl.tagName === "IMG") pick("inrep"); else note("Click a picture in the text first"); }
      else if (t.hasAttribute("data-isdel")) { if (selEl) { selEl.remove(); selEl = null; sync(); } else note("Click a picture or drawing first"); }
      else if (t.hasAttribute("data-prev")) { const v = q(".nb-pvw"); v.style.display = v.style.display === "none" ? "" : "none"; }
      else if (t.hasAttribute("data-raw")) { if (raw.hidden) { raw.value = clean(ed); raw.hidden = false; ed.parentNode.hidden = true; } else { ed.innerHTML = raw.value; raw.hidden = true; ed.parentNode.hidden = false; sync(); } }
      else if (d.rep !== undefined) pick("rep", +d.rep);
      else if (t.hasAttribute("data-add")) pick("add");
      else if (t.hasAttribute("data-addurl")) { const u = prompt("Image URL:"); if (u) { const k = "uv_" + Date.now(); IMG[k] = u.trim(); imgs.push(k); draw(); } }
      else if (d.ins !== undefined) ins(`<img src="${url(imgs[+d.ins])}" alt="" style="max-width:100%">`);
      else if (d.mv !== undefined) { const i = +d.mv, j = i + +d.d; if (j >= 0 && j < imgs.length) { [imgs[i], imgs[j]] = [imgs[j], imgs[i]]; draw(); } }
      else if (d.del !== undefined) { removed.push([+d.del, imgs.splice(+d.del, 1)[0]]); draw(); note("Removed — use Undo remove to bring it back"); }
      else if (t.hasAttribute("data-undel")) { const r = removed.pop(); if (r) { imgs.splice(r[0], 0, r[1]); draw(); } }
      else if (d.pg !== undefined) { commit(); mk(); loadP(q(".nb-pages").pts[+d.pg]); }
      else if (t.hasAttribute("data-x")) m.remove();
      else if (t.hasAttribute("data-ok")) { commit(); m.remove(); render(); mk(); }
    };
    loadP(p);
  }
  async function shrink(file) {
    if (/svg|gif/.test(file.type)) return file;
    const bm = await createImageBitmap(file), s = Math.min(1, 1800 / Math.max(bm.width, bm.height)), cv = document.createElement("canvas");
    cv.width = Math.round(bm.width * s); cv.height = Math.round(bm.height * s); cv.getContext("2d").drawImage(bm, 0, 0, cv.width, cv.height);
    const b = await new Promise((r) => cv.toBlob(r, "image/webp", 0.9)); return b && b.size < file.size ? b : file;
  }
  async function upload(file) {
    const b = await shrink(file), t = b.type || "image/png", ext = t.includes("webp") ? "webp" : t.includes("png") ? "png" : t.includes("gif") ? "gif" : t.includes("svg") ? "svg" : "jpg";
    const name = "uv-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7) + "." + ext;
    const { error } = await sb.storage.from("ncert-images").upload(name, b, { contentType: t, cacheControl: "31536000" });
    if (error) throw error; return C.url + "/storage/v1/object/public/ncert-images/" + name;
  }
  function wrap(cls, box) {
    const s = getSelection(); if (!s.rangeCount) return;
    if (s.isCollapsed) { const nd = s.anchorNode, mm = nd && (nd.nodeType === 1 ? nd : nd.parentElement).closest("mark"); if (mm && box.contains(mm)) mm.className = cls || ""; return; }
    const r = s.getRangeAt(0);
    if (!box.contains(r.commonAncestorContainer)) return;
    const el = document.createElement("mark"); if (cls) el.className = cls; el.appendChild(r.extractContents()); r.insertNode(el); s.removeAllRanges();
  }
  function unwrap(box) {
    const s = getSelection(); if (!s.rangeCount) return; const r = s.getRangeAt(0);
    box.querySelectorAll("mark").forEach((el) => { if (r.intersectsNode(el)) { while (el.firstChild) el.parentNode.insertBefore(el.firstChild, el); el.remove(); } });
  }
})();
