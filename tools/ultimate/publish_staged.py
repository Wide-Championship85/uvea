"""Materialize only verified staged questions from sources explicitly enabled."""
import json,pathlib,hashlib,html,re
ROOT=pathlib.Path(__file__).resolve().parents[2];HERE=ROOT/'tools/ultimate';DATA=ROOT/'site/data/ultimate'
def clean(s):return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',str(s)))).strip()
def main():
 sources=json.loads((HERE/'sources.json').read_text(encoding='utf8'));source_by_id={x['id']:x for x in sources['sources']};flags={x['id']:x.get('publish_ok',False) for x in sources['sources']};concepts={x['id']:x for x in json.loads((DATA/'concepts.json').read_text(encoding='utf8'))};seen=set();out={};counts={s:{'collected':0,'verified':0,'ready_to_ship':0,'published':0} for s in flags}
 for f in (HERE/'staging').glob('*.json'):
  records=json.loads(f.read_text(encoding='utf8'));records=records if isinstance(records,list) else [records]
  for q in records:
   sid=q.get('source_id','');row=counts.setdefault(sid,{'collected':0,'verified':0,'ready_to_ship':0,'published':0});row['collected']+=1
   if q.get('status')!='verified':continue
   row['verified']+=1;cid=q.get('concept_id');digest=hashlib.sha256(clean(q.get('q','')).lower().encode()).hexdigest()
   if not cid or cid not in concepts or digest in seen:continue
   seen.add(digest);row['ready_to_ship']+=1
   if not flags.get(sid,False):continue
   if not q.get('exam') or not q.get('source_url','').startswith('https://') or not q.get('answer_verified_by'):raise SystemExit(f'{f.name}: eligible item lacks exam/source/answer verification')
   if q.get('type') not in ('single','multi','int'):raise SystemExit(f'{f.name}: bad type')
   src=source_by_id[sid];row_data={k:q[k] for k in ('type','exam','year','shift','q','o','a','s','answer_verified_by','status') if k in q};row_data['t']=' '.join(str(x) for x in (q.get('exam',''),q.get('year',''),q.get('shift','')) if x);row_data['src']=[src['name'],q['source_url']];row_data['source_id']=sid
   out.setdefault(cid,[]).append(row_data)
 manifest=HERE/'published-problems.json';old=json.loads(manifest.read_text(encoding='utf8')) if manifest.exists() else []
 for cid in old:
  f=DATA/'problems'/f'{cid}.json'
  if f.exists():f.unlink()
 for cid,rows in out.items():
  (DATA/'problems').mkdir(exist_ok=True);(DATA/'problems'/f'{cid}.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
  counts[rows[0]['source_id']]['published']+=len(rows)
 manifest.write_text(json.dumps(sorted(out),indent=2)+'\n',encoding='utf8');(HERE/'source-report.json').write_text(json.dumps(counts,indent=2)+'\n',encoding='utf8');print(json.dumps(counts,indent=2))
if __name__=='__main__':main()
