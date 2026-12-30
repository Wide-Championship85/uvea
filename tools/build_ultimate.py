#!/usr/bin/env python3
"""Build UVEA Ultimate's compact search index and lazy chapter card payloads."""
import argparse, html, json, re, struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'site/data/ultimate'
CHAPTERS = ROOT / 'site/data/seed-chapters.json'
RICH = {'amn', 'hal', 'alc', 'ald', 'sol', 'eq'}
BRANCH = {'cp':'inorganic','p11':'inorganic','p12':'inorganic','df':'inorganic','cc':'inorganic','sa':'inorganic','cb':'inorganic'}

def load(path): return json.loads(path.read_text(encoding='utf-8'))
def dump(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, separators=(',', ':'))+'\n', encoding='utf-8')
def slug(s):
    s=html.unescape(re.sub(r'<[^>]*>', '', s)).lower()
    s=re.sub(r'[^a-z0-9]+','-',s).strip('-')
    return s[:70].strip('-') or 'concept'
def plain(s): return html.unescape(re.sub(r'<[^>]*>', '', str(s))).strip()
def note_text(p): return plain(p.get('t','')) + ' ' + plain(p.get('h',''))
def image_size(path):
    raw=path.read_bytes()
    if raw[:8]==b'\x89PNG\r\n\x1a\n' and len(raw)>=24: return struct.unpack('>II',raw[16:24])
    if raw[:2]==b'\xff\xd8':
        i=2
        while i+9<len(raw):
            if raw[i]!=0xff: i+=1; continue
            marker=raw[i+1]; i+=2
            if marker in (0xd8,0xd9) or 0xd0<=marker<=0xd7: continue
            if i+2>len(raw): break
            size=int.from_bytes(raw[i:i+2],'big')
            if marker in (0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf):
                return int.from_bytes(raw[i+5:i+7],'big'),int.from_bytes(raw[i+3:i+5],'big')
            i+=size
    return 640,480
