"""Disable enabled sources explicitly marked non-commercial."""
import argparse,json,pathlib
p=argparse.ArgumentParser();p.add_argument('--apply',action='store_true');a=p.parse_args();f=pathlib.Path(__file__).with_name('sources.json');d=json.loads(f.read_text(encoding='utf8'));changed=[]
for s in d['sources']:
 if 'nc' in (s.get('terms_note','')+' '+s.get('licence','')).lower() and s.get('publish_ok'):s['publish_ok']=False;changed.append(s['id'])
if a.apply:f.write_text(json.dumps(d,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
print('disabled: '+', '.join(changed) if changed else 'no enabled non-commercial sources found')
if changed and not a.apply:print('rerun with --apply to write the changes')
