import { getCloudflareContext } from '@opennextjs/cloudflare';

export interface LiveUpdateItem {
  slug: string;
  locale: string;
  kind: string;
  title: string;
  summary: string;
  region: string;
  checkedAt: string;
  currentVersion?: string;
  releaseDate?: string;
  facts: Array<{ text: string }>;
  boundary: string;
  sources: Array<{ url: string }>;
}

interface D1Like {
  prepare(query: string): {
    bind(...values: unknown[]): {
      first<T = Record<string, unknown>>(): Promise<T | null>;
    };
  };
}

export async function readLiveUpdates(gameId: string, locale: string): Promise<LiveUpdateItem[]> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const db = (ctx.env as { DB?: D1Like } | undefined)?.DB;
    if (!db) return [];
    const row = await db
      .prepare('SELECT payload FROM cms_game_live_publication WHERE game_id = ? LIMIT 1')
      .bind(gameId)
      .first<{ payload?: string }>();
    if (!row?.payload) return [];
    const parsed = JSON.parse(row.payload) as { docs?: unknown };
    if (!Array.isArray(parsed.docs)) return [];
    return parsed.docs.filter(
      (doc): doc is LiveUpdateItem =>
        Boolean(doc) && typeof doc === 'object' && (doc as LiveUpdateItem).locale === locale,
    );
  } catch {
    return [];
  }
}
