import { timingSafeEqual } from 'node:crypto';
import {
  isLiveUpdateGame,
  isLiveUpdateLocale,
  LIVE_PUBLICATION_BYTES,
  parseLivePublication,
  type LiveUpdateGameId,
} from '@gachia/data/cms/live-updates';
import { getGameLivePublication, writeGameLivePublication } from '@/lib/game-live-publication';

export const dynamic = 'force-dynamic';

const headers = {
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
};
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers });

function isAuthorized(request: Request, gameId: LiveUpdateGameId): boolean {
  const gameTokenKey = `${gameId.toUpperCase()}_PUBLISH_TOKEN`;
  const secret = process.env[gameTokenKey] || process.env.LIVE_UPDATES_PUBLISH_TOKEN;
  if (!secret) return false;
  const actual = Buffer.from(request.headers.get('authorization') ?? '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function GET(
  request: Request,
  context: { params: Promise<{ gameId: string }> },
) {
  const { gameId } = await context.params;
  if (!isLiveUpdateGame(gameId)) {
    return reply({ error: 'Unsupported live game' }, 404);
  }
  const locale = new URL(request.url).searchParams.get('locale') ?? 'zh';
  if (!isLiveUpdateLocale(locale)) {
    return reply({ error: 'Invalid locale' }, 400);
  }
  try {
    const publication = await getGameLivePublication(gameId);
    if (!publication) {
      return reply({ gameId, revision: 0, initialized: false, docs: [], hasNextPage: false });
    }
    return reply({
      gameId,
      revision: publication.revision,
      initialized: true,
      docs: publication.docs.filter((doc) => doc.locale === locale),
      hasNextPage: false,
    });
  } catch {
    return reply({ error: 'Publication unavailable' }, 503);
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ gameId: string }> },
) {
  const { gameId } = await context.params;
  if (!isLiveUpdateGame(gameId)) {
    return reply({ error: 'Unsupported live game' }, 404);
  }
  if (!isAuthorized(request, gameId)) {
    return reply({ error: 'Unauthorized' }, 401);
  }
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return reply({ error: 'JSON required' }, 415);
  }
  const reader = request.body?.getReader();
  if (!reader) {
    return reply({ error: 'Body required' }, 400);
  }
  let size = 0;
  const chunks: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > LIVE_PUBLICATION_BYTES) {
      await reader.cancel();
      return reply({ error: 'Publication too large' }, 413);
    }
    chunks.push(value);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return reply({ error: 'Invalid JSON' }, 400);
  }
  const publication = parseLivePublication(gameId, parsed);
  if (!publication) {
    return reply({ error: 'Invalid published content' }, 400);
  }
  try {
    const saved = await writeGameLivePublication(gameId, publication);
    if (!saved) {
      return reply({ error: 'Newer publication already exists' }, 409);
    }
    return reply({ ok: true, gameId, revision: saved.revision, count: saved.count });
  } catch {
    return reply({ error: 'Publication storage unavailable' }, 503);
  }
}
