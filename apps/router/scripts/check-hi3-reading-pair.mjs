import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const attempt = process.env.HI3_PAIR_ATTEMPT ?? '01';
if (!/^\d{2}$/.test(attempt)) throw Error('Two-digit experiment identifier required');
const destination = join(tmpdir(), 'gachia-hi3-reading-router-pair-' + attempt);
const reportPath = join(root, 'reports/workbench/hi3-reading-router-pair-' + attempt + '.json');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
if (existsSync(destination) || existsSync(reportPath)) throw Error('Fresh paired artifact destination required');
const manifestName = process.env.HI3_PAIR_READING_MANIFEST ?? 'hi3-reading-frozen-artifact-final.json';
if (!['hi3-reading-frozen-artifact-final.json', 'hi3-reading-navigation-frozen.json', 'hi3-reading-theme-frozen.json', 'hi3-reading-content-frozen.json'].includes(manifestName)) {
  throw Error('Unknown frozen reading manifest');
}
const manifestPath = join(root, 'reports/workbench', manifestName);
const manifestBytes = readFileSync(manifestPath);
const manifest = JSON.parse(manifestBytes);
for (const input of [manifest.bundle, manifest.asset, ...manifest.inputs]) {
  assert.equal(hash(readFileSync(input.path)), input.sha256, 'Frozen input drift');
}
for (const content of manifest.contents) {
  assert.equal(hash(readFileSync(join(manifest.inventory.root, content.path))), content.sha256);
}
const require = createRequire(import.meta.url);
const { build } = require(join(root, 'node_modules/.pnpm/esbuild@0.28.1/node_modules/esbuild'));
const expectedInputs = ['apps/router/src/index.ts', 'apps/router/src/hi3-reading-policy.ts', 'apps/router/src/generated-game-deployments.ts']
  .map(path => ({ path: join(root, path), sha256: hash(readFileSync(join(root, path))) }));
const bundled = await build({ entryPoints: [join(root, 'apps/router/src/index.ts')],
  bundle: true, platform: 'browser', format: 'esm', target: 'es2022', write: false, metafile: true });
