import { createHash } from 'node:crypto';
import { GAME, fromCMS } from '../src/content.ts';

export const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
export function options(args) {
  const values = new Map();
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i], value = args[i + 1];
    if (!key?.startsWith('--') || !value || value.startsWith('--') || values.has(key)) throw new Error('Use unique --option value pairs');
    values.set(key, value);
  }
  return values;
}
export function cmsClient() {
  const origin = process.env.CMS_PETIT_PLANET_ORIGIN || 'http://127.0.0.1:3100';
  if (origin !== 'http://127.0.0.1:3100' && !/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) throw new Error('Use a loopback Payload service');
  const jwt = process.env.CMS_PETIT_PLANET_JWT;
  if (!jwt) throw new Error('Set CMS_PETIT_PLANET_JWT in the process environment; do not put credentials in arguments');
  return async (path, method = 'GET', body) => {
    const response = await fetch(new URL(path, origin), { method, headers: { authorization: `JWT ${jwt}`, origin, 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error(`Payload ${method} failed (${response.status}); no credentials logged`);
    return response.json();
  };
}
export async function getGame(api) {
  const r = await api(`/api/games?where[key][equals]=${GAME}&locale=all&depth=0&limit=2`);
  if (r.totalDocs !== r.docs.length || r.docs.length > 1) throw new Error('Ambiguous game inventory');
  const game = r.docs[0];
  if (game && (game.key !== GAME || game.legacyRegistry?.editorialGame !== 1 || game.legacyRegistry?.key !== GAME)) throw new Error('Unrecognized game registry; review before proceeding');
  return game;
}
export async function inventory(api, gameID, draft = false) {
  const rows = []; let page = 1, expected;
  for (;;) {
    const r = await api(`/api/content-records?where[game][equals]=${gameID}&locale=all&depth=0&draft=${draft}&limit=100&page=${page}&sort=id`);
    if (expected !== undefined && expected !== r.totalDocs) throw new Error('CMS inventory changed during pagination');
    expected = r.totalDocs;
    rows.push(...r.docs);
    if (!r.hasNextPage) break;
    if (++page > 100) throw new Error('CMS inventory exceeds limit');
  }
  if (rows.length !== expected || new Set(rows.map(r => r.id)).size !== expected) throw new Error('Incomplete CMS export');
  return rows;
}
export function exportApproved(rows, gameID) {
  return rows.filter(r => r._status === 'published' && r.hold === false).map(r => fromCMS(r, gameID));
}
