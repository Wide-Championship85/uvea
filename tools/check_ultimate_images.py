"""Audit all linked NCERT images and print the largest local assets."""
import json,pathlib,re,sys
ROOT=pathlib.Path(__file__).resolve().parents[1];DATA=ROOT/'site/data/ultimate';chapters=json.loads((ROOT/'site/data/seed-chapters.json').read_text(encoding='utf8'));images=json.loads((DATA/'images.json').read_text(encoding='utf8'));bad=[];files={};keys=set()
for c in chapters:
 for section in c.get('secs',[]):
  for p in section.get('p',[]):
   for key in ([p['img'][0]] if isinstance(p.get('img'),list) and p['img'] else [p['img']] if isinstance(p.get('img'),str) else []):
    keys.add(str(key));im=images.get(str(key))
    if not im:bad.append(f"missing key {key} ({p.get('id')})");continue
    src=im.get('src','')
    if src.startswith('../assets/'):
     f=ROOT/'site/pages'/src;files[str(f)]=f.stat().st_size if f.exists() else None
     if not f.exists():bad.append(f'missing file {src}')
     if not im.get('width') or not im.get('height'):bad.append(f'missing dimensions {key}')
largest=sorted(((n,s) for n,s in files.items() if s is not None),key=lambda x:-x[1])[:15]
print(f'linked image keys: {len(keys)}; mapped keys: {sum(k in images for k in keys)}; local image files: {len(files)}')
print('largest local images:')
for n,s in largest:print(f'  {s:>8} bytes  {pathlib.Path(n).relative_to(ROOT)}')
over=[(n,s) for n,s in files.items() if s and s>150000];print(f'files over 150 KB: {len(over)}')
for e in bad:print('FAIL:',e)
print('RESULT:', 'FAIL' if bad else 'PASS')
sys.exit(bool(bad))
