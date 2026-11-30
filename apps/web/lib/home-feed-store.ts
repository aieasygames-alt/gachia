import { homeSettingsSchema, homeSourceSchema, type HomeSettings, type HomeSource } from '@gachia/core/home-feed';
import { getD1 } from './db';

export type StoredHomeFeed = { source: string; revision: number; source_revision: number; payload: string; published_at: string };
export async function readHomeFeedStore(db: D1Database = getD1()) {
  const result = await db.prepare('SELECT source, revision, source_revision, payload, published_at FROM cms_home_feed').all<StoredHomeFeed>();
  const sources: Array<{ revision: number; value: HomeSource }> = [];
  let settings: HomeSettings = { featured: [] };
  let settingsRevision = 0;
  for (const row of result.results) {
    const value: unknown = JSON.parse(row.payload);
    if (row.source === '@settings') { settings = homeSettingsSchema.parse(value); settingsRevision = row.revision; }
    else sources.push({ revision: row.revision, value: homeSourceSchema.parse(value) });
  }
  return { sources, settings, settingsRevision };
}

export async function writeHomeFeedStore(source: string, baseRevision: number, sourceRevision: number, value: HomeSource | HomeSettings, db: D1Database = getD1()) {
  const payload = JSON.stringify(value);
  const next = baseRevision + 1;
  // Both the pointer and upstream publication sequence must advance. Retries are exact-byte idempotent.
  await db.prepare(`INSERT INTO cms_home_feed (source, revision, source_revision, payload, published_at)
    SELECT ?, ?, ?, ?, ? WHERE ? = 0 OR EXISTS (SELECT 1 FROM cms_home_feed WHERE source = ? AND revision = ?)
    ON CONFLICT(source) DO UPDATE SET revision = excluded.revision, source_revision = excluded.source_revision,
      payload = excluded.payload, published_at = excluded.published_at
    WHERE cms_home_feed.revision = ? AND excluded.source_revision > cms_home_feed.source_revision`)
    .bind(source, next, sourceRevision, payload, new Date().toISOString(), baseRevision, source, baseRevision, baseRevision).run();
  const current = await db.prepare('SELECT source, revision, source_revision, payload, published_at FROM cms_home_feed WHERE source = ?')
    .bind(source).first<StoredHomeFeed>();
  if (!current || current.revision !== next || current.source_revision !== sourceRevision || current.payload !== payload) return null;
  return current;
}
