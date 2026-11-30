import { timingSafeEqual } from 'node:crypto';
import { GAME, MAX_BYTES, parseDocs, parseSync, type Publication } from './content.ts';
import { renderPage } from './render.ts';

const API = '/api/cms/petit-planet';
const json = (value: unknown, status = 200) => Response.json(value, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
type Runtime = Env & { PETIT_PLANET_PUBLISH_TOKEN?: string };

async function authorized(request: Request, secret?: string) {
  if (!secret || secret.length < 32) return false;
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(request.headers.get('authorization') || '')),
    crypto.subtle.digest('SHA-256', encoder.encode(`Bearer ${secret}`)),
  ]);
  return timingSafeEqual(new Uint8Array(a), new Uint8Array(b));
}

async function boundedJSON(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('JSON body required');
  const chunks: Uint8Array[] = []; let length = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.length;
    if (length > MAX_BYTES) { await reader.cancel(); throw new RangeError('Publication too large'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}

export async function readPublication(env: Runtime): Promise<Publication | null> {
  const row = await env.CONTENT_DB.prepare('SELECT revision, payload, synced_at FROM petit_planet_publication WHERE id = 1')
    .first<{ revision: number; payload: string; synced_at: string }>();
  if (!row) return null;
  return { revision: row.revision, docs: parseDocs(JSON.parse(row.payload)), syncedAt: row.synced_at };
}

async function api(request: Request, env: Runtime) {
  if (request.method === 'GET' || request.method === 'HEAD') {
    const p = await readPublication(env);
    return json(p ? { ...p, game: GAME, locale: 'zh', initialized: true } : { revision: 0, docs: [], initialized: false });
  }
  if (request.method !== 'PUT') return new Response(null, { status: 405, headers: { allow: 'GET, HEAD, PUT' } });
  if (!await authorized(request, env.PETIT_PLANET_PUBLISH_TOKEN)) return json({ error: 'Unauthorized' }, 401);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return json({ error: 'JSON required' }, 415);
  let input;
  try { input = parseSync(await boundedJSON(request)); }
  catch (error) { return json({ error: error instanceof Error ? error.message : 'Invalid content' }, error instanceof RangeError ? 413 : 400); }
  const payload = JSON.stringify(input.docs);
  const now = new Date().toISOString();
  const saved = await env.CONTENT_DB.prepare(`INSERT INTO petit_planet_publication (id, revision, payload, synced_at)
    SELECT 1, ?, ?, ? WHERE ? = 0 OR EXISTS (SELECT 1 FROM petit_planet_publication WHERE id = 1)
    ON CONFLICT(id) DO UPDATE SET revision=excluded.revision, payload=excluded.payload, synced_at=excluded.synced_at
    WHERE petit_planet_publication.revision = ? RETURNING revision`)
    .bind(input.baseRevision + 1, payload, now, input.baseRevision, input.baseRevision).first<{ revision: number }>();
  if (!saved) {
    const current = await readPublication(env);
    if (current?.revision === input.baseRevision + 1 && JSON.stringify(current.docs) === payload) {
      return json({ ok: true, revision: current.revision, count: current.docs.length, alreadyApplied: true });
    }
    return json({ error: 'Publication changed; read the current revision before retrying' }, 409);
  }
  return json({ ok: true, revision: saved.revision, count: input.docs.length });
}

export default {
  async fetch(request: Request, env: Runtime): Promise<Response> {
    const url = new URL(request.url);
    try {
      let response: Response;
      if (url.pathname === API) response = await api(request, env);
      else if (!['GET', 'HEAD'].includes(request.method)) response = new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
      else if (['/_games/petit-planet/site.css', '/_games/petit-planet/site.js', '/_games/petit-planet/cover.png', '/_games/petit-planet/logo.webp'].includes(url.pathname)) {
        response = await env.ASSETS.fetch(new Request(new URL(url.pathname.slice('/_games/petit-planet'.length), request.url), request));
      } else if (url.pathname === '/robots.txt') {
        response = new Response(env.PREVIEW_MODE === 'true' ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nSitemap: https://gachia.com/sitemaps/petit-planet/index.xml\n');
      } else {
        const p = await readPublication(env);
        response = renderPage(url.pathname, p, env.PUBLIC_ORIGIN);
      }
      const headers = new Headers(response.headers);
      headers.set('x-content-type-options', 'nosniff');
      headers.set('referrer-policy', 'strict-origin-when-cross-origin');
      if (env.PREVIEW_MODE === 'true' || url.hostname !== new URL(env.PUBLIC_ORIGIN).hostname) headers.set('x-robots-tag', 'noindex, nofollow');
      if (headers.get('content-type')?.includes('text/html')) {
        headers.set('content-security-policy', "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
      }
      return new Response(request.method === 'HEAD' ? null : response.body, { status: response.status, headers });
    } catch (error) {
      console.error(JSON.stringify({ event: 'petit_planet_unavailable', message: error instanceof Error ? error.name : 'UnknownError' }));
      return json({ error: 'Content temporarily unavailable' }, 503);
    }
  },
} satisfies ExportedHandler<Runtime>;
