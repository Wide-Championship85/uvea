#!/usr/bin/env python3
"""Mandatory chapter checker. Run before every commit that touches a chapter:
    python3 tools/check_chapter.py <chapter-id> [--ref]      (e.g. cb, eq, sa)
Exit code 1 = at least one HARD FAIL. See docs/STRICT_RULES.md for the meaning of each check.
--ref  : chapter is a hand-built reference (sol); skips the rebuild-only checks."""
import json, re, sys, os
from html.parser import HTMLParser
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
SITE = R + 'site/'
PAGES = SITE + 'pages/'
DATA = SITE + 'data/'
cid = sys.argv[1] if len(sys.argv) > 1 else sys.exit(__doc__)
REF = '--ref' in sys.argv
seed = {c['id']: c for c in json.load(open(DATA + 'seed-chapters.json', encoding='utf-8'))}
imgs = json.load(open(DATA + 'seed-images.json', encoding='utf-8'))
html = open(PAGES + 'highlights.html', encoding='utf-8').read()
if cid not in seed: sys.exit(f'chapter {cid} not in site/data/seed-chapters.json')
c = seed[cid]; secs = c['secs']; pts = [p for s in secs for p in s['p']]
fails, warns = [], []
F = lambda m: fails.append(m); W = lambda m: warns.append(m)
words = lambda h: len(re.sub(r'<[^>]+>', ' ', h).split())

# 1. metadata
if not re.fullmatch(r'(Unit \d+(, Lab Manual)?|Lab Manual|Reaction library)', c.get('unit', '')): F(f"unit label '{c.get('unit')}' is not 'Unit N'")
if not c.get('cls'): F('missing cls')
# 2. site/pages/highlights.html and site/data/seed-chapters.json agree
i0 = [m.start() for m in re.finditer(r'\n\s*"?id"?: "%s",\n\s*"?name"?:' % cid, html)]
if not i0: F('chapter block not found in site/pages/highlights.html (must exist in site/pages/highlights.html AND site/data/seed-chapters.json)')
else:
    blk = html[i0[0]:i0[0] + 4000000]
    nxt = re.search(r'\n\s*"?id"?: "(?!%s)[a-z0-9]+",\n\s*"?name"?:' % cid, blk)
    if nxt: blk = blk[:nxt.start()]
    hid = re.findall(r'"?id"?: "(%s\d+-\d+)"' % cid, blk)
    sid = [p['id'] for p in pts]
    if hid != sid: F(f'site/pages/highlights.html and site/data/seed-chapters.json differ in point ids ({len(hid)} vs {len(sid)}) - update BOTH')
# 3. structure
if len(set(p['id'] for p in pts)) != len(pts): F('duplicate point ids')
if secs[-1]['t'] != 'Summary Wrap-Up Points': F("last section must be 'Summary Wrap-Up Points'")
if not any(re.search(r'Exercise', s['t']) for s in secs): F("no 'Selected NCERT Exercises: Quick Answers' section")
if not any(re.search(r'[Cc]omparison', s['t']) for s in secs): F("no 'Comparison' section (added comparison table)")
if not REF:
    for s in secs:
        if not 1 <= len(s['p']) <= 10: F(f"section '{s['t']}' has {len(s['p'])} points (1-10 allowed)")
        if re.search(r'(more details|other points|miscellaneous|^notes?$|^general$)', s['t'], re.I): F(f"vague section heading '{s['t']}'")
