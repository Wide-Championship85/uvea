"""Fetch one explicitly selected public page after a robots check."""
import argparse, json, pathlib, time, urllib.parse, urllib.request, urllib.robotparser, urllib.error, hashlib
ROOT=pathlib.Path(__file__).resolve().parent
UA='UVEA-ResearchBot/1.0 (static educational content; contact repository owner)'
def main():
 p=argparse.ArgumentParser();p.add_argument('--source',required=True);p.add_argument('--url',required=True);a=p.parse_args()
 cfg=json.loads((ROOT/'sources.json').read_text(encoding='utf8'));src=next((x for x in cfg['sources'] if x['id']==a.source),None)
 if not src:raise SystemExit('unknown source id')
 u=urllib.parse.urlparse(a.url);base=urllib.parse.urlparse(src['base_url'])
 if u.scheme!='https' or u.netloc!=base.netloc:raise SystemExit('URL must be HTTPS on the registered source host')
 rp=urllib.robotparser.RobotFileParser();rp.set_url(f'{u.scheme}://{u.netloc}/robots.txt')
 try:
  req=urllib.request.Request(rp.url,headers={'User-Agent':UA});rp.parse(urllib.request.urlopen(req,timeout=20).read().decode('utf8','replace').splitlines())
 except Exception as e:raise SystemExit(f'cannot check robots.txt: {e}')
 if not rp.can_fetch(UA,a.url):raise SystemExit('robots.txt disallows this URL')
 delay=rp.crawl_delay(UA) or rp.crawl_delay('*') or 1;time.sleep(max(1,delay))
 try:
  req=urllib.request.Request(a.url,headers={'User-Agent':UA,'Accept':'text/html,application/xhtml+xml'});data=urllib.request.urlopen(req,timeout=30).read()
 except urllib.error.HTTPError as e:
  if e.code in (403,429):raise SystemExit(f'host returned {e.code}; stop collection for {u.netloc}')
  if e.code>=500:
   for pause in (2,4,8):
    time.sleep(pause)
    try:data=urllib.request.urlopen(urllib.request.Request(a.url,headers={'User-Agent':UA,'Accept':'text/html,application/xhtml+xml'}),timeout=30).read();break
    except urllib.error.HTTPError as retry:
     if retry.code in (403,429):raise SystemExit(f'host returned {retry.code}; stop collection for {u.netloc}')
   else:raise SystemExit(f'host remained unavailable after back-off: {u.netloc}')
  else:raise
 stamp=time.strftime('%Y%m%d-%H%M%S',time.gmtime());folder=ROOT/'raw'/src['id'];folder.mkdir(parents=True,exist_ok=True);stem=stamp+'-'+hashlib.sha256(a.url.encode()).hexdigest()[:12]
 (folder/(stem+'.html')).write_bytes(data);meta={'source_id':src['id'],'url':a.url,'fetched_utc':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),'bytes':len(data),'publish_ok':src.get('publish_ok',False),'terms_note':src.get('terms_note','')}
 (folder/(stem+'.json')).write_text(json.dumps(meta,indent=2)+'\n',encoding='utf8');print(json.dumps(meta,indent=2))
if __name__=='__main__':main()
