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
  .uv-sw{width:30px;height:26px;padding:0!important;border-radius:6px!important}`;
  document.head.appendChild(css);
  let sb, dirty = false, bar;
  const flash = (t, bad) => { if (bar) { $(".uv-s", bar).textContent = t; $(".uv-s", bar).style.color = bad ? "#ffb3c1" : "#fff"; } };
  const mk = () => { dirty = true; flash("Unsaved changes", 1); };

  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js";
  s.onload = start; document.head.appendChild(s);

  async function start() {
    sb = supabase.createClient(C.url, C.anon);
    const { data: { session } } = await sb.auth.getSession();
    if (!session) return loginUI();
    if (!window.__DRAFT_LOADED && !sessionStorage.uvReload) { sessionStorage.uvReload = 1; location.reload(); return; }
    sessionStorage.removeItem("uvReload"); barUI(); decorate();
    new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });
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
    bar.innerHTML = `<span>✎ Editing draft</span><span class="uv-s" style="opacity:.85"></span><button data-a="save">Save draft</button><button class="p" data-a="pub">Publish</button><button class="d" data-a="exit">Exit</button>`;
    document.body.appendChild(bar);
    bar.onclick = async (e) => {
      const a = e.target.dataset.a; if (!a) return;
      if (a === "exit") { if (!dirty || confirm("Leave without saving your changes?")) location.href = location.pathname; return; }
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
  function decorate() {
    document.querySelectorAll("article.pt[data-id]").forEach((a) => {
      if (a.querySelector(":scope>.uv-edit")) return;
      const b = document.createElement("button"); b.className = "uv-edit"; b.textContent = "✎"; b.title = "Edit this note";
      b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); openEd(a.dataset.id); };
      if (getComputedStyle(a).position === "static") a.style.position = "relative";
      a.appendChild(b);
    });
  }
  function swatch(cls) {
    const host = $("article.pt") || document.body, m = document.createElement("mark"); if (cls) m.className = cls; m.textContent = "x"; host.appendChild(m);
    const cs = getComputedStyle(m), bg = cs.backgroundImage !== "none" ? cs.backgroundImage : cs.backgroundColor; m.remove(); return bg;
  }
  const PAL = ["", "m1", "m2", "ex", "hl-term", "hl-data", "hl-compare", "hl-exception"];
  function openEd(id) {
    const p = findPoint(id); if (!p) return;
    const m = document.createElement("div"); m.className = "uv-m";
    m.innerHTML = `<div class="uv-box"><div class="uv-r"><b>Edit note</b><button data-x>✕</button></div>
    <label>Title</label><input class="uv-t">
    <label>Content — select text and click a colour to highlight. To recolour a highlight, click inside it and pick another colour. Double-click a figure to edit it.</label>
    <div class="uv-tb"><button data-c="bold"><b>B</b></button><button data-c="italic"><i>I</i></button><button data-c="underline"><u>U</u></button><button data-c="undo" title="Undo">↶</button><button data-c="redo" title="Redo">↷</button><button data-b="h3" title="Heading">H</button><button data-b="p" title="Normal text">¶</button><button data-c="insertUnorderedList">• List</button><button data-c="insertOrderedList">1. List</button><button data-c="removeFormat" title="Clear formatting">Tx</button><button data-tb>▦ Table</button><button data-fig>◇ Figure</button>
    <span class="uv-pal" style="display:flex;gap:4px"></span><button data-clr>No highlight</button><button data-raw style="margin-left:auto">&lt;/&gt; HTML</button></div>
    <div class="uv-tt" hidden><b>Table:</b><button data-to="addRow">+ Row</button><button data-to="addCol">+ Column</button><button data-to="delRow">− Row</button><button data-to="delCol">− Column</button><button data-to="header">Header on/off</button><button data-to="delTable">Delete table</button></div>
    <article class="pt in uv-art"><div class="uv-ed" contenteditable="true"></div></article><textarea class="uv-raw" hidden></textarea>
    <label>Extra info beyond NCERT (optional)</label><div class="uv-ed uv-x" contenteditable="true"></div>
    <label>Images / figures on this note (replaced only here, not on other notes)</label><div class="uv-im"></div><input type="file" accept="image/*" class="uv-f" hidden><div class="uv-r"><button data-add>+ Add image</button><span class="uv-ist" style="color:#6b6f8a"></span></div>
    <div class="uv-r"><button class="uv-p" data-ok>Apply</button><button data-x>Cancel</button></div></div>`;
    document.body.appendChild(m);
    const ed = $(".uv-ed", m), xb = $(".uv-x", m), raw = $(".uv-raw", m), ti = $(".uv-t", m); let act = ed;
    const imgs = Array.isArray(p.img) ? p.img.slice() : [], list = $(".uv-im", m), fin = $(".uv-f", m), ist = $(".uv-ist", m); let tgt = null;
    const url = (k) => { const v = IMG[k]; return Array.isArray(v) ? v[0] : v || ""; };
    function draw() { list.innerHTML = imgs.length ? imgs.map((k, i) => `<div class="uv-ir"><img src="${url(k)}" alt=""><span>Image ${i + 1}</span><button data-rep="${i}">Replace</button><button data-del="${i}">Remove</button></div>`).join("") : "<i style=\"color:#6b6f8a\">No images on this note.</i>"; }
    draw();
    fin.onchange = async () => { const f = fin.files[0]; fin.value = ""; if (!f) return; ist.textContent = "Uploading…"; try { const u = await upload(f), k = "uv_" + Date.now(); IMG[k] = u; if (tgt !== null) imgs[tgt] = k; else imgs.push(k); ist.textContent = "Uploaded ✓"; draw(); } catch (e) { ist.textContent = "Upload failed: " + (e.message || e); } };
    ti.value = p.t || ""; ed.innerHTML = p.h || ""; xb.innerHTML = p.x || "";
    try { document.execCommand("defaultParagraphSeparator", false, "p"); } catch (e) {}
    m.addEventListener("focusin", (e) => { if (e.target === ed || e.target === xb) act = e.target; });
    let rng = null; const inEd = () => { const s = getSelection(); return s.rangeCount && ed.contains(s.anchorNode) ? s : null; };
    const cellAt = () => { const s = inEd(); if (!s) return null; const n = s.anchorNode; return (n.nodeType === 1 ? n : n.parentElement).closest("td,th"); };
    document.addEventListener("selectionchange", function sc() { if (!m.isConnected) return document.removeEventListener("selectionchange", sc); const s = inEd(); if (s) { rng = s.getRangeAt(0).cloneRange(); $(".uv-tt", m).hidden = !cellAt(); } });
    const ins = (html) => { ed.focus(); const s = getSelection(); s.removeAllRanges(); if (rng) s.addRange(rng); else { const r = document.createRange(); r.selectNodeContents(ed); r.collapse(false); s.addRange(r); } document.execCommand("insertHTML", false, html); };
    ed.addEventListener("dblclick", (e) => { const f = e.target.closest(".uv-figwrap"); if (f) UVTools.figure(UVTools.decode(f), (html) => { f.outerHTML = html; }); });
    PAL.forEach((c) => { const b = document.createElement("button"); b.className = "uv-sw"; b.dataset.hl = c; b.title = c || "default highlight"; b.style.background = swatch(c); $(".uv-pal", m).appendChild(b); });
    m.querySelectorAll(".uv-tb button,.uv-tt button").forEach((b) => (b.onmousedown = (e) => e.preventDefault()));
    m.onclick = (e) => {
      const t = e.target.closest("button"); if (!t) return;
      if (t.dataset.c) document.execCommand(t.dataset.c);
      else if (t.dataset.hl !== undefined) wrap(t.dataset.hl, act);
      else if (t.dataset.b) document.execCommand("formatBlock", false, "<" + t.dataset.b + ">");
      else if (t.hasAttribute("data-tb")) { const v = prompt("Table size: rows x columns", "4x3"), mt = v && v.match(/(\d+)\D+(\d+)/); if (mt) ins(UVTools.tableHTML(Math.min(+mt[1], 40), Math.min(+mt[2], 12))); }
      else if (t.hasAttribute("data-fig")) UVTools.figure([], (html) => ins(html));
      else if (t.dataset.to) { const c = cellAt(); if (c) { UVTools.tableOp(t.dataset.to, c); $(".uv-tt", m).hidden = true; } }
      else if (t.hasAttribute("data-clr")) unwrap(act);
      else if (t.hasAttribute("data-raw")) { if (raw.hidden) { raw.value = ed.innerHTML; raw.hidden = false; ed.parentNode.hidden = true; } else { ed.innerHTML = raw.value; raw.hidden = true; ed.parentNode.hidden = false; } }
      else if (t.dataset.rep !== undefined) { tgt = +t.dataset.rep; fin.click(); }
      else if (t.hasAttribute("data-add")) { tgt = null; fin.click(); }
      else if (t.dataset.del !== undefined) { imgs.splice(+t.dataset.del, 1); draw(); }
      else if (t.hasAttribute("data-x")) m.remove();
      else if (t.hasAttribute("data-ok")) {
        if (!raw.hidden) ed.innerHTML = raw.value;
        p.t = ti.value; p.h = ed.innerHTML;
        const x = xb.innerHTML.trim(); if (!x || x === "<br>") delete p.x; else p.x = x;
        if (imgs.length) p.img = imgs; else delete p.img;
        m.remove(); render(); mk();
      }
    };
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
