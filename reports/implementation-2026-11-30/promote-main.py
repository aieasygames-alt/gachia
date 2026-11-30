from pathlib import Path
import hashlib,json,os,runpy,subprocess
report=Path(__file__).resolve().parent;repo=report.parents[1]
assert json.loads((report/'main-candidate-check.json').read_text())['status']=='passed'
assert json.loads((report/'cms-installed.json').read_text())['status']=='passed'
assert not (report/'main-after-promote.json').exists()
upload=json.loads((report/'main-upload.json').read_text());prepared=json.loads((report/'main-prepared.json').read_text());before=json.loads((report/'cloud-before.json').read_text())
m=runpy.run_path('/Users/robert/Documents/gachia/reports/project-audit-2026-11-30/read-cloud.py')
def state(name):
 p='workers/scripts/'+name+'/';d=max(m['get'](p+'deployments')['deployments'],key=lambda x:x['created_on']);return {'deployment':d,'version':m['get'](p+'versions/'+d['versions'][0]['version_id'])}
for name,expected in before.items():assert state(name)['deployment']['versions']==expected['deployment']['versions'],name+' drift'
proof=upload['moduleProof'];assert hashlib.sha256(Path(proof['path']).read_bytes()).hexdigest()==proof['pin']
op=Path(prepared['artifactDirectory'])
assert hashlib.sha256((op/'main-module/worker.js').read_bytes()).hexdigest()==prepared['moduleSHA256']
(report/'main-before-promote.json').write_text(json.dumps(state('gachia'),indent=2)+'\n')
env=dict(os.environ,HTTPS_PROXY='http://127.0.0.1:1087',HTTP_PROXY='http://127.0.0.1:1087',NO_PROXY='127.0.0.1,localhost')
with (report/'main-deploy.log').open('x') as log:r=subprocess.run(['node',prepared['tool']['bin'],'versions','deploy',upload['versionId']+'@100','--config',str(op/'main-module/upload.json'),'--env','','--yes','--message','Fix index eligibility, HI3 legacy redirects and CMS-powered homepage discovery'],env=env,cwd=op,stdout=log,stderr=subprocess.STDOUT,timeout=150)
assert r.returncode==0,'Promotion stopped; reconcile live state before retry'
after=state('gachia');assert after['deployment']['versions']==[{'version_id':upload['versionId'],'percentage':100}]
(report/'main-after-promote.json').write_text(json.dumps(after,indent=2)+'\n');print('Main promoted 100%; immutable version and deployment readback verified',upload['versionId'])
