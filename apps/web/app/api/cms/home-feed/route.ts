import { timingSafeEqual } from 'node:crypto';
import { homeSettingsSchema, homeSourceSchema, HOME_FEED_MAX_BYTES } from '@gachia/core/home-feed';
import { getHomeFeed } from '@/lib/home-feed';
import { feedLocale } from '@/lib/home-feed-adapters';
import { readHomeFeedStore, writeHomeFeedStore } from '@/lib/home-feed-store';

export const dynamic = 'force-dynamic';
const headers = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
const reply = (value: unknown, status = 200) => Response.json(value, { status, headers });

function authorized(request: Request) {
  const secret = process.env.HOME_FEED_PUBLISH_TOKEN;
  const actual = Buffer.from(request.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret ?? ''}`);
  return Boolean(secret && actual.length === expected.length && timingSafeEqual(actual, expected));
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  if (url.searchParams.get('view') === 'publication') {
    if (!authorized(request)) return reply({ error: 'Unauthorized' }, 401);
    try { return reply(await readHomeFeedStore()); }
    catch { return reply({ error: 'Publication storage unavailable' }, 503); }
  }
  const locale = feedLocale(url.searchParams.get('locale') ?? 'zh');
  if (!locale) return reply({ error: 'Invalid locale' }, 400);
  try { return reply(await getHomeFeed(locale)); }
  catch { return reply({ error: 'Home feed unavailable' }, 503); }
}

export async function PUT(request: Request) {
  if (!authorized(request)) return reply({ error: 'Unauthorized' }, 401);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'JSON required' }, 415);
  const reader = request.body?.getReader();
  if (!reader) return reply({ error: 'Body required' }, 400);
  const chunks: Uint8Array[] = []; let size = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    size += value.length;
    if (size > HOME_FEED_MAX_BYTES) { await reader.cancel(); return reply({ error: 'Projection too large' }, 413); }
    chunks.push(value);
  }
  let body;
  try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { return reply({ error: 'Invalid JSON' }, 400); }
  if (!body || Object.keys(body).sort().join(',') !== 'baseRevision,source,sourceRevision,value'
    || !Number.isSafeInteger(body.baseRevision) || body.baseRevision < 0 || body.baseRevision >= Number.MAX_SAFE_INTEGER
    || !Number.isSafeInteger(body.sourceRevision) || body.sourceRevision <= 0) return reply({ error: 'Invalid revision envelope' }, 400);
  const parsed = body.source === '@settings' ? homeSettingsSchema.safeParse(body.value) : homeSourceSchema.safeParse(body.value);
  if (!parsed.success || (body.source !== '@settings' && (body.source !== body.value.gameId || body.sourceRevision !== body.value.sourceRevision
    || ['starrail', 'petit-planet', 'genshin', 'nte'].includes(body.source)))) return reply({ error: 'Invalid approved projection or owner' }, 400);
  try {
    // Pins can reference only currently published, visible content in their own language.
    if (body.source === '@settings') {
      const settings = homeSettingsSchema.parse(parsed.data);
      const feeds = await Promise.all((['zh', 'en', 'ja'] as const).map(lang => getHomeFeed(lang)));
      if (settings.featured.some(pin => !feeds.some(feed => feed.entries.some(doc => doc.locale === pin.locale && doc.contentId === pin.contentId)))) {
        return reply({ error: 'Featured target is not currently published' }, 422);
      }
    }
    const saved = await writeHomeFeedStore(body.source, body.baseRevision, body.sourceRevision, parsed.data);
    if (!saved) return reply({ error: 'Publication changed or upstream revision is stale' }, 409);
    return reply({ ok: true, source: saved.source, revision: saved.revision, sourceRevision: saved.source_revision });
  } catch { return reply({ error: 'Publication storage unavailable' }, 503); }
}
