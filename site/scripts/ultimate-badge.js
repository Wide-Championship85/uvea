/* UVEA Ultimate badge: adds a small gem badge to the top bar of every page.
   Click: the badge grows to fill the screen, then UVEA Ultimate opens and plays its opening animation. */
(function () {
  if (/ultimate\.html/.test(location.pathname) || document.getElementById('uvUltBadge')) return;
  var css = '.uvub{--g:#ffd45a;position:relative;display:inline-flex;align-items:center;gap:10px;flex:none;min-height:44px;padding:0 20px 0 5px;border:0;border-radius:999px;cursor:pointer;text-decoration:none;color:#fff6d6;font:700 15.5px/1 "Bricolage Grotesque",Inter,sans-serif;letter-spacing:.03em;background:linear-gradient(180deg,#232091,#12104a) padding-box,linear-gradient(120deg,#9a6410,#ffd45a 25%,#fff6b8 50%,#e2a92b 75%,#9a6410) border-box;border:1.5px solid transparent;box-shadow:0 10px 22px -12px #16144a,0 0 0 0 #ffd45a55,inset 0 1px 0 #ffffff26;overflow:visible;isolation:isolate;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s;white-space:nowrap;vertical-align:middle;animation:uvubh 6s ease-in-out infinite}'
    + '@keyframes uvubh{0%,70%,100%{box-shadow:0 10px 22px -12px #16144a,0 0 0 0 #ffd45a00,inset 0 1px 0 #ffffff26}85%{box-shadow:0 10px 22px -12px #16144a,0 0 0 7px #ffd45a30,inset 0 1px 0 #ffffff26}}'
    + '.uvub:hover{transform:translateY(-2px);box-shadow:0 12px 24px -10px #16144a,0 0 0 4px #ffd45a44}.uvub:focus-visible{outline:3px solid #ffd45a;outline-offset:3px}.uvub:active{transform:scale(.96)}'
    + '.uvub svg{width:34px;height:34px;padding:5px;border-radius:50%;flex:none;background:radial-gradient(circle at 35% 30%,#3a36c9,#0f0e3d 75%);box-shadow:0 0 0 1.5px #e2b93b,0 3px 6px #0007}.uvub .t{background:linear-gradient(100deg,#e2a92b,#fff6b8 45%,#ffd45a 60%,#e2a92b);-webkit-background-clip:text;background-clip:text;color:transparent}'
    + '.uvub:after{content:"";position:absolute;top:2px;bottom:2px;left:-40%;width:26%;border-radius:999px;background:linear-gradient(100deg,transparent,#ffffff55,transparent);transform:skewX(-20deg);animation:uvubs 5s ease-in-out infinite;pointer-events:none;z-index:-1}'
    + '.uvub .sp{position:absolute;top:-7px;right:10px;width:13px;height:13px;color:#ffe9a3;animation:uvubt 3.2s ease-in-out infinite;pointer-events:none}@keyframes uvubt{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:1;transform:scale(1) rotate(45deg)}}'
    + '@keyframes uvubs{0%,55%{left:-40%}85%,100%{left:130%}}'
    + '.uvub .lq{stroke-dasharray:100 101;animation:uvubl 5s ease-in-out infinite}@keyframes uvubl{0%{stroke-dashoffset:100}40%,58%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}'
    + '@media(max-width:560px){.uvub{padding:0 4px;gap:0;min-height:40px}.uvub svg{width:30px;height:30px}.uvub .t{display:none}.uvub .sp{display:none}}'
    + '@media(max-width:560px){.hbar{gap:6px!important;padding-inline:12px!important}.header-actions{gap:5px!important}.header-actions .abtn{padding:8px 8px!important;font-size:13px!important;gap:4px!important}.header-actions .abtn svg{display:none}.site-nav{flex-wrap:wrap;row-gap:6px}.site-nav .uvub{margin-left:auto}}'
    + '#uvubGrow{position:fixed;z-index:2147483000;display:grid;place-items:center;background:radial-gradient(circle at 50% 55%,#2a2780 0,#16144a 45%,#0a0925 100%);overflow:hidden;pointer-events:all}'
    + '#uvubGrow svg{width:min(34vmin,220px);height:auto;opacity:0}#uvubGrow .lq{stroke-dasharray:100 101;animation:uvubl 5s ease-in-out infinite}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var gem = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2l12.5 7.2v14.6L16 31 3.5 23.8V9.2z" fill="#4a46e8"/><path d="M16 16 16 2 28.5 9.2zM16 16l12.5-6.8v14.6z" fill="#3a36c9"/><path d="M16 16v15L3.5 23.8zM16 16 3.5 23.8V9.2z" fill="#2a26a6"/><path d="M16 2l12.5 7.2v14.6L16 31 3.5 23.8V9.2z" fill="none" stroke="#ffe14d" stroke-width="1.6" stroke-linejoin="round"/><path d="M10.5 10v7.5a5.5 5.5 0 0 0 11 0V10" fill="none" stroke="#16144a" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/><path class="lq" pathLength="100" d="M10.5 10v7.5a5.5 5.5 0 0 0 11 0V10" fill="none" stroke="#2de2c3" stroke-width="3.2"/></svg>';
  var b = document.createElement('a');
  b.id = 'uvUltBadge'; b.className = 'uvub'; b.href = 'ultimate.html?intro=1';
  b.setAttribute('aria-label', 'Open UVEA Ultimate'); b.title = 'UVEA Ultimate';
  b.innerHTML = gem + '<span class="t">Ultimate</span><svg class="sp" viewBox="0 0 24 24" aria-hidden="true" style="width:13px;height:13px;padding:0;background:none;box-shadow:none;border-radius:0"><path fill="currentColor" d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>';

  var P = {
    'index': ['.header-actions', 'prepend'],
    'highlights': ['header .hbar', '#sndBtn'],
    'concept-search': ['.topbar', '.top-link'],
    'memory-book': ['nav.top', 'a.home'],
    'contact': ['.site-nav', 'append'], 'privacy-policy': ['.site-nav', 'append']
  };
  var name = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
  var rule = P[name] || ['header', 'append'];

  function place() {
    var host = document.querySelector(rule[0]); if (!host) return false;
    if (rule[1] === 'prepend') host.insertBefore(b, host.firstChild);
    else if (rule[1] === 'append') host.appendChild(b);
    else { var a = host.querySelector(rule[1]); if (a && a.parentNode === host) host.insertBefore(b, a); else host.appendChild(b); }
    return true;
  }
  function openFrom(origin, url) {
    if (document.getElementById('uvubGrow')) return;
    var r = origin.getBoundingClientRect(), o = document.createElement('div');
    o.id = 'uvubGrow'; o.innerHTML = gem;
    o.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;border-radius:999px';
    document.body.appendChild(o);
    var g = o.querySelector('svg'), done = false;
    var nav = function () { if (done) return; done = true; try { sessionStorage.removeItem('uvea-ultimate-intro'); } catch (_) {} location.href = url; };
    if (!o.animate) { nav(); return; }
    o.animate([{ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '999px' },
               { left: 0, top: 0, width: '100vw', height: '100vh', borderRadius: '0px' }],
              { duration: 650, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' });
    g.animate([{ opacity: 1, transform: 'scale(.12)' }, { opacity: 1, transform: 'scale(1)' }],
              { duration: 650, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' }).onfinish = function () { setTimeout(nav, 120); };
    setTimeout(nav, 1500);
  }
  function go() {
    if (!place()) return;
    b.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault(); openFrom(b, b.href);
    });
    var card = document.getElementById('ultimate'), mark = card && card.querySelector('.ultimate-mini-brand');
    if (card && mark) {
      mark.innerHTML = gem;
      var cardUrl = new URL('ultimate.html?intro=1', location.href).href;
      card.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || e.target.closest('button')) return;
        e.preventDefault(); openFrom(mark, cardUrl);
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('pageshow', function (e) { if (e.persisted) { var o = document.getElementById('uvubGrow'); if (o) o.remove(); } });
})();
