import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'../..'),runtime=path.join(import.meta.dirname,'runtime');
const original=JSON.parse(fs.readFileSync('/Users/robert/Library/Application Support/GachiaCMS/operations/petit-planet-v2-20261129/main-module/upload.json','utf8'));
const config={...original,name:'gachia-homepage-local',main:path.join(runtime,'entry.mjs'),assets:{...original.assets,directory:path.join(root,'apps/web/.open-next/assets')},services:[],vars:{...original.vars,HOME_FEED_PUBLISH_TOKEN:'local-home-token'},d1_databases:original.d1_databases.map(db=>({...db,migrations_dir:path.join(root,'packages/db/src/migrations')}))};
delete config.no_bundle;config.minify=true;
fs.writeFileSync(path.join(runtime,'wrangler.json'),JSON.stringify(config,null,2));
fs.writeFileSync(path.join(runtime,'entry.mjs'),`import worker from ${JSON.stringify(path.join(root,'apps/web/.open-next/worker.js'))};\nimport publication from '../petit-planet-before.json';\nexport { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from ${JSON.stringify(path.join(root,'apps/web/.open-next/worker.js'))};\nexport default { fetch(request, env, ctx) {\n env.GENSHIN_CONTENT_ENABLED='false'; env.NTE_CONTENT_ENABLED='false';\n env.PETIT_PLANET_CONTENT={fetch:async()=>Response.json({...publication,initialized:true})};\n return worker.fetch(request,env,ctx);\n} };\n`);
