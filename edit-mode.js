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
  const NBCSS = `.nb{position:fixed;inset:0;z-index:9999;background:#faf9f8;color:#201f1e;display:flex;flex-direction:column;font:14px Inter,system-ui,sans-serif}
  .nb button{font:inherit;border:1px solid #c8c6c4;background:#fff;color:#201f1e;border-radius:4px;padding:5px 9px;cursor:pointer}.nb button:hover{background:#f3e8fb}.nb button.on{background:#e6d0f5;border-color:#7719aa}
  .nb-top{display:flex;gap:10px;align-items:center;background:#7719aa;color:#fff;padding:7px 12px}.nb-top b{white-space:nowrap}.nb-top .nb-ti{flex:1;font:600 17px Inter,sans-serif;border:0;border-radius:4px;padding:5px 9px;background:#ffffff26;color:#fff}.nb-top .nb-ti::placeholder{color:#fffa}.nb-top button{background:#ffffff1f;color:#fff;border-color:#fff5}.nb-top .nb-ok{background:#fff;color:#7719aa;font-weight:700}.nb-s{font-size:12px;opacity:.9}
  .nb-tabs{display:flex;gap:2px;background:#f3f2f1;padding:4px 10px 0;border-bottom:1px solid #d2d0ce}.nb-tabs button{border:0;border-radius:4px 4px 0 0;background:none;padding:6px 16px}.nb-tabs button.on{background:#fff;border-bottom:3px solid #7719aa;color:#7719aa;font-weight:600}
  .nb-rib{background:#fff;border-bottom:1px solid #d2d0ce;padding:8px 12px;min-height:48px}.nb-g{display:flex;gap:5px;flex-wrap:wrap;align-items:center}.nb-g i{width:1px;height:24px;background:#d2d0ce;margin:0 4px}.nb-g label{font-size:12px;display:flex;gap:4px;align-items:center}
  .nb .nb-sw{width:30px;height:26px;padding:0!important;border-radius:5px!important}.nb .nb-sw.on{outline:2px solid #7719aa;outline-offset:1px}
  .nb-b{flex:1;display:grid;grid-template-columns:190px minmax(0,1fr) minmax(0,.8fr);min-height:0}.nb-pages{background:#f3f2f1;border-right:1px solid #d2d0ce;padding:8px;overflow:auto;display:grid;gap:3px;align-content:start}.nb-pages button{text-align:left;border:0;background:none;border-left:3px solid transparent;border-radius:0;padding:7px 8px}.nb-pages button.on{background:#fff;border-left-color:#7719aa;font-weight:600}
  .nb-paper{overflow:auto;padding:18px 22px;display:grid;gap:10px;align-content:start;background:#fff}.nb-paper .uv-ed{border:1px solid #edebe9;background:#fff;color:#111;border-radius:4px;padding:12px;min-height:200px;max-height:none;overflow:visible;outline:0}.nb-paper .uv-ed:focus{border-color:#7719aa}.nb-paper .uv-x{min-height:70px}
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
    m.innerHTML = `<div class="nb-top"><b>▤ UVEA Notebook</b><input class="uv-t nb-ti" placeholder="Page title"><span class="nb-s"></span><button class="nb-ok" data-ok>Apply ✓</button><button data-x>Close</button></div>
    <div class="nb-tabs">${["Home", "Insert", "Draw", "View"].map((t, i) => `<button data-tab="${t}"${i ? "" : ' class="on"'}>${t}</button>`).join("")}</div>
    <div class="nb-rib">
     <div class="nb-g" data-pane="Home">${B('data-c="undo"', "↶")}${B('data-c="redo"', "↷")}<i></i>${B('data-c="bold"', "<b>B</b>")}${B('data-c="italic"', "<i>I</i>")}${B('data-c="underline"', "<u>U</u>")}${B('data-c="strikeThrough"', "<s>S</s>")}${B('data-c="subscript"', "x₂", "Subscript")}${B('data-c="superscript"', "x²", "Superscript")}<i></i>${B('data-b="h3"', "H", "Heading")}${B('data-b="p"', "¶", "Normal text")}${B('data-c="insertUnorderedList"', "• List")}${B('data-c="insertOrderedList"', "1. List")}${B('data-c="removeFormat"', "Tx", "Clear formatting")}<i></i><span class="nb-pal" style="display:flex;gap:4px"></span>${B("data-clr", "No highlight")}<label><input type="checkbox" class="nb-pen"> Highlighter pen</label></div>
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
      <input type="text" class="nb-lbl" placeholder="Image heading shown on the site (default: See the original NCERT figure / table)"><input type="text" class="nb-alt" placeholder="Image description (alt text)"><input type="file" accept="image/*" class="uv-f" hidden></div>
     <div class="nb-pvw"><small>LIVE ON THE WEBSITE</small><div class="nb-pv"></div></div></div>`;
    document.body.appendChild(m);
    const q = (s) => m.querySelector(s), ed = q(".uv-ed"), xb = q(".uv-x"), raw = q(".uv-raw"), ti = q(".uv-t"), pv = q(".nb-pv"), list = q(".uv-im"), fin = q(".uv-f"), ist = q(".uv-ist"), drop = q(".nb-drop"), lbl = q(".nb-lbl"), alt = q(".nb-alt"), sdiv = q(".nb-src");
    let act = ed, rng = null, imgs = [], mode = "", tgt = null, last = "", removed = [], selEl = null, srcCur = null, srcBase = null;
    const srcOrig = (pt) => { try { const b = typeof SRC !== "undefined" ? SRC[pt.id] : null; return b ? [b[0], (b[1] || []).slice()] : null; } catch (e) { return null; } };
    const pgTxt = (a) => ((a && a[1]) || []).join(", ");
    const url = (k) => { const v = IMG[k]; return Array.isArray(v) ? v[0] : v || ""; };
    const clean = (el) => { const c = el.cloneNode(true); c.querySelectorAll(".nb-sel").forEach((i) => i.classList.remove("nb-sel")); return c.innerHTML; };
    const sel = () => { const s = getSelection(); return s.rangeCount && (ed.contains(s.anchorNode) || xb.contains(s.anchorNode)) ? s : null; };
    const note = (t) => { q(".nb-s").textContent = t; };
    function sync() {
      const h = clean(ed), x = clean(xb).trim(), body = /^\s*<(p|ul|div class='tw')/.test(h) ? h : "<p>" + h + "</p>";
      const fig = imgs.length ? `<details class="sn" open><summary>${E(lbl.value || "See the original NCERT figure / table")}</summary>${imgs.map((k) => `<img alt="${E(alt.value)}" src="${url(k)}">`).join("")}</details>` : "";
      pv.innerHTML = `<article class="pt in ${p.palette || ""}"><div class="ph"><h3>${ti.value}</h3></div>${body}${x && x !== "<br>" ? `<div class="bx"><b>Extra info (beyond NCERT)</b>${x}</div>` : ""}${fig}${srcHTML()}</article>`;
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
      const sec = CH.flatMap((c) => c.secs).find((s) => s.p.includes(p)) || { p: [p] };
      q(".nb-pages").innerHTML = sec.p.map((x, i) => `<button data-pg="${i}" class="${x === p ? "on" : ""}">${E(String(x.t || "Untitled").replace(/<[^>]+>/g, ""))}</button>`).join(""); q(".nb-pages").pts = sec.p;
    }
    function loadP(pt) {
      p = pt; ti.value = p.t || ""; ed.innerHTML = p.h || ""; xb.innerHTML = p.x || ""; imgs = Array.isArray(p.img) ? p.img.slice() : [];
      lbl.value = p.imgLabel || ""; alt.value = p.imgAlt || ""; removed = []; selEl = null;
      srcBase = srcOrig(p);
      srcCur = p.src === null || p.src === false ? null : Array.isArray(p.src) ? [p.src[0], (p.src[1] || []).slice()] : srcBase ? [srcBase[0], srcBase[1].slice()] : null;
      pages(); draw(); last = "";
    }
    function commit() {
      if (!raw.hidden) { ed.innerHTML = raw.value; raw.hidden = true; ed.parentNode.hidden = false; }
      p.t = ti.value; p.h = clean(ed); const x = clean(xb).trim(); if (!x || x === "<br>") delete p.x; else p.x = x;
      if (imgs.length) p.img = imgs.slice(); else delete p.img;
      if (lbl.value.trim()) p.imgLabel = lbl.value.trim(); else delete p.imgLabel; if (alt.value.trim()) p.imgAlt = alt.value.trim(); else delete p.imgAlt;
      const same = srcCur && srcBase && srcCur[0] === srcBase[0] && JSON.stringify(srcCur[1]) === JSON.stringify(srcBase[1]);
      if (!srcCur || !srcCur[0]) { if (srcBase) p.src = null; else delete p.src; }
      else if (same) delete p.src; else p.src = [srcCur[0], srcCur[1] || []];
    }
    try { document.execCommand("defaultParagraphSeparator", false, "p"); } catch (e) {}
    m.addEventListener("focusin", (e) => { if (e.target === ed || e.target === xb) act = e.target; });
    const cellAt = () => { const s = sel(); if (!s) return null; const n = s.anchorNode; return (n.nodeType === 1 ? n : n.parentElement).closest("td,th"); };
    document.addEventListener("selectionchange", function sc() { if (!m.isConnected) return document.removeEventListener("selectionchange", sc); const s = sel(); if (s) { rng = s.getRangeAt(0).cloneRange(); q(".uv-tt").hidden = !cellAt(); } });
    const ins = (html) => { act.focus(); const s = getSelection(); s.removeAllRanges(); if (rng && act.contains(rng.commonAncestorContainer)) s.addRange(rng); else { const r = document.createRange(); r.selectNodeContents(act); r.collapse(false); s.addRange(r); } document.execCommand("insertHTML", false, html); sync(); };
    function hl(cls) {
      const s = sel(); if (!s) return;
      if (s.isCollapsed) { const nd = s.anchorNode, mm = (nd.nodeType === 1 ? nd : nd.parentElement).closest("mark"); if (mm) { mm.className = cls || ""; sync(); } return; }
      const r = s.getRangeAt(0), d = document.createElement("div"); d.appendChild(r.cloneContents()); d.querySelectorAll("mark").forEach((x) => x.replaceWith(...x.childNodes));
      document.execCommand("insertHTML", false, `<mark data-new="1"${cls ? ` class="${cls}"` : ""}>${d.innerHTML}</mark>`);
      const n = act.querySelector("mark[data-new]"); if (n) { n.removeAttribute("data-new"); const r2 = document.createRange(); r2.selectNodeContents(n); s.removeAllRanges(); s.addRange(r2); }
      sync();
    }
    const PAL2 = [""].concat(["m1", "m2", "ex", "hl-term", "hl-data", "hl-compare", "hl-exception"]);
    PAL2.forEach((c, i) => { const b = document.createElement("button"); b.className = "nb-sw"; b.dataset.hl = c; b.title = PN[i]; b.style.background = swatch(c); q(".nb-pal").appendChild(b); });
    const penOn = () => q(".nb-pen").checked;
    [ed, xb].forEach((el) => { el.addEventListener("mouseup", () => { if (penOn() && last !== null) setTimeout(() => { const s = sel(); if (s && !s.isCollapsed) hl(last); }, 0); }); el.addEventListener("input", sync); });
    [ti, lbl, alt].forEach((el) => el.addEventListener("input", sync));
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
    m.addEventListener("paste", (e) => { const fs = [...(e.clipboardData?.files || [])].filter((f) => /^image\//.test(f.type)); if (fs.length) { e.preventDefault(); fs.forEach((f) => up(f, ed.contains(e.target) ? "inline" : "add")); } });
    drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("o"); }; drop.ondragleave = () => drop.classList.remove("o");
    drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove("o"); [...e.dataTransfer.files].forEach((f) => up(f, "add")); };
    ed.addEventListener("drop", (e) => { const fs = [...e.dataTransfer.files].filter((f) => /^image\//.test(f.type)); if (fs.length) { e.preventDefault(); fs.forEach((f) => up(f, "inline")); } });
    m.onclick = (e) => {
      const t = e.target.closest("button"); if (!t) return; const d = t.dataset;
      if (d.tab) { m.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b === t)); m.querySelectorAll("[data-pane]").forEach((g) => (g.hidden = g.dataset.pane !== d.tab)); }
      else if (t.hasAttribute("data-srep") || t.hasAttribute("data-sadd")) pick("src");
      else if (t.hasAttribute("data-surl")) { const u = prompt("Source-page image URL:"); if (u && u.trim()) { srcCur = [u.trim(), srcCur ? srcCur[1] : srcBase ? srcBase[1].slice() : []]; draw(); } }
      else if (t.hasAttribute("data-sdel")) { srcCur = null; draw(); note("Source image removed — press Apply ✓ to keep this (or Restore original)"); }
      else if (t.hasAttribute("data-srest")) { srcCur = srcBase ? [srcBase[0], srcBase[1].slice()] : null; draw(); note("Original source image restored"); }
      else if (d.c) { document.execCommand(d.c); sync(); }
      else if (d.hl !== undefined) { last = d.hl; m.querySelectorAll(".nb-sw").forEach((b) => b.classList.toggle("on", b === t)); hl(d.hl); note(PN[PAL2.indexOf(d.hl)] + " selected"); }
      else if (d.b) { document.execCommand("formatBlock", false, "<" + d.b + ">"); sync(); }
      else if (t.hasAttribute("data-clr")) { const s = sel(); if (s) { act.querySelectorAll("mark").forEach((el) => { if (s.getRangeAt(0).intersectsNode(el)) el.replaceWith(...el.childNodes); }); sync(); } }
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
