from pathlib import Path
import json,os,subprocess,sys,urllib.parse
root=Path('/Users/robert/Library/Application Support/GachiaCMS');cfg=json.loads((root/'settings.json').read_text());base=Path(__file__).resolve().parents[2];report=Path(__file__).parent
pg=Path('/opt/homebrew/opt/postgresql@17/bin');name='cms_probe_homepage_20261130';old=urllib.parse.urlsplit(cfg['environment']['DATABASE_URL']);url=urllib.parse.urlunsplit(old._replace(path='/'+name))
admin={**os.environ,'PGHOST':'127.0.0.1','PGPORT':'54329','PGUSER':'gachia_owner','PGPASSWORD':cfg['postgresAdminPassword']}
def sql(q,db='postgres'):
 return subprocess.check_output([str(pg/'psql'),'-X','-At','-v','ON_ERROR_STOP=1','-d',db,'-c',q],env=admin,text=True).strip()
env={**os.environ,**cfg['environment'],'CMS_MODE':'postgres-local','CMS_LOCAL_ONLY':'1','CMS_LOCAL_NAMESPACE':'pg-probe-homepage-20261130','CMS_SERVER_URL':'http://127.0.0.1:3140','DATABASE_URL':url,'CMS_PG_SCHEMA_PUSH':'0','NEXT_TELEMETRY_DISABLED':'1'}
if sys.argv[1]=='prepare':
 assert not sql("SELECT 1 FROM pg_database WHERE datname='"+name+"'")
 sql('CREATE DATABASE '+name+';')
 subprocess.run([str(pg/'pg_restore'),'--exit-on-error','--dbname='+name,str(root/'backups/20261130T030629Z-d84dd0/database.dump')],env=admin,check=True,capture_output=True)
 sql('ALTER DATABASE '+name+' OWNER TO '+old.username+';')
 print('Isolated clone restored:',name,sql('SELECT (SELECT count(*) FROM users),(SELECT count(*) FROM content_records),(SELECT count(*) FROM media);',name))
 with (report/'cms-migration-probe.log').open('w') as f:
  subprocess.run(['pnpm','--dir',str(base/'services/content-cms'),'exec','payload','migrate'],env=env,stdout=f,stderr=f,check=True)
 print('Additive homepage migration applied to isolated clone')
elif sys.argv[1] in ['serve','serve-candidate']:
 app=base/'services/content-cms'
 if sys.argv[1]=='serve-candidate':
  app=Path(json.loads((report/'cms-candidate.json').read_text())['app'])
  env['CMS_SERVER_URL']='http://127.0.0.1:3141'
 os.execvpe('pnpm',['pnpm','--dir',str(app),'exec','next','start','--hostname','127.0.0.1','--port','3141' if sys.argv[1]=='serve-candidate' else '3140'],env)
elif sys.argv[1]=='count':
 print(sql('SELECT (SELECT count(*) FROM users),(SELECT count(*) FROM content_records),(SELECT count(*) FROM media);',name))
elif sys.argv[1]=='drop':
 sql('DROP DATABASE '+name+';');print('Removed isolated probe database')
