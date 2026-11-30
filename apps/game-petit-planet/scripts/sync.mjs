import { open, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { GAME, parseDocs } from '../src/content.ts';
import { cmsClient, digest, exportApproved, getGame, inventory, options } from './cms-api.mjs';

const opts = options(process.argv.slice(2));
for (const key of opts.keys()) if (!['--output', '--allow-empty', '--plan', '--pin', '--origin', '--receipt'].includes(key)) throw new Error(`Unknown option ${key}`);
const api = cmsClient();
const game = await getGame(api);
if (!game) throw new Error('Petit Planet game is not registered');
const rows = await inventory(api, game.id);
const docs = parseDocs(exportApproved(rows, game.id));
if (docs.length === 0 && opts.get('--allow-empty') !== 'true') throw new Error('No approved content. For intentional withdrawal use --allow-empty true');
const inventorySHA256 = digest(rows);
const origin = opts.get('--origin') || process.env.PETIT_PLANET_PUBLISH_ORIGIN;
if (!origin && !opts.has('--output')) throw new Error('Set PETIT_PLANET_PUBLISH_ORIGIN or provide --output for a local export');
let baseRevision = 0;
let target;
if (origin) {
  const u = new URL(origin);
  if (u.origin !== origin || u.username || u.password || (u.protocol !== 'https:' && !(u.protocol === 'http:' && u.hostname === '127.0.0.1'))) throw new Error('Invalid publication origin');
  target = new URL('/api/cms/petit-planet', origin);
  const r = await fetch(target, { cache: 'no-store', signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`Cannot read target publication (${r.status})`);
  const current = await r.json();
  if (!Number.isSafeInteger(current.revision) || current.revision < 0) throw new Error('Invalid remote revision');
  baseRevision = current.revision;
}
const publication = { schemaVersion: 1, game: GAME, locale: 'zh', baseRevision, docs };
const publicationSHA256 = digest(publication);
if (digest(await inventory(api, game.id)) !== inventorySHA256) throw new Error('CMS changed during export; retry from current content');
if (opts.has('--output')) {
  await writeFile(resolve(opts.get('--output')), JSON.stringify(publication, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify({ ok: true, mode: 'export-only', publicationSHA256, count: docs.length }));
} else if (opts.get('--plan') === 'true') {
  console.log(JSON.stringify({ mode: 'plan', origin, baseRevision, publicationSHA256, count: docs.length }));
} else {
  if (opts.get('--pin') !== publicationSHA256) throw new Error('Run sync --plan true first, review the complete change, then use its --pin');
  const token = process.env.PETIT_PLANET_PUBLISH_TOKEN;
  if (!token || token.length < 32) throw new Error('Set the dedicated PETIT_PLANET_PUBLISH_TOKEN in the process environment');
  // Reserve the receipt before changing remote content, so a reused path cannot
  // turn a successful publication into a late local EEXIST failure.
  const receiptFile = opts.has('--receipt') ? await open(resolve(opts.get('--receipt')), 'wx', 0o600) : null;
  try {
  const r = await fetch(target, { method: 'PUT', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify(publication), signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`Publication rejected (${r.status}); CMS remains saved`);
  const receipt = await r.json();
  const check = await fetch(target, { cache: 'no-store', signal: AbortSignal.timeout(20000) });
  if (!check.ok) throw new Error('Publication sent; public readback failed');
  const current = await check.json();
  if (current.revision !== receipt.revision || digest(parseDocs(current.docs)) !== digest(docs)) throw new Error('Public revision/content differs; inspect before retrying');
  const result = { ...receipt, origin, publicationSHA256, inventorySHA256, urls: docs.map(d => `${origin}/zh/${GAME}/guides/${d.slug}`) };
  if (receiptFile) await receiptFile.writeFile(JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result, null, 2));
  } finally { await receiptFile?.close(); }
}