assert.ok(Object.values(bundled.metafile.outputs).every(output => output.imports.length === 0));
mkdirSync(destination, { recursive: true });
const routerPath = join(destination, 'router.mjs');
const readingPath = join(destination, 'reading.mjs');
writeFileSync(routerPath, bundled.outputFiles[0].contents, { flag: 'wx' });
writeFileSync(readingPath, readFileSync(manifest.bundle.path), { flag: 'wx' });
const { default: router } = await import(pathToFileURL(routerPath));
const { default: reading } = await import(pathToFileURL(readingPath));
const records = JSON.parse(readFileSync(join(manifest.inventory.root, manifest.contents[0].path)));
let checks = 0;
const check = (condition, message) => { assert.ok(condition, message); checks++; };
const request = (path, init) => new Request('https://pair.invalid' + path, init);
const mainRequests = [];
const main = { fetch: async input => {
  mainRequests.push(new URL(input.url).pathname);
  if (new URL(input.url).pathname === '/images/og/hi3.webp') {
    return new Response(readFileSync(manifest.asset.path), { headers: { 'content-type': 'image/webp' } });
  }
  return new Response('synthetic-main', { headers: { 'x-fixture-owner': 'main' } });
} };
const env = { MAIN_SITE: main, HI3_READING_SITE: reading, HI3_READING_ENABLED: 'true', PREVIEW_MODE: 'true' };
for (const locale of ['zh', 'en', 'ja']) for (const id of [null, ...records.map(record => record.id)]) {
  const path = `/${locale}/hi3/weapons${id ? '/' + id : ''}`;
  const response = await router.fetch(request(path), env);
  check(response.status === 200, 'Paired route HTTP200');
  check(response.headers.get('x-robots-tag') === 'noindex, nofollow', 'Preview noindex');
  check(response.headers.get('cache-control') === 'no-store', 'Preview no-store');
  const html = await response.text();
  check((html.match(/<h1>/g) ?? []).length === 1, 'Single heading');
  check(html.includes('href="https://gachia.com' + path + '"'), 'Canonical');
  const disabled = await router.fetch(request(path), { ...env, HI3_READING_ENABLED: 'false' });
  check(await disabled.text() === 'synthetic-main', 'Switch-off ownership rollback');
  const production = await router.fetch(request(path), { ...env, PREVIEW_MODE: 'false' });
  check(await production.text() === 'synthetic-main', 'Production stays main');
}
for (const path of ['/api/auth/session', '/zh/hi3', '/zh/hi3/weapons/unknown', '/_next/static/test.js']) {
  check((await router.fetch(request(path), env)).headers.get('x-fixture-owner') === 'main', 'Non-reading ownership');
}
const image = await router.fetch(request('/images/og/hi3.webp'), env);
check(hash(Buffer.from(await image.arrayBuffer())) === manifest.asset.sha256, 'Shared image stays main');
for (const headers of [{ cookie: 'fixture=1' }, { authorization: 'Bearer fixture' }]) {
  check(await (await router.fetch(request('/en/hi3/weapons', { headers }), env)).text() === 'synthetic-main', 'Session ownership');
}
const filtered = await router.fetch(request('/en/hi3/weapons?q=Full%20Burn'), env);
const filteredHtml = await filtered.text();
check(filteredHtml.includes('href="/en/hi3/weapons/vermillion-liuli-full-burn"'), 'Query reaches reading');
check(!filteredHtml.includes('href="/en/hi3/weapons/volatile-sparkler"'), 'Query filters results');
check((await router.fetch(request('/en/hi3/weapons?q=a&q=b'), env)).status === 400, 'Preserve downstream invalid query');
const head = await router.fetch(request('/en/hi3/weapons', { method: 'HEAD' }), env);
check(head.status === 200 && await head.text() === '', 'HEAD through pair');
const beforeFailures = mainRequests.length;
for (const site of [undefined, { fetch: async () => { throw Error('synthetic fault'); } }]) {
  check((await router.fetch(request('/en/hi3/weapons'), { ...env, HI3_READING_SITE: site })).status === 503, 'Fault remains explicit');
}
check(mainRequests.length === beforeFailures, 'No silent fallback on fault');
const inputs = Object.keys(bundled.metafile.inputs).map(path => {
  const absolute = resolve(root, path);
  return { path: absolute, sha256: hash(readFileSync(absolute)) };
});
assert.deepEqual(inputs.map(input => input.path).sort(), expectedInputs.map(input => input.path).sort());
for (const input of expectedInputs) assert.equal(hash(readFileSync(input.path)), input.sha256, 'Router source changed during preparation');
for (const input of [manifest.bundle, manifest.asset, ...manifest.inputs]) assert.equal(hash(readFileSync(input.path)), input.sha256);
const report = { kind: 'offline_same_input_module_pair_not_service_binding_runtime', checks, passed: true,
  manifest: { path: manifestPath, sha256: hash(manifestBytes) }, inputs, driverSha256: hash(readFileSync(fileURLToPath(import.meta.url))),
  artifacts: [routerPath, readingPath].map(path => ({ path, bytes: readFileSync(path).length, sha256: hash(readFileSync(path)) })),
  serviceStarts: 0, mainRequests: mainRequests.length, productionConfigurationChanged: false,
  rollback: 'Preview switch-off delegates exact reading routes to synthetic main; not cloud rollback acceptance',
  limitations: ['Node Web API module calls, not workerd service binding or HTTP',
    'Synthetic main does not prove real main pages/auth/resources', 'Image bytes verified from local snapshot, not public delivery',
    'Reading visual/modal/auth differences remain', 'No immutable commit, renewed content approval or cloud release'],
};
writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ checks, artifacts: report.artifacts, serviceStarts: 0 }, null, 2));
