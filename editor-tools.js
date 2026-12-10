// Table tools + shape/paint figure editor for the studio. Loaded only on ?studio.
(function () {
  const T = (window.UVTools = {});
  const mkEl = (tag, html) => { const e = document.createElement(tag); e.innerHTML = html; return e; };

  /* ---------- TABLES ---------- */
  T.tableHTML = (r, c) => {
    const row = (t, txt) => "<tr>" + Array.from({ length: c }, () => `<${t}>${txt}</${t}>`).join("") + "</tr>";
    return `<div class='tw'><table><thead>${row("th", "Heading")}</thead><tbody>${Array.from({ length: Math.max(1, r - 1) }, () => row("td", "<br>")).join("")}</tbody></table></div><p><br></p>`;
  };
  T.tableOp = (op, cell) => {
    const table = cell.closest("table"), row = cell.parentElement, i = cell.cellIndex;
    const conv = (el, tag) => { const n = mkEl(tag, el.innerHTML); return n; };
    if (op === "addRow") { const n = document.createElement("tr"); for (let k = 0; k < row.cells.length; k++) n.appendChild(mkEl("td", "<br>"));
      if (row.parentElement.tagName === "THEAD") (table.tBodies[0] || table.appendChild(document.createElement("tbody"))).prepend(n); else row.after(n); }
    else if (op === "addCol") [...table.rows].forEach((r) => r.cells[i] && r.cells[i].after(mkEl(r.parentElement.tagName === "THEAD" ? "th" : "td", r.parentElement.tagName === "THEAD" ? "Heading" : "<br>")));
    else if (op === "delRow") { row.remove(); if (!table.rows.length) (table.closest(".tw") || table).remove(); }
    else if (op === "delCol") { [...table.rows].forEach((r) => r.cells[i] && r.cells[i].remove()); if (!table.rows[0] || !table.rows[0].cells.length) (table.closest(".tw") || table).remove(); }
    else if (op === "header") { const first = table.rows[0]; if (!first) return; const toTh = first.cells[0].tagName === "TD";
      [...first.cells].forEach((x) => x.replaceWith(conv(x, toTh ? "th" : "td")));
      if (toTh) (table.tHead || table.createTHead()).appendChild(first); else { (table.tBodies[0] || table.appendChild(document.createElement("tbody"))).prepend(first); if (table.tHead && !table.tHead.rows.length) table.tHead.remove(); } }
    else if (op === "delTable") (table.closest(".tw") || table).remove();
  };

  /* ---------- FIGURE / PAINT EDITOR ---------- */
  const W = 720, H = 420, esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  T.decode = (wrap) => { try { return JSON.parse(decodeURIComponent(wrap.dataset.uv)); } catch (e) { return []; } };
  function shapeSVG(s, i, sel) {
    const st = `stroke="${s.s}" stroke-width="${s.w}" fill="${s.f || "none"}" stroke-linecap="round" stroke-linejoin="round" pointer-events="all"`;
    let b = "";
    if (s.t === "rect") b = `<rect x="${Math.min(s.x, s.x2)}" y="${Math.min(s.y, s.y2)}" width="${Math.abs(s.x2 - s.x)}" height="${Math.abs(s.y2 - s.y)}" rx="4" ${st}/>`;
    else if (s.t === "ell") b = `<ellipse cx="${(s.x + s.x2) / 2}" cy="${(s.y + s.y2) / 2}" rx="${Math.abs(s.x2 - s.x) / 2}" ry="${Math.abs(s.y2 - s.y) / 2}" ${st}/>`;
    else if (s.t === "line" || s.t === "arrow") { b = `<line x1="${s.x}" y1="${s.y}" x2="${s.x2}" y2="${s.y2}" ${st} fill="none"/>`;
      if (s.t === "arrow") { const a = Math.atan2(s.y2 - s.y, s.x2 - s.x), L = 9 + 2.5 * s.w, p = (d) => `${s.x2 - L * Math.cos(a + d)},${s.y2 - L * Math.sin(a + d)}`;
        b += `<polygon points="${s.x2},${s.y2} ${p(-0.45)} ${p(0.45)}" fill="${s.s}" stroke="none"/>`; } }
    else if (s.t === "pen") b = `<path d="${s.d}" ${st} fill="none"/>`;
    else if (s.t === "text") b = `<text x="${s.x}" y="${s.y}" font-size="${s.fs}" fill="${s.s}" font-family="Inter,system-ui,sans-serif" pointer-events="all">${esc(s.txt)}</text>`;
    return `<g data-i="${i}" transform="translate(${s.dx || 0} ${s.dy || 0})">${b}</g>`;
  }
  T.figure = (initial, done, startTool) => {
    let shapes = JSON.parse(JSON.stringify(initial || [])), tool = startTool || "sel", sel = null, hist = [], cur = null, last = null;
    const st = { s: "#16144a", f: "", w: 3, fs: 22 };
    const m = mkEl("div", `<div class="uv-box" style="width:min(940px,97vw)"><div class="uv-r"><b>Draw a figure</b><button data-x>✕</button></div>
      <div class="uv-tb">${[["sel", "⬚ Select/Move"], ["pen", "✎ Pen"], ["line", "╱ Line"], ["arrow", "→ Arrow"], ["rect", "▭ Rectangle"], ["ell", "◯ Ellipse"], ["text", "T Text"]].map(([k, l]) => `<button data-t="${k}">${l}</button>`).join("")}</div>
      <div class="uv-tb"><label>Line <input type="color" data-k="s" value="#16144a"></label><label>Fill <input type="color" data-k="f" value="#ffe14d"></label><label><input type="checkbox" data-nf checked> no fill</label>
      <label>Width <input type="range" min="1" max="14" value="3" data-k="w"></label><label>Text size <input type="range" min="10" max="60" value="22" data-k="fs"></label>
      <button data-u>↶ Undo</button><button data-d>Delete selected</button><button data-c>Clear all</button></div>
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;background:#fff;border:1px solid #c9cbe0;border-radius:8px;touch-action:none;cursor:crosshair"></svg>
      <div class="uv-r"><button class="uv-p" data-ok>Insert figure</button><button data-x>Cancel</button></div></div>`);
    m.className = "uv-m"; m.style.zIndex = 10001; m.style.display = "grid"; document.body.appendChild(m);
    const svg = m.querySelector("svg"), snap = () => { hist.push(JSON.stringify(shapes)); if (hist.length > 60) hist.shift(); };
    function draw() {
      svg.innerHTML = shapes.map((s, i) => shapeSVG(s, i)).join("");
      m.querySelectorAll("[data-t]").forEach((b) => (b.style.background = b.dataset.t === tool ? "#e6e3ff" : ""));
      const g = sel !== null && svg.querySelector(`[data-i="${sel}"]`);
      if (g) { const b = g.getBBox(); g.insertAdjacentHTML("beforeend", `<rect x="${b.x - 4}" y="${b.y - 4}" width="${b.width + 8}" height="${b.height + 8}" fill="none" stroke="#4b3fd6" stroke-dasharray="5 4" pointer-events="none"/>`); }
    }
    const pt = (e) => { const r = svg.getBoundingClientRect(); return [Math.round(((e.clientX - r.left) * W) / r.width), Math.round(((e.clientY - r.top) * H) / r.height)]; };
    svg.onpointerdown = (e) => {
      const [x, y] = pt(e); svg.setPointerCapture(e.pointerId); last = [x, y];
      if (tool === "sel") { const g = e.target.closest("[data-i]"); sel = g ? +g.dataset.i : null; if (g) snap(); cur = g ? shapes[sel] : null; draw(); return; }
      if (tool === "text") { const t = prompt("Text:"); if (t) { snap(); shapes.push({ t: "text", x, y, txt: t, s: st.s, w: 1, fs: st.fs }); sel = shapes.length - 1; } draw(); return; }
      snap(); cur = { t: tool, x, y, x2: x, y2: y, s: st.s, f: tool === "rect" || tool === "ell" ? st.f : "", w: st.w };
      if (tool === "pen") cur.d = `M${x} ${y}`; shapes.push(cur); sel = null; draw();
    };
    svg.onpointermove = (e) => {
      if (!cur || !e.buttons) return; const [x, y] = pt(e);
      if (tool === "sel") { cur.dx = (cur.dx || 0) + x - last[0]; cur.dy = (cur.dy || 0) + y - last[1]; last = [x, y]; }
      else if (tool === "pen") cur.d += ` L${x} ${y}`; else { cur.x2 = x; cur.y2 = y; } draw();
    };
    svg.onpointerup = () => { if (cur && tool !== "sel" && tool !== "pen" && Math.hypot(cur.x2 - cur.x, cur.y2 - cur.y) < 4) shapes.pop(); cur = null; draw(); };
    m.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.t) { tool = b.dataset.t; svg.style.cursor = tool === "sel" ? "default" : "crosshair"; }
      else if (b.hasAttribute("data-u")) { if (hist.length) shapes = JSON.parse(hist.pop()); sel = null; }
      else if (b.hasAttribute("data-d")) { if (sel !== null) { snap(); shapes.splice(sel, 1); sel = null; } }
      else if (b.hasAttribute("data-c")) { if (shapes.length && confirm("Clear the whole drawing?")) { snap(); shapes = []; sel = null; } }
      else if (b.hasAttribute("data-x")) { m.remove(); return; }
      else if (b.hasAttribute("data-ok")) {
        if (!shapes.length) { m.remove(); return; }
        const inner = shapes.map((s, i) => shapeSVG(s, i)).join("").replace(/ data-i="\d+"/g, "");
        done(`<div class="uv-figwrap" contenteditable="false" data-uv="${encodeURIComponent(JSON.stringify(shapes))}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="max-width:100%;height:auto;background:#fff;border:1px solid #e1e3ee;border-radius:8px">${inner}</svg></div>`);
        m.remove(); return;
      }
      draw();
    };
    m.oninput = (e) => {
      const k = e.target.dataset.k, nf = e.target.hasAttribute("data-nf");
      if (nf) { st.f = e.target.checked ? "" : m.querySelector('[data-k="f"]').value; if (sel !== null && shapes[sel].f !== undefined) { snap(); shapes[sel].f = st.f; } }
      else if (k) { const v = k === "w" || k === "fs" ? +e.target.value : e.target.value;
        st[k] = v; if (k === "f") { st.f = v; m.querySelector("[data-nf]").checked = false; }
        if (sel !== null) { snap(); const s = shapes[sel]; if (k === "fs") s.fs = v; else if (k === "f" && s.t !== "text") s.f = v; else if (k !== "f") s[k] = v; } }
      draw();
    };
    m.onkeydown = (e) => { if ((e.key === "Delete" || e.key === "Backspace") && sel !== null && e.target.tagName !== "INPUT") { snap(); shapes.splice(sel, 1); sel = null; draw(); } };
    m.tabIndex = 0; draw();
  };
})();
