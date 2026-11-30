"""Controlled additive migration and resident app switch; preserve previous release."""
from pathlib import Path
import fcntl,hashlib,importlib.util,json,os,plistlib,subprocess,time
os.umask(0o077)
report=Path(__file__).resolve().parent;repo=report.parents[1];proof=json.loads((report/'cms-candidate.json').read_text());package=json.loads((report/'cms-packaged.json').read_text())
root=Path.home()/'Library/Application Support/GachiaCMS';private=Path(proof['private']);app=Path(proof['app']);manifest=Path(package['manifest'])
spec=importlib.util.spec_from_file_location('desktop',root/'desktop.py');desktop=importlib.util.module_from_spec(spec);spec.loader.exec_module(desktop)
assert not (report/'cms-installed.json').exists();assert package['status']=='packaged'
assert hashlib.sha256(manifest.read_bytes()).hexdigest()==package['manifestSHA256']
def wait_down():
 for _ in range(60):
  if not desktop.health():return
  time.sleep(.2)
 raise RuntimeError('CMS did not stop')
def switch(cfg,agent):
 desktop.stop('payload');wait_down();temp=root/'settings.homepage.tmp';temp.write_text(json.dumps(cfg,indent=2)+'\n');os.chmod(temp,0o600);temp.replace(root/'settings.json')
 agent_path=desktop.agent_file('payload');temp=agent_path.with_suffix('.homepage.tmp');temp.write_bytes(agent);os.chmod(temp,0o600);temp.replace(agent_path)
 desktop.start('payload');desktop.wait_cms()
def old_table_snapshot(cfg,names):
 parts=[]
 for name in names:
  relation='public."'+name.replace('"','""')+'"';literal="'"+relation.replace("'","''")+"'"
  parts.append("SELECT "+json.dumps(name).replace('"',"'")+" AS name, md5(COALESCE((SELECT string_agg(to_jsonb(t)::text, E'\\n' ORDER BY to_jsonb(t)::text COLLATE \"C\") FROM "+relation+" t),'')) AS rows_digest, (SELECT count(*) FROM "+relation+") AS rows, (SELECT md5(string_agg(a.attname || ':' || format_type(a.atttypid,a.atttypmod) || ':' || a.attnotnull::text, ',' ORDER BY a.attnum)) FROM pg_attribute a WHERE a.attrelid="+literal+"::regclass AND a.attnum>0 AND NOT a.attisdropped) AS columns_digest")
 return json.loads(desktop.sql(cfg,"SELECT json_agg(x ORDER BY name) FROM ("+' UNION ALL '.join(parts)+") x",'gachia_cms'))
verifier=private/'verify-installed.mts'
verifier.write_text('import { verifyUnifiedInstalledApplication } from '+json.dumps(str(app/'src/unified-installed-application.ts'))+';\nverifyUnifiedInstalledApplication('+','.join(json.dumps(v) for v in [str(root),str(repo),proof['sourceCommit']])+','+json.dumps({'path':str(manifest),'pin':package['manifestSHA256']})+');console.log("Installed source and file integrity verified");\n')
def verify():subprocess.run([desktop.NODE,'--import',str(app/'node_modules/tsx/dist/loader.mjs'),str(verifier)],cwd=app,check=True)
with (root/'maintenance.lock').open('a') as lock:
 fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
 cfg=desktop.settings();assert cfg==json.loads((private/'settings.before.json').read_text()),'Resident settings drift'
 assert desktop.health();backups=set((root/'backups').iterdir());desktop.backup(cfg);added=set((root/'backups').iterdir())-backups;assert len(added)==1;backup=added.pop();desktop.restore_check(cfg,backup)
 desktop.stop('payload');wait_down()
 names=json.loads(desktop.sql(cfg,"SELECT json_agg(tablename ORDER BY tablename) FROM pg_tables WHERE schemaname='public' AND tablename<>'payload_migrations'",'gachia_cms'))
 baseline=old_table_snapshot(cfg,names);media=desktop.file_digests(root/'data');old_agent=(private/'agent.before.plist').read_bytes();agent=plistlib.loads(old_agent);agent['WorkingDirectory']=str(app);new_agent=plistlib.dumps(agent);newcfg=dict(cfg,app=str(app))
 try:
  env=desktop.app_env(cfg)
  with (report/'cms-resident-migration.log').open('x') as log:subprocess.run([desktop.NODE,str(app/'node_modules/payload/bin.js'),'migrate'],cwd=app,env=env,stdout=log,stderr=log,check=True)
  assert old_table_snapshot(cfg,names)==baseline,'Existing database rows or columns changed during additive migration'
  switch(newcfg,new_agent);verify();assert old_table_snapshot(cfg,names)==baseline
  assert desktop.file_digests(root/'data')==media
  # Rehearse the previous application against the compatible additive schema.
  switch(cfg,old_agent);assert old_table_snapshot(cfg,names)==baseline
  switch(newcfg,new_agent);verify();assert old_table_snapshot(cfg,names)==baseline
 except BaseException:
  switch(cfg,old_agent);raise
 receipt={'status':'passed','app':str(app),'previousApp':cfg['app'],'sourceCommit':proof['sourceCommit'],'applicationManifest':package['manifest'],'manifestSHA256':package['manifestSHA256'],'backup':str(backup),'backupRestore':'passed','existingTablesPreserved':len(names),'existingRowsAndColumnsUnchanged':True,'mediaUnchanged':True,'additiveMigration':'20261130_025205_homepage_settings','previousAppRecoveryRehearsed':True,'contentWrites':0}
 (report/'cms-installed.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps(receipt))
