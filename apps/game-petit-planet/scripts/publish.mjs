import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { options } from './cms-api.mjs';

const opts = options(process.argv.slice(2));
for (const key of opts.keys()) if (!['--origin', '--receipt', '--allow-empty', '--plan'].includes(key)) throw new Error(`Unknown option ${key}`);
const configPath = process.env.PETIT_PLANET_PUBLISH_CONFIG || join(homedir(), 'Library/Application Support/GachiaCMS/petit-planet-publish.json');
const settings = JSON.parse(await readFile(configPath, 'utf8'));
const env = { ...process.env, PETIT_PLANET_PUBLISH_ORIGIN: opts.get('--origin') || settings.origin,
  PETIT_PLANET_PUBLISH_TOKEN: settings.publishToken, NO_PROXY: '127.0.0.1,localhost' };
if (settings.httpsProxy) { env.HTTPS_PROXY = settings.httpsProxy; env.HTTP_PROXY = settings.httpsProxy; }
if (!env.CMS_PETIT_PLANET_JWT) {
  let email = process.env.CMS_PETIT_PLANET_EMAIL, password = process.env.CMS_PETIT_PLANET_PASSWORD;
  if (!email || !password) {
    const local = await readFile(join(homedir(), 'Library/Application Support/GachiaCMS/initial-admin.txt'), 'utf8');
    email = local.match(/^Email: (.+)$/m)?.[1]; password = local.match(/^Password: (.+)$/m)?.[1];
  }
  const origin = env.CMS_PETIT_PLANET_ORIGIN || 'http://127.0.0.1:3100';
  if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) throw new Error('Use the local CMS for authentication');
  const response = await fetch(new URL('/api/users/login', origin), { method: 'POST', headers: { 'content-type': 'application/json', origin }, body: JSON.stringify({ email, password }), signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error('Local CMS login failed; supply current CMS_PETIT_PLANET_EMAIL / CMS_PETIT_PLANET_PASSWORD or a session JWT');
  env.CMS_PETIT_PLANET_JWT = (await response.json()).token;
}
function sync(args) {
  const run = spawnSync(process.execPath, ['--use-env-proxy', new URL('./sync.mjs', import.meta.url).pathname, ...args], { env, encoding: 'utf8' });
  if (run.status !== 0) throw new Error(run.stderr.trim() || 'Content sync failed');
  return JSON.parse(run.stdout);
}
const common = opts.get('--allow-empty') === 'true' ? ['--allow-empty', 'true'] : [];
const plan = sync([...common, '--plan', 'true']);
if (opts.get('--plan') === 'true') console.log(JSON.stringify(plan, null, 2));
else {
  const receiptArgs = opts.has('--receipt') ? ['--receipt', opts.get('--receipt')] : [];
  console.log(JSON.stringify(sync([...common, ...receiptArgs, '--pin', plan.publicationSHA256]), null, 2));
}
