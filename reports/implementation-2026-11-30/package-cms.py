from pathlib import Path
import gzip,hashlib,json,os,subprocess
os.umask(0o077)
report=Path(__file__).resolve().parent; repo=report.parents[1]; proof=json.loads((report/'cms-candidate.json').read_text())
app=Path(proof['app']); release=app.parents[1]; old=Path(proof['previousApp']).parents[1]
sha=lambda b:hashlib.sha256(b).hexdigest()
oldmanifest=json.loads((old/'application-manifest.json').read_text())
for name,pin in oldmanifest['files'].items(): assert sha((old/'services/content-cms'/name).read_bytes())==pin,name
for name,pin in oldmanifest['releaseFiles'].items(): assert sha((old/name).read_bytes())==pin,name
for name in subprocess.check_output(['git','ls-tree','-r','--name-only',proof['sourceCommit'],'services/content-cms/src','services/content-cms/scripts'],cwd=repo,text=True).splitlines():
 assert (release/name).read_bytes()==subprocess.check_output(['git','show',proof['sourceCommit']+':'+name],cwd=repo),name
def pins(directory,exclude=()):
 return {str(p.relative_to(directory)):sha(p.read_bytes()) for p in sorted(directory.rglob('*')) if p.is_file() and not any(str(p.relative_to(directory)).startswith(s) for s in exclude)}
def dependencies(directory):
 result={}
 for current,dirs,files in os.walk(directory,followlinks=False):
  for name in dirs+files:
   p=Path(current)/name; relative=str(p.relative_to(directory))
   if p.is_symlink(): result[relative]={'symlink':os.readlink(p)}
   elif p.is_file():result[relative]={'sha256':sha(p.read_bytes())}
 return result
dep=dependencies(app/'node_modules'); olddep=json.loads(gzip.decompress(Path(oldmanifest['dependencyFiles']['path']).read_bytes()));assert dep==olddep,'Resident dependencies changed'
files={}
for prefix in ['src','scripts','.next','tests','test-support','docs']:
 if (app/prefix).exists():files.update({prefix+'/'+name:pin for name,pin in pins(app/prefix,('cache/',) if prefix=='.next' else ()).items()})
for name in ['package.json','pnpm-lock.yaml','pnpm-workspace.yaml','next.config.mjs','tsconfig.json','tsconfig.editor.json']: files[name]=sha((app/name).read_bytes())
release_files={name:sha((release/name).read_bytes()) for name in oldmanifest['releaseFiles'] if not name.startswith('packages/core/')}
release_files.update({'packages/core/'+name:pin for name,pin in pins(release/'packages/core').items()})
release_files['packages/data/games/wuwa/types.ts']=sha((release/'packages/data/games/wuwa/types.ts').read_bytes())
rootdeps=dependencies(release/'node_modules');rootdepfile=report/'cms-root-dependencies.json.gz';rootdepfile.write_bytes(gzip.compress(json.dumps(rootdeps,sort_keys=True,separators=(',',':')).encode(),mtime=0))
manifest={'schemaVersion':1,'sourceCommit':proof['sourceCommit'],'app':str(app),'previousApp':proof['previousApp'],'buildID':(app/'.next/BUILD_ID').read_text().strip(),'nextVersion':'16.4.6','databaseMigrationRequired':True,'files':files,'releaseFiles':release_files,'dependencyFiles':oldmanifest['dependencyFiles'],'rootRuntimeDependencies':{'path':str(rootdepfile),'pin':sha(rootdepfile.read_bytes()),'entries':len(rootdeps)}}
target=release/'application-manifest.json';assert not target.exists();target.write_text(json.dumps(manifest,indent=2)+'\n')
receipt={'status':'packaged','manifest':str(target),'manifestSHA256':sha(target.read_bytes()),'sourceCommit':proof['sourceCommit'],'applicationFiles':len(files),'releaseFiles':len(release_files),'unchangedDependencyEntries':len(dep),'databaseMigration':'rehearsed on complete isolated PostgreSQL clone','residentUnchanged':True}
(report/'cms-packaged.json').write_text(json.dumps(receipt,indent=2)+'\n');print(receipt)