def init_registry():
    chapters=load(CHAPTERS); out=[]; used=set()
    sub=str.maketrans('0123456789+-=()','₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎')
    def unique_alias(value, aliases):
        value=re.sub(r'\s+',' ',value).strip()
        key=value.casefold()
        if value and key not in used and key != title.casefold():
            aliases.append(value); used.add(key)
    for ci,c in enumerate(chapters):
        branch=c.get('branch') or BRANCH.get(c['id'],'inorganic')
        for si,s in enumerate(c.get('secs',[])):
            title=plain(s.get('t') or f"{c['name']} topic {si+1}")
            title=re.sub(r'<sub>(.*?)</sub>',lambda m:m.group(1).translate(sub),html.unescape(s.get('t','')) or title,flags=re.I)
            title=plain(title)
            # Keep the existing Basicity of amines book as the stable id and asset.
            basicity = c['id']=='amn' and any('basicity' in plain(n.get('t','')).casefold() for n in s.get('p',[]))
            cid='amn-basicity' if basicity else f"{c['id']}-{si+1:02d}-{slug(title)}"
            if basicity: title='Basicity of amines'
            notes=s.get('p',[]); aliases=[]
            for value in [plain(n.get('t','')) for n in notes]: unique_alias(value,aliases)
            # A restrained note-count proxy: weight is a review-priority heuristic, not an exam statistic.
            weight=min(5,max(1,2+len(notes)//4))
            out.append({'id':cid,'title':title,'aliases':aliases,'cls':11 if '11' in c.get('cls','') else 12,
                'branch':branch,'chapterIds':[c['id']],'topic':title,'weight':weight,'related':[],
                'noteIds':[n['id'] for n in notes if n.get('id')], 'exams':['Main','Advanced'],
                'coverage':'rich-ncert' if c['id'] in RICH else 'thin-ncert'})
    # The handwritten pilot spans the related Amines sections and retains its exact JSON payload.
    amn=next(c for c in chapters if c['id']=='amn')
    relevant=[p['id'] for s in amn['secs'] if any(k in plain(s.get('t','')).casefold() for k in ('basic strength','basicity','aqueous phase','solvation','arylamines','substituents on basicity','master order')) for p in s.get('p',[]) if p.get('id')]
    aliases=[]
    for a in ['amine basicity','pKa of amines','pKb of amines','NH3 basicity','ammonia vs amines','basic strength of amines']:
        unique_alias(a,aliases)
    out.append({'id':'amn-basicity','title':'Basicity of amines','aliases':aliases,'cls':12,'branch':'organic','chapterIds':['amn'],
        'topic':'Basic strength of amines','weight':5,'related':[],'noteIds':relevant,'exams':['Main','Advanced'],
        'coverage':'rich-ncert','legacyBook':True})
    # High-value wording variants gathered from the NCERT titles themselves.
    for item in out:
        text=(item['title']+' '+' '.join(item['aliases'])).casefold()
        extra=[]
        if 'sn2' in text or 'haloalkane' in text and ('substitution' in text or 'nucleophilic' in text): extra+=['bimolecular nucleophilic substitution','second-order nucleophilic substitution']
        if 'le chatelier' in text: extra+=['le chatelier','le chatelier principle']
        if 'kohlrausch' in text: extra+=['kohlrausch law','law of independent migration of ions']
        for a in extra: unique_alias(a,item['aliases'])
    dump(DATA/'concepts.json',out)

def build():
    chapters=load(CHAPTERS); byid={c['id']:c for c in chapters}
    concepts=load(DATA/'concepts.json'); ids={x['id'] for x in concepts}
    order={c['id']:i for i,c in enumerate(chapters)}
    for c in chapters: dump(DATA/'chapters'/f"{c['id']}.json", {'id':c['id'],'name':c['name'],'cls':c['cls'],'branch':c.get('branch') or BRANCH.get(c['id'],'inorganic'),'secs':c['secs']})
    # Reuse the same image map as the notes app; prefer local files and keep the public storage URL as fallback.
    page=(ROOT/'site/pages/highlights.html').read_text(encoding='utf-8')
    start=page.index('const IMG = {'); end=page.index('};',start)
    block=page[start:end]; images={}
    line_re=re.compile(r'''(?m)^\s*["']?([A-Za-z0-9_-]+)["']?\s*:\s*\[\s*["']([^"']+)["']''')
    for m in line_re.finditer(block):
        key=m.group(1); src=m.group(2)
        local=src if src.startswith('../assets/') else None
        if src.startswith('https://'):
            name=src.rsplit('/',1)[-1]; candidate=ROOT/'site/assets/images/ncert-images'/name
            if candidate.exists(): local='../assets/images/ncert-images/'+name
        record={'src':local or src,'fallback':src if local else None,'width':640,'height':480,'bytes':None}
        if local:
            fp=ROOT/'site/pages'/local
            if fp.exists():
                record['width'],record['height']=image_size(fp); record['bytes']=fp.stat().st_size
            else: record={'src':src,'fallback':None,'width':640,'height':480,'bytes':None}
        images[key]=record
    # Numeric image keys also use the repo copy when it exists.
    legacy=load(ROOT/'site/data/seed-images.json'); manifest={x['filename']:x for x in load(ROOT/'site/data/ncert-images-manifest.json')}
    for key,url in legacy.items():
        if str(url).startswith('data:'):
            images[str(key)]={'src':url,'fallback':None,'width':920,'height':300,'bytes':None}; continue
        name=str(url).rsplit('/',1)[-1]; fp=ROOT/'site/assets/images/ncert-images'/name
        if fp.exists():
            w,h=image_size(fp); images[str(key)]={'src':'../assets/images/ncert-images/'+name,'fallback':url,'width':w,'height':h,'bytes':fp.stat().st_size}
        elif name in manifest: images[str(key)]={'src':url,'fallback':None,'width':640,'height':480,'bytes':manifest[name].get('bytes')}
    dump(DATA/'images.json',images)
    index=[]
    for item in concepts:
        ch=(item.get('chapterIds') or [''])[0]; notes=item.get('noteIds',[])
        if ch not in byid: raise ValueError(f"{item['id']}: unknown chapter {ch}")
        section=next((s for s in byid[ch]['secs'] if any(p.get('id') in notes for p in s.get('p',[]))),None)
        index.append({'id':item['id'],'title':item['title'],'aliases':item.get('aliases',[]),'cls':item.get('cls'),
          'branch':item.get('branch'),'chapterId':ch,'chapter':byid[ch]['name'],'topic':item.get('topic',''),
          'weight':item.get('weight',1),'related':item.get('related',[]),'noteIds':notes,
          'noteCount':len(notes),'coverage':item.get('coverage','thin-ncert'),'section':section.get('t','') if section else '',
          'blurb':('NCERT cards and the existing handwritten problem book.' if item['id']=='amn-basicity' else (plain(section.get('p',[{}])[0].get('t','')) if section and section.get('p') else item.get('topic',''))),
          'legacyBook':item.get('legacyBook',item['id']=='amn-basicity'),
          'problemCount':(sum(len(v) for v in load(DATA/'amn-basicity.json').get('problems',{}).values()) if item['id']=='amn-basicity' else (len(load(DATA/'problems'/f"{item['id']}.json")) if (DATA/'problems'/f"{item['id']}.json").exists() else 0)),
          'beyond':bool(item['id']=='amn-basicity' or (DATA/'beyond'/f"{item['id']}.json").exists()),
          'problems':bool(item['id']=='amn-basicity' or (DATA/'problems'/f"{item['id']}.json").exists())})
    index.sort(key=lambda x:(order[x['chapterId']],x['section'].casefold(),x['title'].casefold()))
    # Keep the original hand-written book listed and readable; the index also
    # supplies the lightweight registry used by search and the library.
    dump(DATA/'index.json',{'books':index})
    print(f"Built {len(index)} concepts across {len(chapters)} chapters.")

def main():
    ap=argparse.ArgumentParser(); ap.add_argument('--init',action='store_true',help='create the initial section-based registry'); a=ap.parse_args()
    if a.init: init_registry()
    build()
if __name__=='__main__': main()
