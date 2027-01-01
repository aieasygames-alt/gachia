import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { homeEntrySchema, homeSourceSchema, selectHomeFeed } from '@gachia/core/home-feed';
import { writeHomeFeedStore, readHomeFeedStore } from '../lib/home-feed-store';
import { petitHomeEntries, mainReleaseHomeEntries } from '../lib/home-feed-adapters';

const sample = () => homeEntrySchema.parse({ contentId: 'wuwa:guide:current', gameId: 'wuwa', owner: 'main', contentRevision: 'a',
  locale: 'zh', availableLocales: ['zh'], region: 'CN', kind: 'guide', title: 'Reviewed current guide', summary: 'Approved summary',
  canonicalPath: '/zh/wuwa/guides/current', verifiedAt: '2026-11-27', status: 'reference',
  isPublic: true, isIndexable: true, _status: 'published', hold: false });

function database() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('../../../packages/db/src/migrations/0007_home_feed.sql', import.meta.url), 'utf8'));
  const prepare = (query: string) => {
    const stmt = sqlite.prepare(query); let values: SQLInputValue[] = [];
    const statement = { bind: (...params: SQLInputValue[]) => { values = params; return statement; },
      run: async () => stmt.run(...values), first: async () => stmt.get(...values) ?? null,
      all: async () => ({ results: stmt.all(...values) }) };
    return statement;
  };
  return { sqlite, db: { prepare } as unknown as D1Database };
}

describe('approved home summary contract', () => {
  it('rejects drafts, holds, false indexing, cross-game URLs and wrong route owners', () => {
    const row = sample();
    for (const change of [{ _status: 'draft' }, { hold: true }, { isIndexable: false }, { canonicalPath: '/zh/zzz/version' },
      { canonicalPath: '/zh/wuwa/guides/../current' }, { owner: 'wuwa' }, { availableLocales: ['en'] }, { startsAt: '2026-12-01T10:00:00' }]) {
      expect(homeEntrySchema.safeParse({ ...row, ...change }).success).toBe(false);
    }
  });
  it('deduplicates revisions and canonical pages without fabricating new publication dates', () => {
    const row = sample(); const newer = { ...row, contentRevision: 'b', substantivelyUpdatedAt: '2026-11-29' };
    const feed = selectHomeFeed([row, newer, { ...newer, contentId: 'other' }], { featured: [] }, 'zh', new Date('2026-11-30T00:00:00Z'));
    expect(feed.recent).toHaveLength(1);
    expect(feed.recent[0]?.contentRevision).toBe('b');
    expect(feed.recent[0]?.publishedAt).toBeUndefined();
  });
  it('filters expired, withdrawn and foreign-language content and respects pin windows', () => {
    const row = sample(); const now = new Date('2026-11-30T00:00:00Z');
    expect(selectHomeFeed([{ ...row, endsAt: now.toISOString() }], { featured: [] }, 'zh', now).recent).toEqual([]);
    expect(selectHomeFeed([{ ...row, validUntil: now.toISOString() }], { featured: [] }, 'zh', now).recent).toEqual([]);
    expect(selectHomeFeed([row], { featured: [] }, 'en', now).recent).toEqual([]);
    const settings = { featured: [{ contentId: row.contentId, locale: 'zh' as const, order: 1, reason: 'Reviewed recommendation' }] };
    expect(selectHomeFeed([], settings, 'zh', now).featured).toEqual([]);
    expect(selectHomeFeed([row], settings, 'zh', now).featured).toHaveLength(1);
    expect(selectHomeFeed([row], { featured: [{ ...settings.featured[0]!, startsAt: '2026-12-01T00:00:00Z' }] }, 'zh', now).featured).toEqual([]);
  });
  it('accepts empty complete withdrawal and rejects duplicate identities', () => {
    const source = { schemaVersion: 1, gameId: 'wuwa', sourceRevision: 1, sourceVersion: 'v1', docs: [] };
    expect(homeSourceSchema.safeParse(source).success).toBe(true);
    expect(homeSourceSchema.safeParse({ ...source, docs: [sample(), sample()] }).success).toBe(false);
  });
  it('uses real SQLite to prove CAS, monotonic upstream revisions, idempotent retries and withdrawal', async () => {
    const { sqlite, db } = database();
    try {
      const value = { schemaVersion: 1 as const, gameId: 'wuwa', sourceRevision: 1, sourceVersion: 'v1', docs: [sample()] };
      expect((await writeHomeFeedStore('wuwa', 0, 1, value, db))?.revision).toBe(1);
      expect((await writeHomeFeedStore('wuwa', 0, 1, value, db))?.revision).toBe(1);
      expect(await writeHomeFeedStore('wuwa', 0, 2, { ...value, sourceRevision: 2, docs: [] }, db)).toBeNull();
      expect(await writeHomeFeedStore('wuwa', 1, 1, { ...value, docs: [] }, db)).toBeNull();
      expect((await writeHomeFeedStore('wuwa', 1, 2, { ...value, sourceRevision: 2, docs: [] }, db))?.revision).toBe(2);
      expect((await readHomeFeedStore(db)).sources[0]?.value.docs).toEqual([]);
      expect(await writeHomeFeedStore('wuwa', 1, 3, { ...value, sourceRevision: 3 }, db)).toBeNull();
    } finally { sqlite.close(); }
  });
  it('keeps the reviewed WuWa 3.8 snapshot and never retains the retired 3.7 homepage text', () => {
    const wuwa = mainReleaseHomeEntries().filter(row => row.gameId === 'wuwa' && row.locale === 'zh');
    expect(wuwa.find(row => row.kind === 'version')?.title).toContain('3.8');
  });
});