leg = [i for i, p in enumerate(pts) if 'hl-leg' in p['h']]
if leg != [0]: F(f'highlight legend must be on the FIRST card only (found on {leg})')
# 4. words per point
w = [words(p['h']) for p in pts]; med = sorted(w)[len(w) // 2]
if not 20 <= med <= 50: F(f'median words per point {med} (must be 20-50)')
for p, n in zip(pts, w):
    if n > 120: F(f"point {p['id']} '{p['t']}' has {n} words (max 120, split it)")
    elif n > 80: W(f"point {p['id']} '{p['t']}' has {n} words (>80, consider splitting)")
    if n < 8 and not p.get('img'): W(f"point {p['id']} '{p['t']}' is very short ({n} words)")
# 5. highlights
tot = sum(w)
hl = sum(words(x) for p in pts for x in re.findall(r'<(?:mark|b class="nm"|span class="hi")[^>]*>(.*?)</(?:mark|b|span)>', p['h']))
pct = 100 * hl / max(tot, 1)
if not REF and not 15 <= pct <= 32: F(f'highlighted words {pct:.1f}% (must be 15-32%)')
for p in pts:
    k = 'k' if '<mark' in p['h'] else 'n'
    if p.get('tags') != k: F(f"point {p['id']} tags '{p.get('tags')}' should be '{k}'")
    if '<mark>' in p['h'] and not REF: F(f"point {p['id']} uses bare <mark>; use m1/m2/ex classes")
    if p.get('src', None) is not None and not REF: W(f"point {p['id']} has src set")
nm1 = sum(p['h'].count('class="m1"') for p in pts); nm2 = sum(p['h'].count('class="m2"') for p in pts)
if not REF and nm1 == 0: F('no must-know (m1) highlights at all')
if not REF and sum(p['h'].count('class="nm"') for p in pts) == 0: F('no special-term (nm) highlights at all')
# 6. html validity
class V(HTMLParser):
    VOID = {'br', 'img', 'hr'}
    def __init__(s): super().__init__(); s.st = []; s.err = []
    def handle_starttag(s, t, a):
        if t in s.VOID: return
        if t in ('table', 'div') and 'p' in s.st: s.err.append(f'<{t}> inside <p>')
        s.st.append(t)
    def handle_endtag(s, t):
        if t in s.VOID: return
        if not s.st or s.st[-1] != t: s.err.append(f'unbalanced </{t}> (open: {s.st[-3:]})'); 
        if t in s.st:
            while s.st and s.st.pop() != t: pass
for p in pts:
    v = V(); v.feed(p['h']); v.close()
    if v.st: v.err.append(f'unclosed {v.st}')
    for e in v.err: F(f"point {p['id']}: {e}")
    if not re.match(r"^<(p|ul|div class='tw')", p['h']): F(f"point {p['id']} must start with <p, <ul or <div class='tw'>")
    if '\n' in p['h'] and '<li>' not in p['h']: W(f"point {p['id']} contains newline")
    if re.search(r'<(?:li|p)>\s*[a-z]', p['h']) and not REF: W(f"point {p['id']} has a bullet/paragraph starting in lower case (cut line?)")
    for t in re.findall(r'<(?:li|p)>(.*?)</(?:li|p)>', p['h'], re.S):
        txt = re.sub(r'<[^>]+>', '', t).strip()
        if txt and txt[-1] not in '.?!)]:;%”"’\'' and len(txt.split()) > 6 and not REF: W(f"point {p['id']}: item does not end with punctuation: ...{txt[-40:]}")
    if re.search(r'\b(TODO|TBD|lorem|\?\?\?)\b', p['h'], re.I): F(f"point {p['id']} has placeholder text")
for p in pts:
    if re.fullmatch(r'(point|note|info|details?|untitled)\s*\d*', p['t'], re.I): F(f"point {p['id']} has a vague title '{p['t']}'")
# 7. tables and images
ntab = sum(len(re.findall(r"class=['\"]tw['\"]", p['h'])) for p in pts)
for p in pts:
    if re.search(r"class=['\"]tw['\"]", p['h']) and '<thead>' not in p['h']: F(f"point {p['id']}: table has no <thead> header row (use the tbl() helper format)")
if ntab < 2: F(f'only {ntab} HTML tables (data must be in tables; need >= 2)')
withimg = [p for p in pts if p.get('img')]
if not REF and len(withimg) / len(pts) < 0.07: F(f'only {len(withimg)}/{len(pts)} points carry an NCERT screenshot (< 7%): every NCERT figure/table/example/intext question must be cropped')
for p in withimg:
    if words(p['h']) < 10: F(f"point {p['id']} has an image but almost no text takeaway ({words(p['h'])} words)")
    for k in p['img']:
        f = imgs.get(k)
        if not f: F(f'image key {k} missing from site/data/seed-images.json'); continue
        # Legacy image entries store [URL, page_numbers]; rebuilt chapters may
        # use a local repository path string. Validate the actual image source.
        if isinstance(f, (list, tuple)): f = f[0] if f else ''
        if f.startswith('http'): continue
        image_path = PAGES + f
        if not os.path.isfile(image_path) or os.path.getsize(image_path) < 1500: F(f'image file {f} missing or empty')
        if not re.search(r'["\']?%s["\']?\s*:' % re.escape(k), html): F(f'image key {k} missing from the IMG map in site/pages/highlights.html')
ids = set(k for p in withimg for k in p['img'])
dup = [k for k in ids if sum(k in q['img'] for q in withimg) > 1]
if dup and not REF: W(f'image used on more than one point: {dup[:5]}')
print(f"[{cid}] {c['name']} | {c['cls']} {c['unit']} | sections {len(secs)} points {len(pts)} | median words {med} | highlighted {pct:.1f}% (m1 {nm1}, m2 {nm2}) | tables {ntab} | image points {len(withimg)} ({len(ids)} crops)")
for x in warns[:25]: print('  warn:', x)
if len(warns) > 25: print(f'  ... {len(warns)-25} more warnings')
for x in fails: print('  HARD FAIL:', x)
print('RESULT:', 'FAIL (%d)' % len(fails) if fails else 'PASS')
sys.exit(1 if fails else 0)
