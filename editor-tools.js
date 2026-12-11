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

  /* ---------- MATH: plain typing -> LaTeX (KaTeX) ---------- */
  const KV = "0.16.9", KB = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/" + KV + "/";
  let kp = null;
  T.loadKatex = () => kp || (kp = new Promise((res) => {
    if (window.katex) return res(window.katex);
    if (!document.querySelector('link[href*="katex"]')) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = KB + "katex.min.css"; document.head.appendChild(l); }
    const sc = document.createElement("script"); sc.src = KB + "katex.min.js"; sc.onload = () => res(window.katex); sc.onerror = () => res(null); document.head.appendChild(sc);
  }));
  const GREEK = "alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron pi rho sigma tau upsilon phi chi psi omega".split(" ");
  const GU = "αβγδεζηθικλμνξοπρστυφχψω", GUC = { Γ: "Gamma", Δ: "Delta", Θ: "Theta", Λ: "Lambda", Ξ: "Xi", Π: "Pi", Σ: "Sigma", Φ: "Phi", Ψ: "Psi", Ω: "Omega" };
  const FN = "sin cos tan cot sec csc log ln exp lim min max sinh cosh tanh arcsin arccos arctan".split(" ");
  const SYM = { "−": "-", "×": "\\times ", "÷": "\\div ", "≤": "\\le ", "≥": "\\ge ", "≠": "\\ne ", "±": "\\pm ", "∓": "\\mp ", "≈": "\\approx ", "∞": "\\infty ", "→": "\\rightarrow ", "←": "\\leftarrow ", "↔": "\\leftrightarrow ", "⇌": "\\rightleftharpoons ", "⇒": "\\Rightarrow ", "∝": "\\propto ", "·": "\\cdot ", "∑": "\\sum ", "∫": "\\int ", "∂": "\\partial ", "°": "^{\\circ}", "∆": "\\Delta ", "∈": "\\in ", "∴": "\\therefore ", "′": "'", "²": "^{2}", "³": "^{3}", "⁻": "^{-}", "¹": "^{1}" };
  const OPS = ["<=>", "<->", "<-", "->", "=>", "<=", ">=", "!=", "+-", "~=", "=="], OPT = { "<=>": "\\rightleftharpoons ", "<->": "\\leftrightarrow ", "<-": "\\leftarrow ", "->": "\\rightarrow ", "=>": "\\Rightarrow ", "<=": "\\le ", ">=": "\\ge ", "!=": "\\ne ", "+-": "\\pm ", "~=": "\\approx ", "==": "=" };
  function lex(src) {
    const out = []; let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (ch === "\\") { const m = /^\\([A-Za-z]+|.)/.exec(src.slice(i)); out.push({ t: "cmd", v: m[0] }); i += m[0].length; continue; }
      const op = OPS.find((o) => src.startsWith(o, i)); if (op) { out.push({ t: "op", v: OPT[op] }); i += op.length; continue; }
      if (/[0-9]/.test(ch)) { const m = /^[0-9]+(\.[0-9]+)?/.exec(src.slice(i)); out.push({ t: "num", v: m[0] }); i += m[0].length; continue; }
      if (/[A-Za-z]/.test(ch)) { const m = /^[A-Za-z]+/.exec(src.slice(i)); out.push({ t: "id", v: m[0] }); i += m[0].length; continue; }
      if (GU.includes(ch)) { out.push({ t: "cmd", v: "\\" + GREEK[GU.indexOf(ch)] }); i++; continue; }
      if (GUC[ch]) { out.push({ t: "cmd", v: "\\" + GUC[ch] }); i++; continue; }
      if (ch === "√") { out.push({ t: "id", v: "sqrt" }); i++; continue; }
      if (SYM[ch]) { out.push({ t: "op", v: SYM[ch] }); i++; continue; }
      if (ch === "*") { out.push({ t: "op", v: "\\cdot " }); i++; continue; }
      if ("()".includes(ch)) { out.push({ t: ch }); i++; continue; }
      if (ch === "^" || ch === "_" || ch === "/") { out.push({ t: ch }); i++; continue; }
      out.push({ t: "op", v: /[{}%&#$]/.test(ch) ? "\\" + ch : ch }); i++;
    }
    return out;
  }
  T.toTex = (src) => {
    const tk = lex(String(src)); let p = 0; const peek = () => tk[p] && tk[p].t;
    const strip = (a) => (a.paren ? a.raw : a.tex);
    function seq(close) {
      let out = "";
      while (p < tk.length && !(close && peek() === ")")) {
        if (peek() === ")") { p++; out += ")"; continue; }
        const x = tk[p];
        if (x.t === "op") { out += x.v; p++; } else if (x.t === "^" || x.t === "_" || x.t === "/") { out += x.t === "/" ? "/" : x.t; p++; } else out += product().tex;
      }
      return out;
    }
    function atom() {
      const x = tk[p++]; let a;
      if (x.t === "(") { const raw = seq(true); if (peek() === ")") p++; a = { tex: "(" + raw + ")", raw, paren: true }; }
      else if (x.t === "num") a = { tex: x.v };
      else if (x.t === "cmd") a = { tex: x.v + " " };
      else if (x.t === "id") {
        const w = x.v, lw = w.toLowerCase();
        if ((lw === "sqrt" || lw === "cbrt") && peek() === "(") { p++; const raw = seq(true); if (peek() === ")") p++; a = { tex: lw === "cbrt" ? "\\sqrt[3]{" + raw + "}" : "\\sqrt{" + raw + "}" }; }
        else if (lw === "sqrt" && (peek() === "num" || peek() === "id")) { const y = tk[p++]; a = { tex: "\\sqrt{" + y.v + "}" }; }
        else if (GREEK.includes(w)) a = { tex: "\\" + w + " " };
        else if (/^(Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Phi|Psi|Omega)$/.test(w)) a = { tex: "\\" + w + " " };
        else if (lw === "infinity" || lw === "inf") a = { tex: "\\infty " };
        else if (FN.includes(w)) a = { tex: "\\" + w + " " };
        else if (/^log$/.test(w)) a = { tex: "\\log " };
        else a = { tex: w };
      } else a = { tex: x.t === "op" ? x.v : x.t };
      for (;;) {
        const s = peek(); if (s !== "^" && s !== "_") break; p++;
        let sub = "", y = tk[p];
        if (!y) break;
        if (y.t === "(") { p++; sub = seq(true); if (peek() === ")") p++; }
        else if (y.t === "op" && /^[+-]$/.test(y.v) && tk[p + 1] && (tk[p + 1].t === "num" || tk[p + 1].t === "id")) { p++; sub = y.v + tk[p++].v; }
        else if (y.t === "num" || y.t === "id") { p++; sub = y.v; }
        else if (y.t === "cmd") { p++; sub = y.v; }
        else break;
        a = { tex: a.tex + s + "{" + sub + "}" };
      }
      return a;
    }
    function product() {
      let a = atom();
      while (peek() === "/" && p + 1 < tk.length && !["op", ")", "/"].includes(tk[p + 1].t)) { p++; const b = atom(); a = { tex: "\\frac{" + strip(a) + "}{" + strip(b) + "}" }; }
      return a;
    }
    return seq(false).replace(/\s+/g, " ").replace(/ ([_^}])/g, "$1").trim();
  };
  // Is this single typed word obviously maths? (kept strict so normal words are never touched)
  T.looksMath = (w) => {
    if (/^\$[^$]+\$$/.test(w)) return true;
    if (/^\\[A-Za-z]{2,}/.test(w)) return true;
    if (/^(sqrt|cbrt)\(.+\)$/i.test(w)) return true;
    if (/(https?:|www\.|\.[a-z]{2,4}$)/i.test(w)) return false;
    { const SD = "(?:\\([^()\\s]{1,24}\\)|\\d+(?:\\.\\d+)?|[A-Za-z](?:[\\^_](?:\\([^)]{1,12}\\)|[+-]?[A-Za-z0-9]{1,3}))?)", m = new RegExp("^(" + SD + ")/(" + SD + ")$").exec(w);
      if (m && !(/^[A-Za-z]$/.test(m[1]) && /^[A-Za-z]$/.test(m[2]))) return true; }   // 1/2, (a+b)/(c-d), x^2/2  (but not units like m/s)
    if (/^[A-Za-z0-9.()\-+]{1,3}[\^_](\([^)]{1,20}\)|[+-]?[A-Za-z0-9.]{1,4})([\^_/*+\-=][A-Za-z0-9.()+-]*)*$/.test(w)) return /[\^_]/.test(w);
    return false;
  };
  /* Find the formulas inside ordinary text. Returns [{t:"t",v} | {t:"m",tex,src,d}] — words are never turned into maths. */
  T.mathify = (str) => {
    const OP = /^(?:[=+*\/^×÷≈≠≤≥<>]|-|->|<=>|=>|<-|<=|>=)$/, parts = [], out = (v) => v && parts.push({ t: "t", v });
    const pieces = String(str).split(/(\s+)/), W = [];                     // words with their leading whitespace
    let pre = ""; pieces.forEach((p) => { if (/^\s+$/.test(p)) pre += p; else if (p) { W.push({ pre, w: p }); pre = ""; } }); const tail = pre;
    W.forEach((o) => {
      const m = /^(\(*)(.*?)(\)*)([.,;:!?]*)$/.exec(o.w); o.lp = m[1]; o.core = m[2]; o.rp = m[3]; o.tp = m[4];
      const c = o.core;
      if (!c) o.k = "w"; else if (!o.lp && !o.rp && OP.test(c)) o.k = "op"; else if (/^\d+(\.\d+)?$/.test(c)) o.k = "num";
      else if (/^[A-Za-z]\d{0,2}[°′']?$/.test(c)) { o.k = "var"; o.strong = /[\d°′']/.test(c); }
      else if (/^[A-Za-z0-9°′'.()^_+\-*\/=]+$/.test(c) && ((/[\d^_°]/.test(c) && /[A-Za-z]/.test(c) && /[\^_+*\/=]/.test(c)) || T.looksMath(c))) o.k = "mx"; else o.k = "w";
    });
    let i = 0, buf = "";
    const flush = () => { out(buf); buf = ""; };
    while (i < W.length) {
      if (W[i].k === "w") { buf += W[i].pre + W[i].lp + W[i].core + W[i].rp + W[i].tp; i++; continue; }
      let j = i; while (j + 1 < W.length && W[j + 1].k !== "w" && !W[j].tp) j++;
      let a = i, b = j;                                                   // trim operators / bare letters from the ends
      const weak = (o) => o.k === "op" || (o.k === "var" && !o.strong);
      while (a < b && weak(W[a])) a++; while (b > a && weak(W[b])) b--;
      const run = W.slice(a, b + 1), has = (k) => run.some((o) => o.k === k), eq = run.some((o) => o.k === "op" && o.core === "=");
      const ok = run.length && !weak(run[0]) && !weak(run[run.length - 1]) && (has("mx") || (run.length === 1 && run[0].k === "var") || (run.length > 1 && (eq || run.some((o) => o.k === "op")) && run.filter((o) => o.k !== "op").length >= 2 && (run.some((o) => o.k === "var" && o.strong) || eq)));
      if (!ok) { for (let q2 = i; q2 <= j; q2++) buf += W[q2].pre + W[q2].lp + W[q2].core + W[q2].rp + W[q2].tp; i = j + 1; continue; }
      for (let q2 = i; q2 < a; q2++) buf += W[q2].pre + W[q2].lp + W[q2].core + W[q2].rp + W[q2].tp;
      buf += W[a].pre; let lead = W[a].lp, trail = W[b].rp;
      let srcw = run.map((o, n) => (n === 0 ? o.lp : o.lp) + o.core + (n === run.length - 1 ? o.rp : o.rp));
      let src = srcw.join(" "); const opens = (src.match(/\(/g) || []).length, closes = (src.match(/\)/g) || []).length; let extraOpen = "", extraClose = "";
      if (closes > opens && W[b].rp) { const d = Math.min(closes - opens, W[b].rp.length); src = src.slice(0, src.length - d); extraClose = ")".repeat(d); }
      if (opens > closes && W[a].lp) { const d = Math.min(opens - closes, W[a].lp.length); src = src.slice(d); extraOpen = "(".repeat(d); }
      src = src.replace(/(^|[^A-Za-z\\])([A-Za-z])(\d{1,2})(?![A-Za-z\d])/g, "$1$2_$3").replace(/°/g, "^\\circ ").replace(/[′']/g, "'");
      let tex = ""; try { tex = T.toTex(src); } catch (e) {}
      if (!tex) { for (let q2 = a; q2 <= b; q2++) buf += W[q2].pre + W[q2].lp + W[q2].core + W[q2].rp + W[q2].tp; i = j + 1; continue; }
      const whole = a === 0 && b === W.length - 1 && eq && !tail.trim() && W.length >= 3;
      buf += extraOpen; flush(); parts.push({ t: "m", tex, src: srcw.join(" "), d: whole });
      buf += extraClose + W[b].tp; i = b + 1;
    }
    flush(); out(tail); return parts;
  };
  /* does this text read as normal writing (so the whole thing must not become one formula)? */
  T.isProse = (t) => { t = String(t || "").trim(); if (!t) return false; const ws = t.split(/\s+/).filter((w) => /^[A-Za-z’']{3,}[.,;:]?$/.test(w) && !T.looksMath(w)); return ws.length >= 3 || (/\n/.test(t) && ws.length >= 1); };
  T.mathHTML = (tex, disp, src) => {
    let inner = "";
    try { if (window.katex) inner = window.katex.renderToString(tex, { throwOnError: false, displayMode: !!disp }); } catch (e) {}
    return `<span class="uv-math${disp ? " uv-md" : ""}" contenteditable="false" data-tex="${esc(tex)}"${src ? ` data-src="${esc(src)}"` : ""}${disp ? ' data-d="1"' : ""}>${inner || esc(tex)}</span>`;
  };
  T.mathModal = (init, done) => {
    const m = mkEl("div", `<div class="uv-box" style="width:min(640px,96vw)"><div class="uv-r"><b>∑ Math → LaTeX</b><button data-x>✕</button></div>
      <label>Type it the easy way — <code>x^2</code>, <code>a/b</code>, <code>sqrt(x)</code>, <code>alpha</code>, <code>-&gt;</code>, <code>E_a/RT</code>, <code>e^(-Ea/RT)</code> — or paste real LaTeX</label>
      <div class="m-q" style="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0">${[["a⁄b Fraction", "(a)/(b)", 1], ["xⁿ Power", "x^2", 0], ["xₙ Subscript", "x_1", 0], ["√ Root", "sqrt(x)", 5], ["→", " -> ", 0], ["⇌", " <=> ", 0], ["Δ", "Delta ", 0], ["× ", " × ", 0], ["½ 1/2", "1/2", 0]].map((q, i) => `<button type="button" data-q="${i}" style="border:1px solid #c9ccdd;background:#f4f5fb;border-radius:6px;padding:4px 9px;font:600 13px Inter,sans-serif;cursor:pointer">${q[0]}</button>`).join("")}</div>
      <textarea class="m-in" style="min-height:70px"></textarea>
      <label>LaTeX (auto-filled; you can edit it)</label><input class="m-tex" spellcheck="false">
      <label>Preview</label><div class="m-pv" style="min-height:54px;border:1px solid #e1e3ee;border-radius:8px;padding:10px;text-align:center;font-size:1.2em"></div>
      <label><input type="checkbox" class="m-d"> Show on its own line (display)</label>
      <div class="uv-r"><button class="uv-p" data-ok>Insert</button><button data-x>Cancel</button></div></div>`);
    m.className = "uv-m"; m.style.zIndex = 10002; m.style.display = "grid"; document.body.appendChild(m);
    const $ = (s) => m.querySelector(s), inp = $(".m-in"), tex = $(".m-tex"), pv = $(".m-pv"), dsp = $(".m-d"); let manual = false;
    const show = () => { T.loadKatex().then((k) => { try { if (k) k.render(tex.value || "\\,", pv, { throwOnError: false, displayMode: dsp.checked }); else pv.textContent = tex.value; } catch (e) { pv.textContent = tex.value; } }); };
    const fromIn = () => { const v = inp.value; tex.value = /[\\{}]/.test(v) ? v.trim() : T.toTex(v); show(); };
    inp.oninput = () => { if (!manual) fromIn(); }; tex.oninput = () => { manual = true; show(); }; dsp.onchange = show;
    if (init && init.tex) { tex.value = init.tex; inp.value = init.tex; manual = true; dsp.checked = !!init.disp; show(); } else if (init && init.text) { inp.value = init.text; fromIn(); } else show();
    const QT = [["(a)/(b)", 1], ["x^2", 0], ["x_1", 0], ["sqrt(x)", 5], [" -> ", 0], [" <=> ", 0], ["Delta ", 0], [" × ", 0], ["1/2", 0]];
    m.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.q !== undefined) { const [t, o] = QT[+b.dataset.q], a = inp.selectionStart, z = inp.selectionEnd; inp.setRangeText(t, a, z, "end"); if (o) inp.setSelectionRange(a + o, a + o + 1); inp.focus(); manual = false; fromIn(); return; } if (b.hasAttribute("data-x")) m.remove(); else if (b.hasAttribute("data-ok")) { const v = tex.value.trim(); m.remove(); if (v) done(v, dsp.checked, inp.value); } };
    m.onkeydown = (e) => { e.stopPropagation(); if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $("[data-ok]").click(); } };
    T.loadKatex(); setTimeout(() => inp.focus(), 30);
  };
})();
