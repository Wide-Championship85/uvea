/* UVEA zoom viewer (same behaviour as the zoom on the chapter pages).
   UVZoom.open(src): tap or click toggles 150%, wheel / pinch / + - keys zoom (up to the image's sharpness, max 8x),
   drag to move, Reset button, Esc or click on the backdrop closes. */
(function () {
  var css = '#uvz{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;background:rgba(10,9,37,.78);backdrop-filter:blur(10px) saturate(.9);-webkit-backdrop-filter:blur(10px) saturate(.9)}'
    + '#uvz.open{display:flex;animation:uvzin .25s ease-out}@keyframes uvzin{from{opacity:0}}'
    + '#uvz img{max-width:94vw;max-height:84vh;margin:auto;border-radius:10px;background:#fff;box-shadow:0 30px 60px -20px #000a;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-user-drag:none;transform-origin:center center;cursor:zoom-in}'
    + '#uvz .x{position:fixed;top:calc(env(safe-area-inset-top,0px) + 16px);right:16px;width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:#16144a;font:600 24px/1 Inter,sans-serif;cursor:pointer;box-shadow:0 8px 20px -8px #000a}'
    + '#uvz .tb{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 18px);display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:99px;background:#fff;box-shadow:0 12px 30px -10px #000a;font:600 14px Inter,sans-serif;color:#16144a}'
    + '#uvz .tb button{border:0;background:transparent;border-radius:99px;min-width:38px;height:36px;padding:0 10px;font:600 18px/1 Inter,sans-serif;cursor:pointer;color:inherit}'
    + '#uvz .tb button.rs{font-size:13px}#uvz .tb button:hover{background:#eef0fb}#uvz .tb .lz{min-width:48px;text-align:center;color:#565a7c;font-size:13px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var lb = document.createElement('div'); lb.id = 'uvz'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Zoomed figure');
  lb.innerHTML = '<button class="x" aria-label="Close">×</button><img alt="Enlarged figure" draggable="false"><div class="tb" role="toolbar" aria-label="Zoom"><button type="button" data-z="out" aria-label="Zoom out">−</button><span class="lz">100%</span><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" class="rs" data-z="reset">Reset</button></div>';
  document.addEventListener('DOMContentLoaded', init); if (document.readyState !== 'loading') init();
  var ready = false;
  function init() {
    if (ready) return; ready = true; document.body.appendChild(lb);
    var im = lb.querySelector('img'), zl = lb.querySelector('.lz');
    var s = 1, x = 0, y = 0, MAX = 8, ptr = new Map(), pinch = null, pan = null, moved = false;
    function clamp() { if (s <= 1) { s = 1; x = 0; y = 0; return; } var mx = im.offsetWidth * s / 2, my = im.offsetHeight * s / 2; x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); }
    function ap(mode) { clamp(); im.style.transition = mode == 'smooth' ? 'transform .38s cubic-bezier(.22,.7,.2,1)' : mode == 'wheel' ? 'transform .18s ease-out' : 'none'; im.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')'; im.style.cursor = s > 1 ? 'grab' : 'zoom-in'; zl.textContent = Math.round(s * 100) + '%'; }
    function zoomAt(ns, cx, cy, mode) {
      var cap = Math.max(1.5, Math.min(MAX, im.naturalWidth / Math.max(1, im.offsetWidth), im.naturalHeight / Math.max(1, im.offsetHeight)));
      ns = Math.max(1, Math.min(cap, ns));
      var r = im.getBoundingClientRect(), lcx = r.left + r.width / 2 - x, lcy = r.top + r.height / 2 - y, qx = (cx - lcx - x) / s, qy = (cy - lcy - y) / s;
      s = ns; x = cx - lcx - qx * s; y = cy - lcy - qy * s; ap(mode);
    }
    function reset(instant) { s = 1; x = 0; y = 0; ap(instant === true ? '' : 'smooth'); }
    var mid = function () { return { x: innerWidth / 2, y: innerHeight / 2 }; };
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    window.UVZoom = { open: function (src, alt) { im.alt = alt || 'Enlarged figure'; im.src = src; reset(true); lb.classList.add('open'); document.body.style.overflow = 'hidden'; lb.querySelector('.x').focus(); }, close: close };
    im.addEventListener('load', function () { reset(true); });
    lb.addEventListener('wheel', function (e) { if (!lb.classList.contains('open')) return; e.preventDefault(); zoomAt(s * Math.exp(-e.deltaY * (e.ctrlKey ? .006 : .0009)), e.clientX, e.clientY, 'wheel'); }, { passive: false });
    im.addEventListener('pointerdown', function (e) {
      moved = false; im.setPointerCapture && im.setPointerCapture(e.pointerId);
      ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
      if (ptr.size == 2) { var a = Array.from(ptr.values()); pinch = { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), s: s }; pan = null; }
      else if (ptr.size == 1) pan = { x: e.clientX, y: e.clientY, ox: x, oy: y };
    });
    im.addEventListener('pointermove', function (e) {
      var p = ptr.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY;
      if (Math.hypot(p.x - p.sx, p.y - p.sy) > 5) moved = true;
      if (ptr.size == 2 && pinch) { var a = Array.from(ptr.values()), d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); zoomAt(pinch.s * d / pinch.d, (a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2); moved = true; }
      else if (ptr.size == 1 && pan && s > 1) { x = pan.ox + (e.clientX - pan.x); y = pan.oy + (e.clientY - pan.y); im.style.cursor = 'grabbing'; ap(); }
    });
    function up(e) {
      var p = ptr.get(e.pointerId); ptr.delete(e.pointerId); if (ptr.size < 2) pinch = null;
      if (ptr.size == 1) { var q = Array.from(ptr.values())[0]; pan = { x: q.x, y: q.y, ox: x, oy: y }; } else if (!ptr.size) pan = null;
      if (p && !moved && e.type == 'pointerup') { if (s > 1) reset(); else zoomAt(1.5, e.clientX, e.clientY, 'smooth'); }
      im.style.cursor = s > 1 ? 'grab' : 'zoom-in';
    }
    im.addEventListener('pointerup', up); im.addEventListener('pointercancel', up);
    lb.addEventListener('click', function (e) { if (moved && e.target === lb) { moved = false; return; } if (e.target === lb || e.target.closest('.x')) close(); });
    lb.querySelector('.tb').addEventListener('click', function (e) { var b = e.target.closest('[data-z]'); if (!b) return; e.stopPropagation(); var m = mid(), k = b.dataset.z; if (k == 'in') zoomAt(s * 1.15, m.x, m.y, 'smooth'); else if (k == 'out') zoomAt(s / 1.15, m.x, m.y, 'smooth'); else reset(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return; var m = mid();
      if (e.key == 'Escape') close(); else if (e.key == '+' || e.key == '=') zoomAt(s * 1.15, m.x, m.y, 'smooth'); else if (e.key == '-' || e.key == '_') zoomAt(s / 1.15, m.x, m.y, 'smooth'); else if (e.key == '0') reset();
    });
  }
})();
