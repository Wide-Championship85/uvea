/* UVEA Ultimate: concept book reader.
   UVBook.open(root, opts)  opts = {title, sub, color, tint, concepts:[{id,title,items:[{key,label,html}], qs:[...]}],
   mode:'concept'|'chapter', start:conceptId, onConcept(id)}
   Items are paginated by measuring them in a hidden page of the same width. Two pages per spread on desktop,
   one stacked sheet per page on phones. Questions are real PYQs only; state is kept per question key. */
(function(){
'use strict';
var CSS='\
.uvb{--pw:min(500px,calc((min(100vw,1180px) - 330px)/2));--ph:min(640px,calc(100vh - 190px));position:relative;margin:0 auto;max-width:1400px;user-select:text}\
.uvb-wrap{display:grid;grid-template-columns:240px minmax(0,1fr);gap:26px;align-items:start}\
.uvb-side{height:var(--ph);overflow:auto;background:#fffdf7;border:1px solid #e8e1c8;border-radius:12px;padding:14px 8px 14px 14px;box-shadow:0 18px 34px -26px #16144a99;scrollbar-width:thin;scrollbar-color:#d9cfae transparent}\
.uvb-side h4{margin:0 6px 10px 4px;padding-bottom:8px;border-bottom:1.5px solid #e2b93b;font:700 12px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#7a6a3a}\
.uvb-side button{position:relative;display:flex;gap:8px;align-items:baseline;justify-content:space-between;width:100%;min-height:34px;padding:5px 8px 5px 12px;border:0;border-radius:6px;background:none;text-align:left;cursor:pointer;font:500 14px/1.3 "Source Serif 4",Georgia,serif;color:#2a2a3c;transition:background .2s,color .2s}\
.uvb-side button span{flex:none;font:600 11.5px Inter,sans-serif;color:#a39a78}\
.uvb-side button:hover{background:#f6efd6}\
.uvb-side button.cc{margin-top:10px;font:700 14.5px/1.3 "Source Serif 4",Georgia,serif;color:var(--bc)}\
.uvb-side button.sub{padding-left:22px;color:#4a4a60}\
.uvb-side button[aria-current=true]{background:#f6efd6;color:#16144a;font-weight:700}\
.uvb-side button[aria-current=true]:before{content:"";position:absolute;left:0;top:6px;bottom:6px;width:3px;border-radius:2px;background:#e2b93b}\
.uvb-side button[aria-current=true] span{color:#7a6a3a}\
@media (max-width:1000px){.uvb{--pw:min(500px,calc((100vw - 40px)/2))}.uvb-wrap{display:block}.uvb-side{display:none}}\
.uvb *{box-sizing:border-box}\
.uvb-stage{position:relative;width:calc(var(--pw)*2);height:var(--ph);margin:0 auto;perspective:2400px;transition:transform .5s cubic-bezier(.2,.8,.2,1)}\
.uvb-stage.closed{transform:translateX(calc(var(--pw)*-.5))}.uvb-stage .uvb-pg.l{transition:opacity .5s .5s}.uvb-stage.closed .uvb-pg.l{opacity:0;transition:none}.uvb-stage.closed .uvb-pg.r{opacity:0}\
.uvb-book{position:absolute;inset:0;display:flex}.uvb-stage.closed:after{display:none}.uvb-stage:after{content:"";position:absolute;left:3%;right:3%;bottom:-6px;height:22px;border-radius:50%;background:#16144a33;filter:blur(14px);z-index:-1}\
.uvb-pg{position:relative;width:var(--pw);height:var(--ph);overflow:hidden;background:#fbf6e6;color:#2a2a3c;font:400 17px/1.55 "Crimson Text","Source Serif 4",Georgia,serif}\
.uvb-pg{background:linear-gradient(180deg,#fdf9ec,#f9f2dc)}\
.uvb-pg.l{border-radius:8px 0 0 8px;box-shadow:inset -26px 0 28px -22px #0004,inset 0 0 0 1px #e6dcc0,-3px 3px 0 -1px #f1e8cc,-3px 3px 0 0 #d9cfae,-6px 6px 0 -1px #ece2c3,-6px 6px 0 0 #d2c7a4}\
.uvb-pg.r{border-radius:0 8px 8px 0;box-shadow:inset 26px 0 28px -22px #0004,inset 0 0 0 1px #e6dcc0,3px 3px 0 -1px #f1e8cc,3px 3px 0 0 #d9cfae,6px 6px 0 -1px #ece2c3,6px 6px 0 0 #d2c7a4}\
.uvb-pg.r:after{content:"";position:absolute;right:62px;top:-2px;width:14px;height:54px;background:linear-gradient(#c2182f,#9d1226);clip-path:polygon(0 0,100% 0,100% 100%,50% 82%,0 100%);box-shadow:0 4px 6px #0004;z-index:2}\
.uvb-pg:before{content:"";position:absolute;top:0;bottom:0;width:1px;background:#e3a3a355}\
.uvb-pg.l:before{left:34px}.uvb-pg.r:before{right:34px}\
.uvb-in{position:absolute;inset:26px 46px 40px 52px;overflow:hidden}\
.uvb-pg.r .uvb-in{inset:26px 52px 40px 46px}\
.uvb-in.scroll{overflow:auto}\
.uvb-no{position:absolute;bottom:12px;font:600 12px Inter,sans-serif;color:#8a8470}.uvb-pg.l .uvb-no{left:52px}.uvb-pg.r .uvb-no{right:52px}\
.uvb-pg .blank{position:absolute;inset:0;display:grid;place-items:center;color:#b9b196;font:italic 15px "Crimson Text",serif}\
.uvb-i{margin:0 0 14px}\
.uvb-i h3{margin:0 0 4px;font:700 25px/1.15 Caveat,"Comic Relief","Bricolage Grotesque",cursive;color:var(--bc,#1d2a8a)}\
.uvb-i .body{font-size:17px;line-height:1.52;overflow-wrap:anywhere}\
.uvb-i .body p{margin:0 0 6px}.uvb-i .body ul,.uvb-i .body ol{margin:0 0 6px;padding-left:20px}.uvb-i .body li{margin:2px 0}\
.uvb-i .body mark.m1{font-family:Caveat,cursive;font-size:1.18em;font-weight:700}\
.uvb-i table{border-collapse:collapse;margin:4px 0 8px;font-size:14.5px;max-width:100%}.uvb-i td,.uvb-i th{border:1px solid #d9d0b4;padding:3px 7px;text-align:left;vertical-align:top}.uvb-i th{background:#f2ead0}\
.uvb-i pre{max-width:100%;overflow:auto;font-size:13px}\
.uvb-i figure{margin:6px 0 4px;text-align:center}.uvb-i figure a{display:inline-block;position:relative;padding:6px;background:#fff;border:1px solid #e1d8bd;box-shadow:0 4px 10px -6px #0006;transform:rotate(-.6deg)}\
.uvb-i figure a:before{content:"";position:absolute;top:-9px;left:50%;width:62px;height:17px;margin-left:-31px;background:#ffe14d99;transform:rotate(-2deg)}\
.uvb-i figure img{display:block;max-width:100%;max-height:230px;width:auto;height:auto;object-fit:contain}\
.uvb-i figure a{cursor:zoom-in}\
.uvb-zh{display:none;position:absolute;right:8px;bottom:8px;align-items:center;gap:6px;padding:5px 10px 5px 8px;border-radius:999px;background:#16144aee;color:#ffe9a3;font:600 12px Inter,sans-serif;box-shadow:0 6px 14px -6px #000a;pointer-events:none}\
.uvb-i figure.zm .uvb-zh{display:inline-flex}\
.uvb-zh svg{width:16px;height:16px;animation:uvbnudge 1.1s ease-in-out infinite}\
@keyframes uvbnudge{0%,100%{transform:translate(-3px,3px)}50%{transform:translate(2px,-2px)}}\
.uvb-i figure.zm a:hover .uvb-zh{background:#1b1894}\
.uvb-hd{font:800 34px/1.05 "Bricolage Grotesque",sans-serif;letter-spacing:-.03em;color:var(--bc);margin:6px 0 8px}\
.uvb-sub{font:500 14px Inter,sans-serif;color:#6c6850;margin:0 0 14px}\
.uvb-toc{list-style:none;margin:0;padding:0}\
.uvb-toc li{margin:0}\
.uvb-toc button{display:flex;align-items:baseline;gap:8px;width:100%;min-height:34px;padding:3px 0;border:0;background:none;text-align:left;cursor:pointer;font:600 17px/1.25 "Crimson Text",serif;color:#2a2a3c}\
.uvb-toc button:hover{color:var(--bc)}\
.uvb-toc button i{flex:1;border-bottom:1.5px dotted #b9b196;transform:translateY(-4px);min-width:12px}\
.uvb-toc button span{font:600 13px Inter,sans-serif;color:#8a8470}\
.uvb-toc .cap{margin:10px 0 2px;font:700 22px Caveat,cursive;color:var(--bc)}\
.uvb-div{display:grid;place-content:center;height:100%;text-align:center}\
.uvb-div small{font:600 13px Inter,sans-serif;color:#8a8470}\
.uvb-div h2{margin:8px 0;font:800 36px/1.08 "Bricolage Grotesque",sans-serif;letter-spacing:-.03em;color:var(--bc)}\
.uvb-q .lab{display:inline-block;margin:0 0 6px;padding:2px 9px;border-radius:999px;background:#fdecef;color:#c2182f;font:700 12px Inter,sans-serif}\
.uvb-q .stem{margin:0 0 8px;font-size:17px}.uvb-q .hint{margin:0 0 4px;font:13.5px Inter,sans-serif;color:#6c6850}\
.uvb-q .opts{display:grid;gap:5px}\
.uvb-q .opt{display:flex;gap:9px;align-items:flex-start;width:100%;min-height:36px;padding:5px 10px;border:1.4px solid #d9d0b4;border-radius:9px;background:#fffdf4;cursor:pointer;text-align:left;font:400 16px/1.35 "Crimson Text",serif}\
.uvb-q .opt b{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;border:1.4px solid #1d2a8a;color:#1d2a8a;font:700 12px Inter,sans-serif}\
.uvb-q .opt:hover:not([disabled]){border-color:#1d2a8a}\
.uvb-q .opt.sel{border-color:#1d2a8a;background:#eceafd}\
.uvb-q .opt.ok{border-color:#1f7a4d;background:#e7f6ee}.uvb-q .opt.ok b{background:#1f7a4d;border-color:#1f7a4d;color:#fff}\
.uvb-q .opt.no{border-color:#c2182f;background:#fdecef}.uvb-q .opt.no b{background:#c2182f;border-color:#c2182f;color:#fff}\
.uvb-q .opt.miss{border-style:dashed;border-color:#1f7a4d}\
.uvb-q .opt[disabled]{cursor:default}\
.uvb-q .chk{margin-top:6px;min-height:36px;padding:0 14px;border:0;border-radius:9px;background:#1b1894;color:#fff;font:600 13.5px Inter,sans-serif;cursor:pointer}\
.uvb-q input.int{width:84px;min-height:38px;padding:0 10px;border:1.4px solid #1b1894;border-radius:8px;font:600 17px Inter,sans-serif;margin-right:6px}\
.uvb-q .res{margin:8px 0 2px;font:700 14px Inter,sans-serif;visibility:hidden}.uvb-q .res.g{color:#1f7a4d}.uvb-q .res.r{color:#c2182f}\
.uvb-q .sol{font-size:15.5px;line-height:1.45;color:#34344a;visibility:hidden}.uvb-q.done .res,.uvb-q.done .sol{visibility:visible}\
.uvb-q .src{margin:6px 0 0;font:12.5px Inter,sans-serif;color:#6c6850}\
.uvb-bey{border-left:4px solid #d6a600;background:#fff7cf80;padding:6px 10px;border-radius:0 8px 8px 0}\
.uvb-bey .cred{margin:6px 0 0;font:12.5px Inter,sans-serif;color:#6c6850}\
.uvb-emp{padding:12px;border:1.5px dashed #cfc7a8;border-radius:10px;color:#6c6850;font:italic 16px/1.4 "Crimson Text",serif}\
.uvb-meas{position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none}\
.uvb-bar{display:flex;align-items:center;justify-content:center;gap:12px;margin:18px 0 0;font:600 14px Inter,sans-serif;flex-wrap:wrap}\
.uvb-bar button{min-height:44px;padding:0 18px;border:1px solid #e3e6f3;border-radius:12px;background:#fff;color:#16144a;cursor:pointer;font:600 14px Inter,sans-serif}\
.uvb-bar button.p{background:#1b1894;color:#fff;border-color:#1b1894}.uvb-bar button[disabled]{opacity:.35;cursor:default}\
.uvb-bar span{min-width:96px;text-align:center;color:#565a7c}\
.uvb-leaf{position:absolute;top:0;width:var(--pw);height:var(--ph);transform-style:preserve-3d;z-index:5}\
.uvb-leaf.n{left:var(--pw);transform-origin:left center}.uvb-leaf.p{left:0;transform-origin:right center}\
.uvb-leaf .f,.uvb-leaf .b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}\
.uvb-leaf .b{transform:rotateY(180deg)}\
.uvb-cover{position:absolute;top:0;left:var(--pw);width:var(--pw);height:var(--ph);transform-origin:left center;transform-style:preserve-3d;z-index:8;cursor:pointer;transition:transform .7s cubic-bezier(.5,0,.2,1)}\
.uvb-cover.open{transform:rotateY(-180deg)}\
.uvb-cover .f,.uvb-cover .b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:0 12px 12px 0}\
.uvb-cover .f{background:radial-gradient(120% 90% at 30% 10%,#2b2896 0,#1a1766 45%,#0f0e3d 100%);box-shadow:inset 14px 0 18px -10px #000a,inset -2px 0 0 #ffffff14,inset 0 0 0 1px #0006;display:grid;place-content:center;justify-items:center;text-align:center;padding:44px 34px;color:#ffe9a3;overflow:hidden}\
.uvb-cover .f:before{content:"";position:absolute;inset:18px 18px 18px 26px;border:1.5px solid #e2b93b;border-radius:3px;box-shadow:inset 0 0 0 5px #0f0e3d,inset 0 0 0 6px #e2b93b66}\
.uvb-cover .f:after{content:"";position:absolute;left:0;top:0;bottom:0;width:14px;background:linear-gradient(90deg,#0008,#0000 70%)}\
.uvb-cover .f svg{width:84px;height:84px;margin-bottom:20px;filter:drop-shadow(0 6px 10px #0008)}\
.uvb-cover .f h2{margin:0;font:700 clamp(24px,3vw,34px)/1.18 "Source Serif 4",Georgia,serif;letter-spacing:.01em;color:transparent;background:linear-gradient(100deg,#c79a1f 0%,#fff0b8 35%,#d9a928 55%,#fff0b8 80%,#c79a1f 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;animation:uvbfoil 3.4s ease-in-out infinite}\
@keyframes uvbfoil{50%{background-position:100% 0}}\
.uvb-cover .f hr{width:64px;height:1.5px;margin:18px 0 14px;border:0;background:linear-gradient(90deg,#0000,#e2b93b,#0000)}\
.uvb-cover .f p{margin:0;font:500 12.5px/1.5 Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#d9c783}\
.uvb-cover .f em{margin-top:26px;font:600 12.5px Inter,sans-serif;font-style:normal;color:#ffe14d;border:1px solid #e2b93b88;border-radius:999px;padding:7px 16px;animation:uvbp 1.8s ease-in-out infinite}\
@keyframes uvbp{50%{opacity:.55}}\
.uvb-cover .b{transform:rotateY(180deg);background:#f1ead2;border-radius:12px 0 0 12px;box-shadow:inset -14px 0 18px -12px #0004}\
.uvb-shelf{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:14px 0 0}\
.uvb-shelf button{min-height:36px;padding:0 12px;border:1px solid #e3e6f3;border-radius:999px;background:#fff;cursor:pointer;font:600 12.5px Inter,sans-serif;color:#565a7c}\
.uvb-shelf button[aria-current=true]{background:var(--bc);border-color:var(--bc);color:#fff}\
.uvb.phone .uvb-stage{width:100%;height:auto;perspective:none;transform:none!important}\
.uvb.phone .uvb-book{position:static;display:block;filter:none}\
.uvb.phone .uvb-pg{width:auto;height:auto;min-height:0;margin:0 0 14px;border-radius:10px;box-shadow:0 10px 22px -16px #16144a66,inset 0 0 0 1px #e6dcc0;padding:20px 18px 34px 40px;font-size:17px}\
.uvb.phone .uvb-pg:before{left:26px;right:auto}\
.uvb.phone .uvb-in,.uvb.phone .uvb-pg.r .uvb-in{position:static;overflow:visible}\
.uvb.phone .uvb-no{position:absolute;right:14px;left:auto!important}\
.uvb.phone .uvb-cover,.uvb.phone .uvb-bar .pg,.uvb.phone .uvb-side{display:none}.uvb.phone .uvb-wrap{display:block}\
.uvb.phone .uvb-bar button.nv{display:none}\
.uvb.phone .uvb-phonehead{display:block}\
.uvb-phonehead{display:none;margin:0 0 14px;padding:22px 20px;border-radius:12px;background:linear-gradient(135deg,#242099,#16144a);color:#ffe9a3}\
.uvb-phonehead h2{margin:0;font:800 26px/1.1 "Bricolage Grotesque",sans-serif}.uvb-phonehead p{margin:8px 0 0;font:600 13px Inter,sans-serif;color:#cdbf8a}\
@media (prefers-reduced-motion:reduce){.uvb-cover{transition-duration:.01s}.uvb-stage{transition-duration:.01s}}';
var GEM='<svg viewBox="0 0 280 240" aria-hidden="true"><defs><linearGradient id="uvg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset="1" stop-color="#e2b93b"/></linearGradient><linearGradient id="uvg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b93b"/><stop offset="1" stop-color="#9a6f0b"/></linearGradient></defs><path d="M70 30h140l60 70-130 120L10 100z" fill="url(#uvg1)"/><path d="M10 100h260L140 220z" fill="url(#uvg2)"/><path d="M10 100l60-70 40 70M270 100l-60-70-40 70M110 100l30 120 30-120" fill="none" stroke="#0f0e3d" stroke-opacity=".55" stroke-width="4" stroke-linejoin="round"/></svg>';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function injectCss(){if(document.getElementById('uvb-css'))return;var s=document.createElement('style');s.id='uvb-css';s.textContent=CSS;document.head.appendChild(s)}
var L='ABCD';

function open(root,o){
 injectCss();
 var S={ans:{},pages:[],spread:0,cur:o.start||o.concepts[0].id,coverShown:false,busy:false};
 var byKey={};
 o.concepts.forEach(function(c){(c.qs||[]).forEach(function(q,i){byKey[c.id+'#q'+i]={q:q,c:c.id,n:i}})});

 /* ---- item html ---- */
 function qHtml(it){var b=byKey[it.key],q=b.q,d=S.ans[it.key]||{sel:[],checked:false},h='<div class="uvb-i uvb-q '+(d.checked?'done':'')+'" data-k="'+it.key+'"><span class="lab">'+esc(q.t)+'</span>'+(q.hint?'<p class="hint">'+q.hint+'</p>':'')+'<p class="stem">'+q.q+'</p>';
  if(q.type==='int'){h+='<input class="int" type="number" min="0" max="9" inputmode="numeric" aria-label="Your answer" value="'+(d.val==null?'':esc(d.val))+'" '+(d.checked?'disabled':'')+'><button class="chk" data-act="int" '+(d.checked?'disabled':'')+'>Check</button>'}
  else{h+='<div class="opts">'+q.o.map(function(o2,j){var cl='opt';if(d.checked){var ok=q.a.indexOf(j)>-1,s=d.sel.indexOf(j)>-1;cl+=ok&&s?' ok':s?' no':ok?' miss':''}else if(d.sel.indexOf(j)>-1)cl+=' sel';return'<button class="'+cl+'" data-j="'+j+'" aria-pressed="'+(d.sel.indexOf(j)>-1)+'" '+(d.checked?'disabled':'')+'><b>'+L[j]+'</b><span>'+o2+'</span></button>'}).join('')+'</div>';
   if(q.type==='multi'&&!d.checked)h+='<button class="chk" data-act="multi">Check my answer</button>'}
  var a=q.type==='int'?q.a:q.a.map(function(j){return L[j]}).join(', ');
  h+='<p class="res '+(d.right?'g':'r')+'">'+(d.right?'Correct ✓':'Not quite ✗')+' · Answer: '+a+'</p><div class="sol">'+q.s+'</div>';
  if(q.src)h+='<p class="src">Source: <a href="'+esc(q.src[1])+'" target="_blank" rel="noopener">'+esc(q.src[0])+'</a></p>';
  return h+'</div>'}
 function itemHtml(it){return it.q?qHtml(it):it.html}

 /* ---- build flat item list ---- */
 function flat(){var out=[];
  o.concepts.forEach(function(c){
   if(o.mode==='chapter')out.push({key:c.id+'#div',cid:c.id,div:true,html:'<div class="uvb-div"><small>Concept</small><h2>'+esc(c.title)+'</h2><small>'+c.items.length+' parts</small></div>',alone:true,toc:{label:c.title,lvl:0}});
   c.items.forEach(function(it,i){var x={key:c.id+'#'+i,cid:c.id,html:it.html,q:it.q,toc:it.label?{label:it.label,lvl:o.mode==='chapter'?1:0,cap:it.cap}:null,keyQ:it.q?c.id+'#q'+it.qi:null};if(it.q)x.key=c.id+'#q'+it.qi;out.push(x)})});
  return out}
 var ITEMS=flat();

 /* ---- DOM ---- */
 root.innerHTML='';root.style.setProperty('--bc',o.color||'#1d2a8a');
 var el=document.createElement('div');el.className='uvb';el.style.setProperty('--bc',o.color||'#1d2a8a');
 el.innerHTML='<div class="uvb-phonehead"><h2>'+esc(o.title)+'</h2><p>'+esc(o.sub||'')+'</p></div><div class="uvb-wrap"><nav class="uvb-side" id="uvbSide" aria-label="Topics"></nav><div class="uvb-main"><div class="uvb-stage closed" id="uvbS"><div class="uvb-book"><div class="uvb-pg l" id="uvbL"></div><div class="uvb-pg r" id="uvbR"></div></div>'+
 '<div class="uvb-cover" id="uvbC" role="button" tabindex="0" aria-label="Open the book"><div class="f">'+GEM+'<h2>'+esc(o.title)+'</h2><hr><p>'+esc(o.sub||'')+'</p><em>Open the book</em></div><div class="b"></div></div></div>'+
 '<div class="uvb-bar"><button class="nv" id="uvbP">&larr; Previous page</button><span class="pg" id="uvbN"></span><button class="p nv" id="uvbX">Next page &rarr;</button></div><div class="uvb-shelf" id="uvbSh"></div></div></div><div class="uvb-meas" id="uvbM"></div>';
 root.appendChild(el);
 var $=function(id){return el.querySelector('#'+id)};
 var stage=$('uvbS'),PL=$('uvbL'),PR=$('uvbR'),M=$('uvbM'),cover=$('uvbC');
 var phone=false;

 /* ---- pagination ---- */
 function paginate(){
  phone=window.matchMedia('(max-width:900px)').matches;el.classList.toggle('phone',phone);
  var H,W;
  if(!phone){var pr=PL.getBoundingClientRect();H=pr.height-26-40-14;W=pr.width-46-52}
  var heights=[];
  M.innerHTML='';
  var m=document.createElement('div');m.className='uvb-pg l';m.style.cssText='position:static;height:auto;width:'+(phone?'min(560px,100vw)':PL.getBoundingClientRect().width+'px');
  var mi=document.createElement('div');mi.className='uvb-in';mi.style.cssText='position:static;overflow:visible;width:'+(phone?'100%':W+'px');m.appendChild(mi);M.appendChild(m);
  ITEMS.forEach(function(it,i){mi.innerHTML=itemHtml(it);var q=mi.firstElementChild;var r=q.getBoundingClientRect();heights[i]=Math.ceil(r.height)+14});
  if(phone){S.pages=ITEMS.map(function(it,i){return{items:[i],tocPage:false}})}
  else{var pages=[],cur=null,used=0;
   ITEMS.forEach(function(it,i){var h=heights[i];if(it.div||!cur||used+h>H){cur={items:[],div:!!it.div};pages.push(cur);used=0}cur.items.push(i);used+=h;if(it.div&&false)used=H});
   S.pages=pages}
  /* contents pages (rows ~34px) */
  var rows=[];ITEMS.forEach(function(it,i){if(it.toc)rows.push({label:it.toc.label,lvl:it.toc.lvl,item:i,cap:it.toc.cap})});
  var per1=phone?999:Math.max(4,Math.floor((H-150)/36)),perN=phone?999:Math.max(4,Math.floor((H-20)/36));
  var tocPages=[],r=0;tocPages.push(rows.slice(0,per1));r=per1;while(r<rows.length){tocPages.push(rows.slice(r,r+perN));r+=perN}
  if(!tocPages.length)tocPages=[[]];
  if(!phone&&tocPages.length%2===1&&false)tocPages.push([]);
  S.toc=tocPages;
  var all=tocPages.map(function(t,k){return{toc:t,first:k===0}}).concat(S.pages);
  /* keep pages in pairs: page 0 is the left page of spread 0 */
  S.all=all;S.sideBuilt=null;
  S.itemPage={};all.forEach(function(p,pi){(p.items||[]).forEach(function(ii){if(S.itemPage[ii]==null)S.itemPage[ii]=pi})});
  S.conceptPage={};ITEMS.forEach(function(it,i){if(S.conceptPage[it.cid]==null)S.conceptPage[it.cid]=S.itemPage[i]})}

 function pageHtml(p,pi){
  if(!p)return'<div class="blank"></div>';
  var body='';
  if(p.toc){body=(p.first?'<div class="uvb-hd">'+esc(o.title)+'</div><p class="uvb-sub">'+esc(o.sub||'')+' Contents</p>':'')+'<ul class="uvb-toc">'+p.toc.map(function(t){return t.cap?'':'<li><button data-go="'+t.item+'" style="padding-left:'+(t.lvl*16)+'px">'+esc(t.label)+'<i></i><span>'+(S.itemPage[t.item]+1)+'</span></button></li>'}).join('')+'</ul>'}
  else body=p.items.map(function(ii){return itemHtml(ITEMS[ii])}).join('');
  var no=pi+1;
  return'<div class="uvb-in'+(p.items&&p.items.length===1&&!p.div?' scroll':'')+'">'+body+'</div><span class="uvb-no">'+no+'</span>'}

 function setPage(node,pi){node.innerHTML=pageHtml(S.all[pi],pi)}
 function paint(){
  if(phone){var h='';S.all.forEach(function(p,pi){h+='<div class="uvb-pg" data-p="'+pi+'">'+pageHtml(p,pi)+'</div>'});$('uvbS').querySelector('.uvb-book').innerHTML=h;
   PL=PR=null;bindImg();return}
  setPage(PL,S.spread*2);setPage(PR,S.spread*2+1);bindImg();
  var tot=Math.ceil(S.all.length/2);$('uvbN').textContent='Pages '+(S.spread*2+1)+'–'+Math.min(S.spread*2+2,S.all.length)+' of '+S.all.length;
  $('uvbP').disabled=S.spread<=0;$('uvbX').disabled=S.spread>=tot-1;
  S.cur=currentConcept();shelf();side()}
 function side(){var sd=$('uvbSide');if(!sd)return;var cur=S.spread*2+1,act=-1;
  var rows=[];ITEMS.forEach(function(it,i){if(it.toc)rows.push({i:i,t:it.toc,pg:S.itemPage[i]})});
  rows.forEach(function(r,k){if(r.pg!=null&&r.pg<=cur)act=k});
  if(!S.sideBuilt||S.sideBuilt!==rows.length){S.sideBuilt=rows.length;
   sd.innerHTML='<h4>Topics</h4>'+rows.map(function(r,k){return'<button data-go="'+r.i+'" data-r="'+k+'" class="'+(r.t.lvl===0&&o.mode==='chapter'?'cc':r.t.lvl?'sub':'')+'"><b style="font-weight:inherit">'+esc(r.t.label)+'</b><span>'+((r.pg||0)+1)+'</span></button>'}).join('')}
  sd.querySelectorAll('button').forEach(function(b){var on=+b.dataset.r===act;if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');if(on&&S.sideAct!==act){var t=b.offsetTop-sd.clientHeight/3;sd.scrollTo({top:Math.max(0,t),behavior:S.sideAct==null?'auto':'smooth'})}});S.sideAct=act}
 function markZoom(im){var f=im.closest('figure');if(!f||!im.naturalWidth)return;var big=im.naturalWidth>im.clientWidth*1.12||im.naturalHeight>im.clientHeight*1.12;f.classList.toggle('zm',big);var h=f.querySelector('.uvb-zh');if(h&&h.lastChild&&matchMedia('(hover:none)').matches)h.lastChild.textContent='Tap to zoom'}
 function bindImg(){el.querySelectorAll('figure img').forEach(function(im){if(im.complete)markZoom(im);if(im._b)return;im._b=1;im.addEventListener('load',function(){markZoom(im)});im.addEventListener('error',function(){if(im.dataset.fb&&!im.dataset.used){im.dataset.used=1;im.src=im.dataset.fb}})})}
 function currentConcept(){var p=S.all[S.spread*2+1]||S.all[S.spread*2];if(p&&p.items&&p.items.length)return ITEMS[p.items[0]].cid;return S.cur}
 function shelf(){var sh=$('uvbSh');if(o.mode!=='chapter'){sh.innerHTML='';return}
  sh.innerHTML=o.concepts.map(function(c,i){return'<button data-cp="'+c.id+'" '+(c.id===S.cur?'aria-current="true"':'')+'>'+(i+1)+'. '+esc(c.title.length>26?c.title.slice(0,25)+'…':c.title)+'</button>'}).join('')}

 /* ---- turning ---- */
 var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
 function turnTo(ns){var tot=Math.ceil(S.all.length/2);ns=Math.max(0,Math.min(tot-1,ns));if(ns===S.spread||S.busy)return;
  if(phone||reduce){S.spread=ns;paint();return}
  /* real page flip: one opaque leaf rotates about the gutter. The leaf is a child of the perspective stage. */
  var next=ns>S.spread;S.busy=true;
  var leaf=document.createElement('div');leaf.className='uvb-leaf '+(next?'n':'p');
  var f=document.createElement('div'),b=document.createElement('div');
  f.className='uvb-pg '+(next?'r':'l')+' f';b.className='uvb-pg '+(next?'l':'r')+' b';
  f.style.cssText=b.style.cssText='width:100%;height:100%;position:absolute;inset:0';
  setPage(f,next?S.spread*2+1:S.spread*2);setPage(b,next?ns*2:ns*2+1);
  leaf.appendChild(f);leaf.appendChild(b);
  if(next)setPage(PR,ns*2+1);else setPage(PL,ns*2);
  stage.appendChild(leaf);
  var a=leaf.animate([{transform:'rotateY(0deg)',boxShadow:'0 0 0 #0000'},{transform:'rotateY('+(next?-90:90)+'deg)',boxShadow:'0 0 40px #16144a66',offset:.5},{transform:'rotateY('+(next?-180:180)+'deg)',boxShadow:'0 0 0 #0000'}],{duration:450,easing:'cubic-bezier(.45,.05,.25,1)',fill:'forwards'});
  a.onfinish=function(){S.spread=ns;paint();leaf.remove();S.busy=false}}
 function gotoItem(i){var pi=S.itemPage[i];if(pi==null)return;if(phone){var t=el.querySelector('[data-p="'+pi+'"]');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});return}turnTo(Math.floor(pi/2))}

 /* ---- events ---- */
 el.addEventListener('click',function(e){
  var t;
  if(t=e.target.closest('figure a')){e.preventDefault();var gi=t.querySelector('img');if(gi&&window.UVZoom)UVZoom.open(gi.currentSrc||gi.src,gi.alt);return}
  if(t=e.target.closest('[data-go]')){if(!S.coverShown){openCover();setTimeout(function(){gotoItem(+t.dataset.go)},600)}else gotoItem(+t.dataset.go);return}
  if(t=e.target.closest('[data-cp]')){var c=t.dataset.cp;var pg=S.conceptPage[c];if(pg!=null)turnTo(Math.floor(pg/2));return}
  var qb=e.target.closest('.uvb-q');
  if(qb){var k=qb.dataset.k,q=byKey[k].q,d=S.ans[k]||(S.ans[k]={sel:[],checked:false});if(d.checked)return;
   var op=e.target.closest('.opt');
   if(op){var j=+op.dataset.j;if(q.type==='single'){d.sel=[j];d.checked=true;d.right=q.a[0]===j}else{d.sel=d.sel.indexOf(j)>-1?d.sel.filter(function(z){return z!==j}):d.sel.concat(j)}refresh(qb);return}
   var ac=e.target.closest('[data-act]');
   if(ac){if(ac.dataset.act==='int'){var inp=qb.querySelector('input.int');if(!inp||inp.value==='')return;d.val=inp.value;d.checked=true;d.right=+inp.value===q.a}
    else{if(!d.sel.length)return;d.checked=true;d.right=d.sel.length===q.a.length&&d.sel.every(function(z){return q.a.indexOf(z)>-1})}refresh(qb)}}
 });
 function refresh(qb){var pg=qb.closest('.uvb-pg');if(!pg)return paint();var pi=phone?+pg.dataset.p:(pg===PL?S.spread*2:S.spread*2+1);
  var sc=pg.querySelector('.uvb-in');var top=sc?sc.scrollTop:0;setPage(pg,pi);var n=pg.querySelector('.uvb-in');if(n)n.scrollTop=top;bindImg()}
 $('uvbP').onclick=function(){turnTo(S.spread-1)};$('uvbX').onclick=function(){turnTo(S.spread+1)};
 var kd=function(e){if(!document.body.contains(el)){document.removeEventListener('keydown',kd);return}if(phone||/INPUT|TEXTAREA/.test((e.target||{}).tagName))return;if(e.key==='ArrowRight')turnTo(S.spread+1);if(e.key==='ArrowLeft')turnTo(S.spread-1)};
 document.addEventListener('keydown',kd);

 /* ---- cover ---- */
 function openCover(){if(S.coverShown)return;S.coverShown=true;cover.classList.add('open');stage.classList.remove('closed');setTimeout(function(){cover.style.pointerEvents='none';cover.style.visibility='hidden'},750)}
 cover.addEventListener('click',openCover);cover.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openCover()}});

 /* ---- layout ---- */
 function ensureBook(){if(window.matchMedia('(max-width:900px)').matches)return;var b=stage.querySelector('.uvb-book');if(!b.querySelector('#uvbL')){b.innerHTML='<div class="uvb-pg l" id="uvbL"></div><div class="uvb-pg r" id="uvbR"></div>';PL=$('uvbL');PR=$('uvbR')}}
 var rt;function layout(){var keep=S.cur;ensureBook();paginate();var pg=S.conceptPage[keep];S.spread=pg!=null?Math.floor(pg/2):0;if(!S.laidOnce){S.laidOnce=true;S.spread=0}paint()}
 function start(){
  if(phone){}
  layout();
  if(o.start&&o.mode==='chapter'&&S.conceptPage[o.start]!=null){S.spread=Math.floor(S.conceptPage[o.start]/2);paint()}
  if(window.matchMedia('(max-width:900px)').matches||reduce){S.coverShown=true;cover.style.display='none';stage.classList.remove('closed')}
  else if(o.noCover){S.coverShown=true;cover.style.display='none';stage.classList.remove('closed')}
  else setTimeout(openCover,o.autoOpen||400)}
 window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(!document.body.contains(el))return;var was=phone;layout()},250)});
 var srcs=[];ITEMS.forEach(function(it){var m=(it.html||'').match(/<img[^>]+src="([^"]+)"/g);if(m)m.forEach(function(x){srcs.push(x.replace(/.*src="/,'').replace(/"$/,'').replace(/&amp;/g,'&'))})});
 var pre=Promise.all(srcs.map(function(u){return new Promise(function(ok){var i=new Image();i.onload=i.onerror=ok;i.src=u})}));
 var tmo=new Promise(function(ok){setTimeout(ok,4000)});
 Promise.all([document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve(),Promise.race([pre,tmo])]).then(start);
 return{el:el,goto:function(i){gotoItem(i)}}
}
window.UVBook={open:open};
})();
