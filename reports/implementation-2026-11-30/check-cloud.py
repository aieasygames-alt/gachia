from pathlib import Path
import concurrent.futures,hashlib,json,re,subprocess,sys,urllib.parse,xml.etree.ElementTree as ET
report=Path(__file__).resolve().parent; upload=json.loads((report/'main-upload.json').read_text())
production='--production' in sys.argv; origin='https://gachia.com' if production else upload['previewOrigin']
def read(path):
 result=subprocess.run(['curl','--proxy','http://127.0.0.1:1087','--silent','--show-error','--max-time','35','--dump-header','-','--url',origin+path],check=True,capture_output=True).stdout
 # CONNECT responses, if present, precede the actual response.
 head,body=result.split(b'\r\n\r\n',1)
 while head.startswith(b'HTTP/') and b'200 Connection established' in head:head,body=body.split(b'\r\n\r\n',1)
 lines=head.decode().splitlines();h={k.lower():v.strip() for k,v in (x.split(':',1) for x in lines[1:] if ':' in x)}
 return int(lines[0].split()[1]),h,body
checks=[]
for path in ['/zh','/en','/ja']:
 status,h,raw=read(path);b=raw.decode();assert status==200,(path,status);assert h.get('cache-control')=='no-store'
 assert f'<link rel="canonical" href="https://gachia.com{path}"' in b
 if path=='/zh':assert '鸣潮3.8' in b and '星布谷地玩法前瞻' in b and '旅迹测试已于10月7日' not in b
 else:assert '星布谷地玩法前瞻' not in b
 checks.append({'path':path,'status':status,'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest()})
status,h,raw=read('/sitemaps/main/sitemap.xml?audit=20261130');assert status==200
urls={x.text for x in ET.fromstring(raw).iter() if x.tag.endswith('}loc')};assert len(urls)==4418
old=json.loads((report/'sitemap-eligibility-diff.json').read_text());assert not {row['url'] for row in old['removed']}&urls
checks.append({'path':'/sitemaps/main/sitemap.xml','urls':len(urls),'knownIneligibleURLsExcluded':100})
for path in ['/sitemap.xml?audit=20261130','/robots.txt?audit=20261130']:
 status,h,raw=read(path);assert status==200
 if not production and path.startswith('/robots'):assert b'Disallow: /' in raw;checks.append({'path':path,'previewBlocked':True})
 else:assert b'/sitemaps/petit-planet/index.xml' in raw;checks.append({'path':path,'petitShard':True})
for path,target in [('/hi3','/zh/hi3'),('/hi3/characters','/zh/hi3/characters'),('/hi3/characters/senadina-astralop?from=gsc','/zh/hi3/characters/senadina-astralop?from=gsc')]:
 status,h,raw=read(path);assert status==301 and h.get('location','').endswith(target),(path,status,h);checks.append({'path':path,'status':status,'location':h['location']})
 status,h,raw=read(target);assert status==200,(target,status)
for locale in ['zh','en','ja']:
 status,h,raw=read('/'+locale+'/api');assert status==200 and f'<link rel="canonical" href="https://gachia.com/{locale}/api"'.encode() in raw
 status,h,raw=read('/api/search/discovery?locale='+locale);value=json.loads(raw);assert status==200
 assert any(x['gameId']=='petit-planet' for x in value['games'])==(locale=='zh')
 assert any(x['gameId']=='petit-planet' for x in value['guides'])==(locale=='zh')
 if locale!='zh':assert '/wuwa/characters/lili' in value['excluded']
 checks.append({'path':'discovery/'+locale,'games':len(value['games']),'guides':len(value['guides'])})
for path in ['/zh/calendar','/zh/update-radar','/en/games','/ja/games']:
 status,h,raw=read(path);assert status==200
 if path.endswith('/games'):assert b'/petit-planet' not in raw and b'/lvmeng' not in raw
 checks.append({'path':path,'status':status})
for locale in ['zh','en','ja']:
 status,h,raw=read('/'+locale+'/sitemap');assert status==200
 if locale=='zh':assert '星布谷地'.encode() in raw and '异环'.encode() in raw and '无限暖暖'.encode() not in raw and b'/zh/zh/sitemap' not in raw and b'/petit-planet/weapons' not in raw
 else:assert b'/petit-planet' not in raw and b'/lvmeng' not in raw
 checks.append({'path':'/'+locale+'/sitemap','sharedRegistry':True})
status,h,raw=read('/api/cms/home-feed?locale=zh');value=json.loads(raw);assert status==200
assert any(x['gameId']=='petit-planet' for x in value['entries']);assert any(x['gameId']=='wuwa' for x in value['versions'])
checks.append({'path':'/api/cms/home-feed','entries':len(value['entries'])})
# Byte equality of formal raw assets, including all recent Main game releases.
repo=report.parents[1];assetdata=Path(json.loads((report/'main-prepared.json').read_text())['artifactDirectory'])/'main-artifact/assets/data';rawpaths=sorted(assetdata.glob('*/raw-*.json'))
def rawcheck(p):
 relative='/data/'+str(p.relative_to(assetdata));status,h,body=read(relative)
 assert status==200 and hashlib.sha256(body).digest()==hashlib.sha256(p.read_bytes()).digest(),relative
 return {'path':relative,'sha256':hashlib.sha256(body).hexdigest()}
# Dedicated-owner public routes intentionally differ from Main's archival copies.
mainpaths=[p for p in rawpaths if not production or p.parts[-2] not in ['genshin','nte','azur-promilia','lvmeng']]
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:rawrows=list(pool.map(rawcheck,mainpaths))
receipt={'status':'passed','origin':origin,'production':production,'versionId':upload['versionId'],'checks':checks,'unchangedMainRawAssets':rawrows}
name='production-check.json' if production else 'main-candidate-check.json';(report/name).write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n');print({'status':'passed','checks':len(checks),'unchangedMainRawAssets':len(rawrows),'production':production})
