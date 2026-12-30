/* UVEA Interactive mode: a notebook-style lesson that plays the saved voice, card by card.
   Loaded by highlights.html. Read mode is not touched. See docs/VOICE.md and docs/UI_RULES.md.
   Voice files come from ../assets/audio/manifest.json (made by tools/make_audio.py). A card with no audio file is shown
   as a silent timed page, so the mode works before any audio exists. */
(function () {
  "use strict";
  if (new URLSearchParams(location.search).get("uvea-demo") === "1" && !/[?&]iv=1/.test(location.search)) return; // the Read-mode home-page laptop never loads Interactive; the iv=1 laptop does
  var SUPPORTED = null; // null = every chapter offers the Read / Interactive choice; or list ids, e.g. ["sa"]
  /* Silent self-playing preview used inside the home page laptop (highlights.html?uvea-demo=1&iv=1): no sound, no saved settings, short timed pages. */
  var DEMO = /[?&]uvea-demo=1/.test(location.search) && /[?&]iv=1/.test(location.search);
  function supported(id) { return !SUPPORTED || SUPPORTED.indexOf(id) >= 0; }
  var RM = matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function chapters() { return window.CH || (window.getUVEASearchChapters && window.getUVEASearchChapters()) || []; }
  function chapterById(id) { return chapters().filter(function (c) { return c.id === id; })[0]; }

  /* ---------- styles ---------- */
  var css = [
    ".ivc{position:fixed;inset:0;z-index:99990;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(18,20,67,.55);backdrop-filter:blur(3px)}",
    ".ivc.open{display:flex}",
    ".ivc-box{width:min(560px,100%);max-height:92vh;overflow:auto;border-radius:20px;background:#fffdf5;color:#16144a;padding:22px 22px 18px;box-shadow:0 30px 80px -30px #000a;font-family:Inter,system-ui,sans-serif}",
    ".ivc-box h2{margin:0 0 4px;font:700 34px/1 Caveat,'Segoe Script',cursive;color:#1b1894}",
    ".ivc-box p{margin:0 0 14px;color:#565a7c;font-size:14px;line-height:1.45}",
    ".ivc-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}",
    ".ivc-b{display:flex;flex-direction:column;gap:6px;text-align:left;padding:14px;border:2px solid #dce1ef;border-radius:14px;background:#fff;color:inherit;cursor:pointer;font:inherit;transition:border-color .2s,transform .2s}",
    ".ivc-b:hover,.ivc-b:focus-visible{border-color:#1b1894;transform:translateY(-2px)}",
    ".ivc-b b{font-size:16px}.ivc-b span{font-size:12.5px;color:#565a7c;line-height:1.4}",
    ".ivc-b.pri{background:#1b1894;border-color:#1b1894;color:#fff}.ivc-b.pri span{color:#d8d9ff}",
    ".ivc-demo{position:relative;margin:0 0 14px;padding:12px 14px 10px 34px;border-radius:12px;background:#fffdf4 repeating-linear-gradient(transparent 0 21px,#dbe4f6 21px 22px);border:1px solid #e6e1c8;overflow:hidden;font:15px/22px 'Source Serif 4',Georgia,serif}",
    ".ivc-demo:before{content:'';position:absolute;left:24px;top:0;bottom:0;width:2px;background:#f2a6a6}",
    ".ivc-demo i{font:700 21px/22px Caveat,cursive;font-style:normal;color:#1b1894;display:block}",
    ".ivc-demo mark{background:linear-gradient(#ffe680,#ffe680) no-repeat 0 90%/0% 55%;animation:ivu 3.2s ease-in-out infinite;font-weight:700}",
    "@keyframes ivu{0%,20%{background-size:0% 55%}55%,90%{background-size:100% 55%}100%{background-size:0% 55%}}",
    ".ivc-x{display:block;margin:12px auto 0;border:0;background:none;color:#565a7c;font:600 13px Inter,sans-serif;cursor:pointer;text-decoration:underline}",
    ".iv-pill{position:fixed;right:16px;bottom:16px;z-index:9000;display:none;align-items:center;gap:8px;padding:11px 16px;border:0;border-radius:999px;background:#1b1894;color:#fff;font:700 14px Inter,sans-serif;cursor:pointer;box-shadow:0 14px 34px -14px #1b1894}",
    ".iv-pill.show{display:inline-flex}.iv-pill:hover{background:#302da8}",
    /* the notebook */
    ".iv{position:fixed;inset:0;z-index:99995;display:none;flex-direction:column;background:#e9e6f6;color:#16144a;font-family:'Source Serif 4',Georgia,serif}",
    ".iv.open{display:flex}",
    ".iv-top{display:flex;align-items:center;gap:10px;padding:10px 14px;font:600 13px Inter,sans-serif;color:#2c2a6e;flex:none}",
    ".iv-top .grow{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".iv-top button,.iv-bar button{border:1px solid #cfd2ea;background:#fff;color:#1b1894;border-radius:10px;padding:8px 12px;font:600 13px Inter,sans-serif;cursor:pointer;min-height:38px}",
    ".iv-top button:hover,.iv-bar button:hover{background:#f1f1ff}.iv-top button:focus-visible,.iv-bar button:focus-visible{outline:3px solid #625de0;outline-offset:2px}",
    ".iv-prog{height:4px;background:#d6d3ee;flex:none}.iv-prog i{display:block;height:100%;width:0;background:#1b1894;transition:width .3s}",
    ".iv-stage{flex:1;min-height:0;overflow:auto;padding:14px;display:flex;justify-content:center;perspective:1400px}",
    ".iv-page{position:relative;width:min(860px,100%);align-self:flex-start;min-height:min(560px,100%);padding:26px 30px 34px 78px;border-radius:6px 16px 16px 6px;background:#fffdf4 repeating-linear-gradient(transparent 0 33px,#dbe4f6 33px 34px);box-shadow:0 26px 60px -32px #1b1894aa,inset 8px 0 14px -10px #0003;transform-origin:left center}",
    ".iv-page:before{content:'';position:absolute;left:58px;top:0;bottom:0;width:2px;background:#f2a6a6}",
    ".iv-page:after{content:'';position:absolute;left:14px;top:30px;bottom:30px;width:14px;background:radial-gradient(circle,#b9b6d6 0 5px,transparent 6px) 0 0/14px 64px repeat-y}",
    ".iv-in{animation:ivin .45s ease both}.iv-out{animation:ivout .3s ease both}",
    "@keyframes ivin{from{opacity:0;transform:rotateY(-14deg) translateX(18px)}to{opacity:1;transform:none}}",
    "@keyframes ivout{to{opacity:0;transform:rotateY(14deg) translateX(-18px)}}",
    ".iv-kick{font:700 11px Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#a31f3b;margin:0 0 2px}",
    ".iv-title{margin:0 0 10px;font:700 clamp(32px,5vw,46px)/1.05 Caveat,'Segoe Script',cursive;color:#1b1894;clip-path:inset(0 100% 0 0);animation:ivw 1.1s .15s ease forwards}",
    "@keyframes ivw{to{clip-path:inset(0 0 0 0)}}",
    ".iv-body{font-size:clamp(17px,2.1vw,20px);line-height:34px;color:#1f1d4d}",
    ".iv-body p,.iv-body ul,.iv-body ol{margin:0}.iv-body ul,.iv-body ol{padding-left:22px}",
    ".iv-body li{margin:0}.iv-body sub,.iv-body sup{line-height:0}",
    ".iv-body mark{color:inherit;border-radius:3px;padding:0 .08em;background:linear-gradient(var(--mk,#ffe680),var(--mk,#ffe680)) no-repeat 0 88%/0% 55%;transition:background-size .7s ease}",
    ".iv-body mark.on{background-size:100% 55%}",
    ".iv-body mark.m1{font-weight:700;background-position:0 70%;background-size:0% 80%}.iv-body mark.m1.on{background-size:100% 80%}",
    ".iv svg.ic,.iv-pill svg.ic{width:1em;height:1em;vertical-align:-.14em;flex:none}",
    ".iv-body mark.m1:before{content:'★';font-size:.72em;margin-right:.25em;color:#d0183c}",
    ".iv-body mark.ex{--mk:#fecaca}",
    ".iv-body b.nm{color:#1b1894}.iv-body .hi{color:#166534;font-weight:700;background:#dcfce7;border-radius:3px;padding:0 3px}.iv-body .hl-leg{display:flex;flex-wrap:wrap;gap:6px 14px;margin:0 0 8px;font:600 13px/26px Inter,sans-serif}.iv-body .hl-leg mark{background-size:100% 80%!important}",
    ".iv-body .tw{overflow-x:auto;margin:6px 0 12px}.iv-body table{border-collapse:collapse;background:#fff;line-height:1.35;font-size:.9em}",
    ".iv-body th,.iv-body td{border:1px solid #cdd3ea;padding:6px 9px;text-align:left;vertical-align:top}.iv-body th{background:#eceefb;font:700 .85em Inter,sans-serif}",
    ".iv-body .nt{padding:6px 10px;background:#fff7d6;border-left:3px solid #e0a800;border-radius:4px;line-height:1.4;margin:6px 0 10px}",
    ".iv-figs{margin-top:12px;display:flex;flex-wrap:wrap;gap:12px}",
    ".iv-figs img{max-width:100%;max-height:340px;border:6px solid #fff;border-radius:4px;box-shadow:0 6px 16px -8px #0006;background:#fff;transform:rotate(-.6deg)}",
    ".iv-figs figcaption{font:600 12px Inter,sans-serif;color:#565a7c;margin-top:4px}",
    ".iv-extra{margin-top:12px;padding:8px 12px;border-left:3px solid #0b6a84;background:#e7f6f8;font:14px/1.45 Inter,sans-serif;border-radius:4px}",
    ".iv-tap{display:none;margin:18px 0 0;padding:12px 18px;border:0;border-radius:12px;background:#1b1894;color:#fff;font:700 15px Inter,sans-serif;cursor:pointer}.iv-tap.show{display:inline-block}",
    ".iv-note{margin:14px 0 0;font:12px Inter,sans-serif;color:#7a7d99}",
    ".iv-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #d6d3ee;flex:none}",
    ".iv-bar .play{background:#1b1894;color:#fff;border-color:#1b1894;min-width:92px}.iv-bar .play:hover{background:#302da8}",
    ".iv-bar label{display:inline-flex;align-items:center;gap:6px;font:600 12.5px Inter,sans-serif;color:#2c2a6e;cursor:pointer}",
    ".iv-intro{position:absolute;inset:0;z-index:5;overflow:hidden;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 40%,#3b3aa8 0,#1b1894 38%,#0d0c3d 100%);perspective:1900px;cursor:pointer;animation:ivfade .55s 2.45s ease forwards}",
    ".iv-intro:before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 30%,#ffffff22 0 2px,transparent 3px) 0 0/90px 90px,radial-gradient(circle at 70% 60%,#ffffff18 0 1.5px,transparent 2.5px) 0 0/130px 130px;opacity:.7}",
    ".iv-skip{position:absolute;right:16px;bottom:14px;font:600 12px Inter,sans-serif;color:#cfd1ff;opacity:.75}",
    ".iv-rig{position:relative;transform-style:preserve-3d;animation:ivrig 2.7s cubic-bezier(.45,0,.2,1) forwards}",
    ".iv-book{position:relative;width:min(400px,72vw);aspect-ratio:3/4;max-height:66vh;transform-style:preserve-3d;transform:rotateX(10deg) rotateY(-14deg);animation:ivbook 2.7s cubic-bezier(.45,0,.2,1) forwards}",
    ".iv-block{position:absolute;inset:0;border-radius:4px 14px 14px 4px;background:#fffdf4;box-shadow:0 40px 70px -30px #000c,0 0 0 1px #0002;transform:translateZ(-2px)}",
    ".iv-block:before,.iv-block:after{content:'';position:absolute;right:-6px;top:4px;bottom:4px;width:6px;border-radius:0 6px 6px 0;background:repeating-linear-gradient(#f3efdd 0 2px,#d9d3b8 2px 3px)}",
    ".iv-block:after{right:-3px;top:2px;bottom:2px;filter:brightness(.97)}",
    ".iv-pg{position:absolute;inset:0;border-radius:4px 14px 14px 4px;background:#fffdf4 repeating-linear-gradient(transparent 0 29px,#dbe4f6 29px 30px);transform-origin:left center;backface-visibility:hidden;box-shadow:inset 18px 0 24px -20px #0004}",
    ".iv-pg:before{content:'';position:absolute;left:34px;top:0;bottom:0;width:2px;background:#f2a6a6}",
    ".iv-pg.p1{animation:ivflip .8s 1.55s cubic-bezier(.5,0,.3,1) forwards;z-index:3}",
    ".iv-pg.p2{animation:ivflip .8s 1.78s cubic-bezier(.5,0,.3,1) forwards;z-index:2}",
    ".iv-ribbon{position:absolute;left:68%;top:-8px;width:16px;height:54%;background:linear-gradient(90deg,#b3122f,#e0304f);clip-path:polygon(0 0,100% 0,100% 100%,50% 88%,0 100%);transform:translateZ(3px);z-index:4}",
    ".iv-cover{position:absolute;inset:0;transform-origin:left center;transform-style:preserve-3d;z-index:6;animation:ivopen 1.05s .95s cubic-bezier(.55,0,.25,1) forwards}",
    ".iv-face,.iv-inside{position:absolute;inset:0;border-radius:4px 14px 14px 4px;backface-visibility:hidden;overflow:hidden}",
    ".iv-face{background:linear-gradient(135deg,#2b28b8 0,#1b1894 55%,#14125f 100%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:30px;box-shadow:inset 10px 0 0 #0004,inset 0 0 0 7px #ffffff10,inset 0 0 0 8px #ffd98a55}",
    ".iv-face:after{content:'';position:absolute;top:-30%;bottom:-30%;width:38%;left:-60%;background:linear-gradient(100deg,transparent,#ffffff40,transparent);transform:skewX(-18deg);animation:ivsheen 1.1s .35s ease forwards}",
    ".iv-face small{font:700 11px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#c9cbff}",
    ".iv-face b{font:700 clamp(30px,6.4vw,48px)/1.05 Caveat,'Segoe Script',cursive;color:#ffe6a8;text-shadow:0 1px 0 #7a5a10,0 2px 6px #0007}",
    ".iv-face i{font:600 12.5px Inter,sans-serif;font-style:normal;padding:6px 14px;border:1px solid #ffd98a88;border-radius:999px;color:#ffe6a8;letter-spacing:.04em}",
    ".iv-face u{display:block;width:62px;height:2px;background:#ffd98a;text-decoration:none;opacity:.8}",
    ".iv-inside{transform:rotateY(180deg);background:#efeaff repeating-linear-gradient(45deg,#e4ddff 0 6px,#efeaff 6px 12px);box-shadow:inset -14px 0 22px -16px #0005}",
    "@keyframes ivsheen{to{left:130%}}",
    "@keyframes ivopen{to{transform:rotateY(-172deg)}}",
    "@keyframes ivflip{to{transform:rotateY(-168deg)}}",
    "@keyframes ivbook{0%{opacity:0;transform:translateY(40px) rotateX(24deg) rotateY(-26deg) scale(.86)}22%{opacity:1;transform:translateY(0) rotateX(10deg) rotateY(-14deg) scale(1)}35%{transform:rotateX(10deg) rotateY(-14deg) scale(1)}58%{transform:rotateX(4deg) rotateY(0) scale(1)}100%{transform:rotateX(0) rotateY(0) scale(1)}}",
    "@keyframes ivrig{0%,55%{opacity:1;transform:translateX(0) scale(1)}78%{opacity:1;transform:translateX(26%) scale(1.04)}100%{opacity:0;transform:translateX(26%) scale(2.6)}}",
    "@keyframes ivfade{to{opacity:0;visibility:hidden}}",
    "@media (max-width:640px){.iv-stage{padding:8px}.iv-page{padding:18px 14px 26px 44px;background-image:repeating-linear-gradient(transparent 0 31px,#dbe4f6 31px 32px)}.iv-page:before{left:32px}.iv-page:after{display:none}.iv-body{line-height:32px;font-size:17px}.ivc-row{grid-template-columns:1fr}.iv-bar button{padding:8px 10px}.iv-bar .opt{width:100%;justify-content:center;display:flex;gap:16px}.iv-top .sw{display:none}}",
    "@media (prefers-reduced-motion:reduce){.iv-in,.iv-out{animation:none}.iv-intro{display:none}.iv-title{animation:none;clip-path:none}.ivc-demo mark{animation:none;background-size:100% 55%}}"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- audio manifest ---------- */
  var manifest = null, manifestP = null;
  function loadManifest() {
    if (!manifestP) manifestP = fetch("../assets/audio/manifest.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (m) { manifest = m; return m; });
    return manifestP;
  }
  function audioFor(chId, pid) {
    var rec = manifest && manifest.cards && manifest.cards[pid];
    return rec && rec.file && rec.file.indexOf("../assets/audio/" + chId + "/") === 0 ? rec : null;
  }

  /* ---------- chooser ---------- */
  var chooser = document.createElement("div");
  chooser.className = "ivc"; chooser.setAttribute("role", "dialog"); chooser.setAttribute("aria-modal", "true"); chooser.setAttribute("aria-label", "How do you want to study this chapter?");
  chooser.innerHTML = '<div class="ivc-box"><h2 id="ivcT">Choose how to study</h2><p>Pick Read for the normal notes page, or Interactive for a spoken, page-by-page lesson. You can switch any time.</p>' +
    '<div class="ivc-demo" aria-hidden="true"><i>Carbonate test</i>Dilute acid gives a gas that turns <mark>lime water milky</mark>.</div>' +
    '<div class="ivc-row"><button class="ivc-b" data-iv="read"><b>Read</b><span>The full notes page with every highlight, table and figure.</span></button>' +
    '<button class="ivc-b pri" data-iv="play"><b>Interactive</b><span>A notebook page for each card. A voice explains it and the highlights appear as it speaks.</span></button></div>' +
    '<button class="ivc-x" data-iv="cancel">Cancel</button></div>';
  document.body.appendChild(chooser);
  var pending = -1;
  function openChooser(i) {
    pending = i; $("#ivcT", chooser).textContent = chapters()[i].name;
    chooser.classList.add("open"); var b = $('[data-iv="play"]', chooser); b && b.focus();
  }
  function closeChooser() { chooser.classList.remove("open"); }
  chooser.addEventListener("click", function (e) {
    var b = e.target.closest("[data-iv]");
    if (e.target === chooser || (b && b.dataset.iv === "cancel")) { closeChooser(); return; }
    if (!b) return;
    var i = pending; closeChooser();
    var go = window.openChapter ? window.openChapter(i) : null;
    Promise.resolve(go).then(function () { if (b.dataset.iv === "play") modeChoice(chapters()[i], function () { start(0); }); });
  });

  /* ---------- Interactive: cards or video lecture (only for chapters that have video lectures) ---------- */
  var lectures = null;
  fetch("../data/lectures/manifest.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (m) { lectures = m; });
  var vch = document.createElement("div");
  vch.className = "ivc"; vch.style.backdropFilter = vch.style.webkitBackdropFilter = "blur(10px)"; vch.setAttribute("role", "dialog"); vch.setAttribute("aria-modal", "true"); vch.setAttribute("aria-label", "Choose the interactive format");
  vch.innerHTML = '<div class="ivc-box"><h2 id="ivvT">Interactive</h2><p>Choose how you want to learn this chapter.</p>' +
    '<div class="ivc-row"><button class="ivc-b" data-vf="cards"><b>Cards</b><span>A notebook page for each card. A voice explains it and the highlights appear as it speaks.</span></button>' +
    '<button class="ivc-b pri" data-vf="video"><b>Video lectures</b><span>A teacher writes and draws on a whiteboard, topic by topic, straight from the NCERT.</span></button></div>' +
    '<button class="ivc-x" data-vf="cancel">Cancel</button></div>';
  document.body.appendChild(vch);
  var vpend = null;
  function modeChoice(c, cards) {
    var m = c && lectures && lectures[c.id];
    if (!m || !m.lectures || !m.lectures.length) { cards(); return; }
    vpend = { c: c, cards: cards }; $("#ivvT", vch).textContent = c.name;
    vch.classList.add("open"); var b = $('[data-vf="video"]', vch); b && b.focus();
  }
  vch.addEventListener("click", function (e) {
    var b = e.target.closest("[data-vf]");
    if (e.target === vch || (b && b.dataset.vf === "cancel")) { vch.classList.remove("open"); return; }
    if (!b || !vpend) return;
    var p = vpend; vch.classList.remove("open");
    if (b.dataset.vf === "video") location.href = "lecture.html?ch=" + encodeURIComponent(p.c.id); else p.cards();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && vch.classList.contains("open")) vch.classList.remove("open"); });
  // Intercept chapter clicks in the picker, only for supported chapters.
  document.addEventListener("click", function (e) {
    var cv = e.target.closest && e.target.closest(".cv");
    if (!cv) return;
    var c = chapters()[+cv.dataset.ch];
    if (!c || !supported(c.id)) return;
    e.stopPropagation(); e.preventDefault();
    var pk = $("#pick"); pk && pk.classList.remove("open");
    openChooser(+cv.dataset.ch);
  }, true);

  /* ---------- icons (drawn as SVG so phones never swap them for colour emoji) ---------- */
  function svg(p, stroke) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (stroke ? '<path d="' + p + '" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="' + p + '" fill="currentColor"/>') + '</svg>'; }
  var IC = {
    play: svg("M7 4.5v15l12-7.5z"), pause: svg("M6 4.5h4v15H6zM14 4.5h4v15h-4z"),
    prev: svg("M15 5l-7 7 7 7", 1), next: svg("M9 5l7 7-7 7", 1), exit: svg("M6 6l12 12M18 6L6 18", 1),
    secprev: svg("M6 4.5h2.5v15H6zM20 4.5v15L9.5 12z"), secnext: svg("M15.5 4.5H18v15h-2.5zM4 4.5v15L14.5 12z")
  };
  var SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=";

  /* ---------- floating pill in Read mode ---------- */
  var pill = document.createElement("button");
  pill.className = "iv-pill"; pill.type = "button"; pill.innerHTML = IC.play + " Interactive"; pill.title = "Listen to this chapter, starting from the card on screen";
  document.body.appendChild(pill);
  function currentChapter() { var h = location.hash.slice(1); return chapterById(h) || null; }
  function refreshPill() { var c = currentChapter(); pill.classList.toggle("show", !!c && supported(c.id) && !ov.classList.contains("open")); }
  function visibleCardId() {
    var cards = $$(".pt[data-id]"), best = null;
    for (var k = 0; k < cards.length; k++) { var r = cards[k].getBoundingClientRect(); if (r.bottom > 80) { best = cards[k]; break; } }
    return best ? best.dataset.id : null;
  }
  pill.addEventListener("click", function () { var id = visibleCardId(); modeChoice(currentChapter(), function () { start(id); }); });

  /* ---------- the notebook ---------- */
  var ov = document.createElement("div");
  ov.className = "iv"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Interactive lesson");
  ov.innerHTML = '<div class="iv-top"><span class="grow" id="ivWhere"></span><button class="sw" data-a="read" title="Go to the same card in the Read page">Switch to Read</button><button data-a="exit" aria-label="Exit Interactive">' + IC.exit + ' Exit</button></div>' +
    '<div class="iv-prog"><i id="ivProg"></i></div><div class="iv-stage" id="ivStage"></div>' +
    '<div class="iv-bar"><button data-a="secprev" title="Previous section">' + IC.secprev + ' Section</button><button data-a="prev">' + IC.prev + ' Back</button><button class="play" data-a="play" id="ivPlay">' + IC.pause + ' Pause</button><button data-a="next">Next ' + IC.next + '</button><button data-a="secnext" title="Skip to next section">Section ' + IC.secnext + '</button>' +
    '<span class="opt"><label><input type="checkbox" id="ivAuto" checked> Auto-advance</label> <label><input type="checkbox" id="ivTapOpt"> Tap to continue</label> <button data-a="speed" id="ivSpeed" title="Voice speed">1×</button></span></div>';
  document.body.appendChild(ov);
  var stage = $("#ivStage", ov), audio = new Audio(); audio.preload = "auto";
  var S = { ch: null, cards: [], i: 0, playing: true, rate: 1, t0: 0, elapsed: 0, dur: 0, hasAudio: false, marks: [], figs: null, ended: false, raf: 0, token: 0 };
  $("#ivTapOpt", ov).checked = store("iv-tap") === "1";
  $("#ivAuto", ov).checked = store("iv-auto") !== "0";

  function flatten(c) {
    var out = [];
    c.secs.forEach(function (sec) { sec.p.forEach(function (p) { out.push({ p: p, sec: sec.t }); }); });
    return out;
  }
  function plain(h) { var d = document.createElement("div"); d.innerHTML = h; return d.textContent; }
  function plainLen(el) { return (el.textContent || "").length || 1; }
  function textBefore(root, el) {
    var n = 0, w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { if (el.contains(w.currentNode)) break; if (el.compareDocumentPosition(w.currentNode) & Node.DOCUMENT_POSITION_PRECEDING) n += w.currentNode.nodeValue.length; }
    return n;
  }
  /* Phones only allow sound that starts inside a tap. The book animation runs first, so we "spend" the tap now on a
     silent clip; the same audio element then keeps its permission for every card after it. */
  function unlockAudio() { try { audio.src = SILENT; var p = audio.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  /* If the phone still refuses, one tap anywhere starts the voice. */
  function armTapStart() {
    var n = $("#ivNote", stage); if (n) n.textContent = "Tap anywhere to start the voice";
    function h(e) {
      ov.removeEventListener("pointerdown", h, true);
      var m = $("#ivNote", stage); if (m && m.textContent.indexOf("Tap anywhere") === 0) m.textContent = "";
      if (e.target.closest && e.target.closest("#ivPlay")) return;
      if (!S.hasAudio) return;
      S.playing = true; syncPlay(); audio.play().catch(function () {});
    }
    ov.addEventListener("pointerdown", h, true);
  }
  function start(idOrIndex, chapter) {
    var c = chapter || currentChapter(); if (!c) return;
    if (!DEMO) unlockAudio();
    S.ch = c; S.cards = flatten(c);
    var i = typeof idOrIndex === "number" ? idOrIndex : Math.max(0, S.cards.findIndex(function (x) { return x.p.id === idOrIndex; }));
    ov.classList.add("open"); document.body.style.overflow = "hidden"; pill.classList.remove("show");
    S.playing = true;
    var go = function () { loadManifest().then(function () { show(i, true); }); };
    if (RM.matches) { go(); return; }
    var intro = document.createElement("div"); intro.className = "iv-intro"; intro.setAttribute("aria-hidden", "true");
    intro.innerHTML = '<div class="iv-rig"><div class="iv-book"><div class="iv-block"></div><div class="iv-pg p2"></div><div class="iv-pg p1"></div><div class="iv-ribbon"></div><div class="iv-cover"><div class="iv-face"><small>' + esc(c.cls + " · " + c.unit) + "</small><u></u><b>" + esc(c.name) + "</b><u></u><i>Interactive lesson</i></div><div class=\"iv-inside\"></div></div></div></div><div class=\"iv-skip\">Tap to skip</div>";
    stage.innerHTML = ""; ov.appendChild(intro);
    var done = false, finish = function () { if (done) return; done = true; intro.remove(); go(); };
    intro.addEventListener("click", finish); setTimeout(finish, 2300);
  }
  function stopClock() { cancelAnimationFrame(S.raf); audio.pause(); }
  function exit() { S.token++; stopClock(); ov.classList.remove("open"); document.body.style.overflow = ""; refreshPill(); }
  function pageHTML(item) {
    var p = item.p, body = /^\s*<(p|ul|ol|div)/.test(p.h) ? p.h : "<p>" + p.h + "</p>";
    var figs = "";
    if (p.img && p.img.length && typeof IMG !== "undefined") {
      figs = '<div class="iv-figs" id="ivFigs">' + p.img.map(function (k) {
        var src = Array.isArray(IMG[k]) ? IMG[k][0] : IMG[k] || "";
        return src ? '<figure style="margin:0"><img alt="' + esc(p.imgAlt || plain(p.imgLabel || "") || String(k).replace(/_/g, " ")) + '" src="' + esc(src) + '">' + (p.imgLabel ? "<figcaption>" + p.imgLabel + "</figcaption>" : "") + "</figure>" : "";
      }).join("") + "</div>";
    }
    return '<div class="iv-kick">' + item.sec + '</div><h2 class="iv-title">' + p.t + '</h2><div class="iv-body" id="ivBody">' + body + "</div>" + figs +
      (p.x ? '<div class="iv-extra"><b>Beyond NCERT:</b> ' + p.x + "</div>" : "") +
      '<button class="iv-tap" id="ivTap">Tap to continue ' + IC.next + '</button><div class="iv-note" id="ivNote"></div>';
  }
  function preload(i) {
    for (var k = i; k < Math.min(S.cards.length, i + 3); k++) {
      var p = S.cards[k].p;
      if (p.img && typeof IMG !== "undefined") p.img.forEach(function (key) { var u = Array.isArray(IMG[key]) ? IMG[key][0] : IMG[key]; if (u) { var im = new Image(); im.src = u; } });
    }
  }
  function show(i, first) {
    if (DEMO && i >= 7) i = 0;
    if (i < 0 || i >= S.cards.length) { if (i >= S.cards.length) finish(); return; }
    var tok = ++S.token; stopClock();
    var item = S.cards[i]; S.i = i; S.ended = false; S.elapsed = 0; preload(i);
    var old = $(".iv-page", stage);
    var build = function () {
      if (tok !== S.token) return;
      stage.innerHTML = '<div class="iv-page iv-in">' + pageHTML(item) + "</div>"; stage.scrollTop = 0;
      var body = $("#ivBody", stage), total = plainLen(body);
      S.marks = $$("mark", body).filter(function (m) { return !m.closest(".hl-leg"); }).map(function (m) { return { el: m, at: textBefore(body, m) / total }; });
      S.figs = $("#ivFigs", stage);
      $("#ivWhere", ov).innerHTML = esc(S.ch.name) + " · " + item.sec + " · card " + (i + 1) + " of " + S.cards.length;
      $("#ivProg").style.width = ((i + 1) / S.cards.length * 100) + "%";
      if (!DEMO) { try { store("iv-pos-" + S.ch.id, item.p.id); } catch (e) {} }
      var rec = DEMO ? null : audioFor(S.ch.id, item.p.id);
      var words = (body.textContent || "").trim().split(/\s+/).length;
      S.hasAudio = !!rec;
      if (rec) { audio.src = rec.file; audio.playbackRate = S.rate; S.dur = rec.seconds || 0; $("#ivNote", stage).textContent = ""; audio.onloadedmetadata = function () { if (audio.duration) S.dur = audio.duration; }; audio.onerror = function () { S.hasAudio = false; S.dur = Math.max(6, words / 2.4); $("#ivNote", stage).textContent = "Voice file could not be loaded, so this card is timed."; }; audio.onended = function () { if (tok === S.token) S.ended = true; }; if (S.playing) audio.play().catch(function () { S.playing = false; syncPlay(); armTapStart(); }); }
      else { S.dur = DEMO ? Math.min(8, Math.max(5, words / 3.2)) : Math.max(6, words / 2.4); $("#ivNote", stage).textContent = DEMO ? "" : "No voice for this card yet. It is timed instead."; }
      S.t0 = performance.now(); syncPlay(); loop(tok);
    };
    if (old && !first && !RM.matches) { old.classList.remove("iv-in"); old.classList.add("iv-out"); setTimeout(build, 300); } else build();
  }
  function progress() {
    if (S.hasAudio) return S.dur ? Math.min(1, audio.currentTime / (audio.duration || S.dur)) : 0;
    return Math.min(1, S.elapsed / (S.dur * 1000));
  }
  function loop(tok) {
    var last = performance.now();
    (function step(now) {
      if (tok !== S.token) return;
      var dt = now - last; last = now;
      if (S.playing && !S.hasAudio) S.elapsed += dt * S.rate;
      var f = progress();
      S.marks.forEach(function (m) { if (f >= Math.max(0, m.at - 0.04) || S.ended) m.el.classList.add("on"); });
      var done = S.hasAudio ? S.ended : f >= 1;
      if (done && S.playing) { S.marks.forEach(function (m) { m.el.classList.add("on"); }); advance(tok); return; }
      S.raf = requestAnimationFrame(step);
    })(performance.now());
  }
  var advancing = false;
  function advance(tok) {
    if (advancing) return; advancing = true;
    var tapOn = !DEMO && $("#ivTapOpt", ov).checked, auto = DEMO || $("#ivAuto", ov).checked;
    if (!auto || tapOn) { var t = $("#ivTap", stage); if (t) { t.classList.add("show"); t.onclick = function () { advancing = false; show(S.i + 1); }; t.focus({ preventScroll: true }); } advancing = false; return; }
    setTimeout(function () { advancing = false; if (tok === S.token && S.playing) show(S.i + 1); }, 900);
  }
  function finish() {
    stopClock(); S.token++;
    stage.innerHTML = '<div class="iv-page iv-in"><div class="iv-kick">' + esc(S.ch.name) + '</div><h2 class="iv-title">That is the whole chapter</h2><div class="iv-body"><p>Well done. You can go back through any card, or switch to Read to revise with the full page.</p></div><button class="iv-tap show" id="ivDone">Back to the notes</button></div>';
    $("#ivDone").onclick = function () { exit(); };
  }
  function syncPlay() { $("#ivPlay", ov).innerHTML = S.playing ? IC.pause + " Pause" : IC.play + " Play"; }
  function secBounds(dir) {
    var cur = S.cards[S.i].sec, j = S.i;
    if (dir > 0) { while (j < S.cards.length && S.cards[j].sec === cur) j++; return j; }
    var start = S.i; while (start > 0 && S.cards[start - 1].sec === cur) start--;
    if (S.i > start) return start;
    if (start === 0) return 0;
    var prevSec = S.cards[start - 1].sec; j = start - 1; while (j > 0 && S.cards[j - 1].sec === prevSec) j--; return j;
  }
  ov.addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"); if (!b) return; var a = b.dataset.a;
    advancing = false;
    if (a === "exit") exit();
    else if (a === "read") { var id = S.cards[S.i].p.id; exit(); if (window.go) setTimeout(function () { window.go(id); }, 60); }
    else if (a === "next") show(S.i + 1);
    else if (a === "prev") show(Math.max(0, S.i - 1));
    else if (a === "secnext") show(secBounds(1));
    else if (a === "secprev") show(secBounds(-1));
    else if (a === "play") { S.playing = !S.playing; if (S.hasAudio) { S.playing ? audio.play().catch(function () {}) : audio.pause(); } syncPlay(); if (S.playing && (S.hasAudio ? S.ended : progress() >= 1)) advance(S.token); }
    else if (a === "speed") { var r = [1, 1.25, 1.5, 0.85]; S.rate = r[(r.indexOf(S.rate) + 1) % r.length]; audio.playbackRate = S.rate; b.textContent = S.rate + "×"; }
  });
  $("#ivTapOpt", ov).addEventListener("change", function (e) { store("iv-tap", e.target.checked ? "1" : "0"); });
  $("#ivAuto", ov).addEventListener("change", function (e) { store("iv-auto", e.target.checked ? "1" : "0"); });
  document.addEventListener("keydown", function (e) {
    if (!ov.classList.contains("open")) { if (e.key === "Escape" && chooser.classList.contains("open")) closeChooser(); return; }
    if (e.target.matches && e.target.matches("input,textarea")) return;
    if (e.key === "Escape") exit();
    else if (e.key === "ArrowRight") show(S.i + 1);
    else if (e.key === "ArrowLeft") show(Math.max(0, S.i - 1));
    else if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); $("#ivPlay", ov).click(); }
  });
  window.addEventListener("hashchange", refreshPill);
  setInterval(refreshPill, 1500);
  window.UVEAInteractive = { start: start, exit: exit };
  window.UVEAInteractiveDemo = function () { if (!DEMO) return; var c = chapterById("bc") || chapters()[0]; if (c) start(0, c); };
})();
