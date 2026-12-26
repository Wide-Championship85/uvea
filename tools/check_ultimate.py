#!/usr/bin/env python3
"""Validate UVEA Ultimate registry, lazy payloads and optional static content."""
import json, pathlib, re, sys, hashlib, html
ROOT=pathlib.Path(__file__).resolve().parent.parent; DATA=ROOT/'site/data/ultimate'
def load(p): return json.loads(p.read_text(encoding='utf-8'))
def main():
    bad=[]
    problem_hashes=set()
    def fail(s): bad.append(s)
    chapters=load(ROOT/'site/data/seed-chapters.json')
    chapter_ids={c['id'] for c in chapters}
    note_ids={p['id'] for c in chapters for s in c.get('secs',[]) for p in s.get('p',[]) if p.get('id')}
    concepts=load(DATA/'concepts.json'); ids={c.get('id') for c in concepts}; aliases={}
    if len(concepts)<400: fail(f"registry has only {len(concepts)} concepts")
    for c in concepts:
        for ch in c.get('chapterIds',[]):
            if ch not in chapter_ids: fail(f"{c.get('id')}: missing chapter {ch}")
        for n in c.get('noteIds',[]):
            if n not in note_ids: fail(f"{c.get('id')}: missing NCERT note {n}")
        for a in c.get('aliases',[]):
            key=' '.join(a.casefold().split())
            if key in aliases and aliases[key]!=c.get('id'): fail(f"duplicate alias {a!r}: {aliases[key]} and {c.get('id')}")
            aliases[key]=c.get('id')
        for r in c.get('related',[]):
            if r not in ids: fail(f"{c.get('id')}: missing related concept {r}")
        for path in (DATA/'problems'/f"{c.get('id')}.json", DATA/'beyond'/f"{c.get('id')}.json"):
            if not path.exists(): continue
            if path.parent.name=='problems':
                for i,q in enumerate(load(path),1):
                    w=f"{c.get('id')} problem {i}"
                    if q.get('type') not in ('single','multi','int'): fail(f"{w}: unknown type")
                    if not q.get('exam') or not str(q.get('src',[None,''])[1]).startswith('https://'): fail(f"{w}: needs exam label and https source")
                    if q.get('status') not in ('verified','practice'): fail(f"{w}: answer status must be verified or practice")
                    if q.get('source_id'):
                        registry=load(ROOT/'tools/ultimate/sources.json'); approved={s['id']:s.get('publish_ok',False) for s in registry['sources']}
                        if not approved.get(q['source_id'],False): fail(f"{w}: source {q['source_id']} is not publish-enabled")
                        if q.get('status')!='verified' or not q.get('answer_verified_by'): fail(f"{w}: source-backed answer needs verified status and second-check record")
                    digest=hashlib.sha256(re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',q.get('q','')))).strip().lower().encode()).hexdigest()
                    if digest in problem_hashes: fail(f"{w}: duplicate question across concept files")
                    problem_hashes.add(digest)
                    if q.get('type')=='int':
                        if not isinstance(q.get('a'),int): fail(f"{w}: integer answer needed")
                    elif len(q.get('o',[]))<2 or not q.get('a') or any(not isinstance(x,int) or x<0 or x>=len(q['o']) for x in q['a']): fail(f"{w}: answer index outside options")
                    elif q['type']=='single' and len(q['a'])!=1: fail(f"{w}: single needs one answer")
            else:
                b=load(path); credit=b.get('credit',{})
                if not b.get('html') or not credit.get('book') or not credit.get('licence') or not str(credit.get('url','')).startswith('https://'): fail(f"{c.get('id')}: Beyond NCERT needs text and https book/licence credit")
                if b.get('source_id'):
                    sources=load(ROOT/'tools/ultimate/sources.json')['sources'];enabled={s['id']:s.get('publish_ok',False) for s in sources}
                    if not enabled.get(b['source_id'],False): fail(f"{c.get('id')}: Beyond NCERT source is not publish-enabled")
    index=load(DATA/'index.json')
    if len(index.get('books',[]))!=len(concepts): fail('search/library index count does not match registry')
    for c in concepts:
        if not (DATA/'chapters'/f"{c['chapterIds'][0]}.json").exists(): fail(f"{c['id']}: lazy chapter payload missing")
    staged=ROOT/'tools/ultimate/staging'
    if staged.exists():
        for f in staged.glob('*.json'):
            records=load(f);records=records if isinstance(records,list) else [records]
            for item in records:
                if item.get('published') and (item.get('status')!='verified' or not item.get('concept_id')): fail(f"{f.name}: unmatched or unverified item marked published")
    legacy=DATA/'amn-basicity.json'
    if not legacy.exists(): fail('the Basicity of amines reference book is missing')
    else:
        b=load(legacy)
        for k in ('left','beyond','problems'):
            if not b.get(k): fail(f"amn-basicity: missing {k}")
        for kind,qs in b.get('problems',{}).items():
            for i,q in enumerate(qs,1):
                w=f"amn-basicity {kind} {i}"
                if q.get('type') not in ('single','multi','int'): fail(f"{w}: invalid type")
                if kind=='main' and not (q.get('t','').startswith('JEE Main') and q.get('src') and q['src'][1].startswith('https://')): fail(f"{w}: real Main problem needs exam label and https source")
                if q.get('type')=='int' and not isinstance(q.get('a'),int): fail(f"{w}: integer answer required")
                if q.get('type') in ('single','multi') and (not q.get('o') or any(not isinstance(x,int) or x<0 or x>=len(q['o']) for x in q.get('a',[]))): fail(f"{w}: invalid answer option")
    print(f"concepts: {len(concepts)}; aliases: {len(aliases)}; NCERT notes: {len(note_ids)}")
    for e in bad: print('FAIL:',e)
    print('RESULT:', 'PASS' if not bad else 'FAIL')
    return 1 if bad else 0
if __name__=='__main__': sys.exit(main())
