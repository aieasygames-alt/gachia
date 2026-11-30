import { readFile } from 'node:fs/promises';
import { GAME, draftInput, fromCMS } from '../src/content.ts';
import { cmsClient, digest, getGame, inventory, options } from './cms-api.mjs';

const [command, ...args] = process.argv.slice(2);
const opts = options(args);
for (const key of opts.keys()) if (!['--input', '--pin', '--id', '--note'].includes(key)) throw new Error(`Unknown option ${key}`);
async function input() {
  const p = opts.get('--input');
  if (!p) throw new Error('Provide --input path');
  return draftInput(JSON.parse(await readFile(p, 'utf8')));
}
async function main() {
  if (command === 'plan') {
    const value = await input();
    return { command, game: GAME, slug: value.slug, inputSHA256: digest(value), createsPublishedContent: false };
  }
  const api = cmsClient();
  let game = await getGame(api);
  if (command === 'provision') {
    if (game) return { ok: true, gameID: game.id, alreadyExists: true };
    const r = await api('/api/games?locale=zh', 'POST', { key: GAME, name: '星布谷地', region: '按每篇来源标明适用范围', legacyRegistry: { editorialGame: 1, key: GAME, origin: 'new-editorial-game', createdAt: new Date().toISOString() } });
    game = await getGame(api);
    if (!game || game.id !== r.doc.id) throw new Error('Game creation verification failed');
    return { ok: true, gameID: game.id };
  }
  if (!game) throw new Error('Run cms provision before creating content');
  if (command === 'inventory') {
    const rows = await inventory(api, game.id, true);
    return { gameID: game.id, records: rows.map(r => ({ id: r.id, stableKey: r.stableKey, status: r._status, hold: r.hold, revisionSHA256: digest(r) })) };
  }
  if (command === 'draft') {
    const value = await input();
    if (opts.get('--pin') !== digest(value)) throw new Error('Input changed; use the inputSHA256 from cms plan');
    const stableKey = `${GAME}:zh:${value.slug}`;
    const matches = (await inventory(api, game.id, true)).filter(r => r.stableKey === stableKey);
    if (matches.length > 1) throw new Error('Duplicate article identity');
    const existing = matches[0];
    if (existing && String(existing.id) !== opts.get('--id')) throw new Error('Existing article: specify its --id to save a new draft');
    if (!existing && opts.has('--id')) throw new Error('Cannot update a missing article');
    if (existing) fromCMS({ ...existing, _status: 'published', hold: false }, game.id);
    const body = { title: value.title, body: value.body, reviewEvidence: value.meta, _status: 'draft', hold: true };
    const saved = existing
      ? await api(`/api/content-records/${existing.id}?draft=true&locale=zh`, 'PATCH', body)
      : await api('/api/content-records?draft=true&locale=zh', 'POST', { ...body, game: game.id, stableKey,
        kind: 'guides', legacyId: value.slug, legacyPath: `/zh/${GAME}/guides/${value.slug}`, bodyFormat: 'plain',
        sourceRecord: { petitPlanetEditorial: 1, game: GAME, locale: 'zh', slug: value.slug, createdFrom: 'verified-editorial-input' } });
    const r = await api(`/api/content-records/${saved.doc.id}?draft=true&locale=all&depth=0`);
    if (r._status !== 'draft' || r.hold !== true) throw new Error('Draft verification failed');
    return { ok: true, id: r.id, status: r._status, hold: r.hold, revisionSHA256: digest(r), adminURL: `http://127.0.0.1:3100/admin/collections/content-records/${r.id}` };
  }
  if (command === 'review' || command === 'approve') {
    const id = opts.get('--id'); if (!/^\d+$/.test(id || '')) throw new Error('Provide --id');
    const r = await api(`/api/content-records/${id}?draft=true&locale=all&depth=0`);
    const article = fromCMS({ ...r, _status: 'published', hold: false }, game.id);
    if (command === 'review') return { id: r.id, revisionSHA256: digest(r), article };
    if (opts.get('--pin') !== digest(r) || !opts.get('--note')?.trim()) throw new Error('Approval requires current revisionSHA256 and --note after source review');
    // Payload enforces admin/reviewer publication permissions. Keep provenance and identity unchanged.
    await api(`/api/content-records/${id}?locale=zh`, 'PATCH', { _status: 'published', hold: false });
    const published = await api(`/api/content-records/${id}?draft=false&locale=all&depth=0`);
    if (digest(fromCMS(published, game.id)) !== digest(article)) throw new Error('Published article verification failed');
    return { ok: true, id: r.id, status: published._status, hold: published.hold, note: opts.get('--note'), articleSHA256: digest(article) };
  }
  throw new Error('Usage: cms plan|provision|inventory|draft|review|approve [--input file] [--pin sha256] [--id id] [--note text]');
}
console.log(JSON.stringify(await main(), null, 2));
