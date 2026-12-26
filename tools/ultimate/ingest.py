"""Normalize, deduplicate and conservatively match staged review items."""
import hashlib,html,json,pathlib,re
ROOT=pathlib.Path(__file__).resolve().parents[2];HERE=ROOT/'tools/ultimate'
def norm(s):return re.sub(r'[^a-z0-9]+',' ',re.sub(r'<[^>]+>',' ',html.unescape(str(s))).lower()).strip()
def main():
 concepts=json.loads((ROOT/'site/data/ultimate/concepts.json').read_text(encoding='utf8'));aliases=[]
 for c in concepts:
  for a in [c['title'],*c.get('aliases',[])]:aliases.append((norm(a),c['id']))
 seen=set();unmatched=[];report={}
 for f in (HERE/'staging').glob('*.json'):
  rows=json.loads(f.read_text(encoding='utf8'));rows=rows if isinstance(rows,list) else [rows]
  for q in rows:
   text=q.get('q') or q.get('text') or '';digest=hashlib.sha256(norm(text).encode()).hexdigest();q['dedupe_sha256']=digest;q['publish_ok']=False;q.setdefault('status','unverified')
   hit=next((cid for alias,cid in sorted(aliases,key=lambda x:-len(x[0])) if alias and alias in norm(text)),None);q['concept_id']=hit
   if digest in seen:q['status']='duplicate';q['concept_id']=None
   seen.add(digest)
   if not q.get('concept_id'):unmatched.append(q)
   sid=q.get('source_id','unknown');row=report.setdefault(sid,{'collected':0,'verified':0,'ready_to_ship':0});row['collected']+=1;row['verified']+=q['status']=='verified';row['ready_to_ship']+=bool(q['concept_id'] and q['status']=='verified')
 (HERE/'unmatched.json').write_text(json.dumps(unmatched,indent=2,ensure_ascii=False)+'\n',encoding='utf8');(HERE/'source-report.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf8');print(json.dumps(report,indent=2))
if __name__=='__main__':main()
