import { connection } from 'next/server';
import {
  parseLivePublication,
  type LivePublication,
  type LiveUpdate,
  type LiveUpdateGameId,
  type LiveUpdateLocale,
} from '@gachia/data/cms/live-updates';
import { getD1 } from './db';

export interface GameLiveResult {
  source: 'cms' | 'none';
  updates: LiveUpdate[];
}

export async function getGameLivePublication(
  gameId: LiveUpdateGameId,
  db: D1Database = getD1(),
): Promise<LivePublication | null> {
  const row = await db
    .prepare('SELECT payload FROM cms_game_live_publication WHERE game_id = ?')
    .bind(gameId)
    .first<{ payload: string }>();
  if (!row) return null;
  return parseLivePublication(gameId, JSON.parse(row.payload));
}

export async function writeGameLivePublication(
  gameId: LiveUpdateGameId,
  publication: LivePublication,
  db: D1Database = getD1(),
): Promise<{ revision: number; count: number } | null> {
  const payload = JSON.stringify(publication);
  const publishedAt = new Date().toISOString();
  await db
    .prepare(
      `INSERT INTO cms_game_live_publication (game_id, revision, payload, published_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(game_id) DO UPDATE SET
         revision = excluded.revision,
         payload = excluded.payload,
         published_at = excluded.published_at
       WHERE excluded.revision > cms_game_live_publication.revision`,
    )
    .bind(gameId, publication.revision, payload, publishedAt)
    .run();

  const current = await db
    .prepare('SELECT revision, payload FROM cms_game_live_publication WHERE game_id = ?')
    .bind(gameId)
    .first<{ revision: number; payload: string }>();

  if (!current || current.revision !== publication.revision || current.payload !== payload) {
    return null;
  }
  return { revision: publication.revision, count: publication.docs.length };
}

export async function loadGameLiveUpdates(
  gameId: LiveUpdateGameId,
  locale: LiveUpdateLocale,
): Promise<GameLiveResult> {
  try {
    await connection();
  } catch {
    // Allow standalone SSR/unit tests outside Next.js request context.
  }
  try {
    const publication = await getGameLivePublication(gameId);
    if (publication) {
      return {
        source: 'cms',
        updates: publication.docs.filter((doc) => doc.locale === locale),
      };
    }
  } catch {
    console.error(JSON.stringify({ event: 'game_live_publication_unavailable', gameId }));
  }
  return { source: 'none', updates: [] };
}
