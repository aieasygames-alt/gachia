import json,urllib.request,urllib.error,concurrent.futures,re,xml.etree.ElementTree as ET
from pathlib import Path
origin='http://127.0.0.1:4340';report=Path(__file__).parent
class NoRedirect(urllib.request.HTTPRedirectHandler):
 def redirect_request(self,*args,**kwargs):return None
client=urllib.request.build_opener(NoRedirect)
def read(path):
 try:
  with client.open(origin+path,timeout=25) as r:return r.status,dict(r.headers),r.read().decode()
 except urllib.error.HTTPError as r:return r.code,dict(r.headers),r.read().decode()
status,headers,body=read('/sitemaps/main/sitemap.xml');assert status==200
urls=[e.text for e in ET.fromstring(body).iter() if e.tag.endswith('}loc')]
audit=json.loads(Path('/Users/robert/Documents/gachia/reports/project-audit-2026-11-30/audit-summary.json').read_text())
conflicts=audit['sitemapNoindexConflicts'];print('Conflict shape',str(conflicts)[:300])
conflicturls=[row if isinstance(row,str) else row.get('url') for row in conflicts]
assert len(conflicturls)==18;assert not set(conflicturls)&set(urls)
assert 'https://gachia.com/zh/wuwa/characters/lili' in urls
checks=[]
for path,target in [('/hi3','/zh/hi3'),('/hi3/characters','/zh/hi3/characters'),('/hi3/characters/senadina-astralop?from=gsc','/zh/hi3/characters/senadina-astralop?from=gsc')]:
 status,h,b=read(path);assert status==301,(path,status);assert h.get('Location','').endswith(target),(path,h);checks.append({'path':path,'status':status,'location':h['Location']})
for path in ['/zh','/en','/ja']:
 status,h,b=read(path);assert status==200;assert h.get('Cache-Control')=='no-store'
 if path=='/zh':assert '鸣潮3.8' in b and '星布谷地玩法前瞻' in b and '旅迹测试已于10月7日' not in b
 if path in ['/en','/ja']:assert '星布谷地玩法前瞻' not in b
 checks.append({'path':path,'status':status,'bytes':len(b.encode())})
for path in ['/zh/api','/en/api','/ja/api']:
 status,h,b=read(path);assert status==200;assert f'<link rel="canonical" href="https://gachia.com{path}"' in b;checks.append({'path':path,'canonical':True})
for path in ['/sitemap.xml','/robots.txt']:
 status,h,b=read(path);assert status==200 and '/sitemaps/petit-planet/index.xml' in b;checks.append({'path':path,'petitPlanetShard':True})
for locale in ['zh','en','ja']:
 status,h,b=read('/api/search/discovery?locale='+locale);value=json.loads(b);assert status==200
 assert any(row['gameId']=='petit-planet' for row in value['games'])==(locale=='zh')
 assert any(row['gameId']=='petit-planet' for row in value['guides'])==(locale=='zh')
 if locale!='zh':assert '/wuwa/characters/lili' in value['excluded']
 checks.append({'path':'search/'+locale,'games':len(value['games']),'guides':len(value['guides'])})
result={'passed':True,'sitemapUrls':len(urls),'confirmedNoindexConflictsRemoved':len(conflicturls),'checks':checks}
(report/'local-acceptance.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n');print({k:v for k,v in result.items() if k!='checks'})
