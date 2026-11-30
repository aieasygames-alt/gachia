import { describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { unstable_doesMiddlewareMatch } from 'next/experimental/testing/server';
import seed from '@gachia/data/cms/starrail-snapshot.json';
import type { StarRailUpdate } from '@gachia/data/cms/starrail-updates';
import { findPublishedStarRailEntry, isLocalizedWuwaFoundation } from '../lib/content-indexability';
import middleware, { config } from '../middleware';
import { getSitemapPaths } from '../lib/sitemap-index';
import robots from '../app/robots';
vi.mock('@/lib/starrail-publication', () => ({ loadStarRailUpdates: async () => ({ source: 'cms', updates: [] }) }));
import sitemap from '../app/sitemaps/main/sitemap';

describe('CMS index eligibility and discovery', () => {
  it('requires the exact approved language and content identity', () => {
    const doc = seed[0] as StarRailUpdate;
    expect(findPublishedStarRailEntry([doc], doc.locale, doc.kind, doc.slug)).toBe(doc);
    expect(findPublishedStarRailEntry([doc], 'ja', doc.kind, doc.slug)).toBeNull();
    expect(findPublishedStarRailEntry([], doc.locale, doc.kind, doc.slug)).toBeNull();
  });
  it('only indexes verified foundation translations', () => {
    expect(isLocalizedWuwaFoundation({}, 'zh')).toBe(true);
    expect(isLocalizedWuwaFoundation({}, 'en')).toBe(false);
    expect(isLocalizedWuwaFoundation({ nameJa: 'リリ', descriptionEn: 'Verified profile' }, 'ja')).toBe(true);
  });
  it('withdraws CMS material and guide URLs from sitemap in every language', async () => {
    const urls = (await sitemap()).map(e => e.url);
    for (const locale of ['zh', 'en', 'ja']) {
      expect(urls).not.toContain(`https://gachia.com/${locale}/starrail/guides/planar-sphere-guide`);
      expect(urls).not.toContain(`https://gachia.com/${locale}/starrail/items/immortal-flower`);
    }
    expect(urls).not.toContain('https://gachia.com/en/wuwa/characters/lili');
    expect(urls).toContain('https://gachia.com/zh/wuwa/characters/lili');
  });
  it('discovers the sixth sitemap shard through root and robots', () => {
    expect(getSitemapPaths()).toHaveLength(6);
    expect(getSitemapPaths()).toContain('/sitemaps/petit-planet/index.xml');
    expect(robots().sitemap).toContain('https://gachia.com/sitemaps/petit-planet/index.xml');
  });
  it.each(['/hi3', '/hi3/characters', '/hi3/characters/herrscher-of-origin', '/hi3/guides?from=gsc'])('matches and permanently redirects %s', path => {
    expect(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: `https://gachia.com${path}` })).toBe(true);
    const response = middleware(new NextRequest(`https://gachia.com${path}`));
    expect(response.status).toBe(301);
    expect(response.headers.get('location')).toBe(`https://gachia.com/zh${path}`);
  });
  it('keeps retired resources unavailable', () => {
    expect(middleware(new NextRequest('https://gachia.com/en/roco-cn/guides/daily-events-merchant-guide')).status).toBe(404);
  });
});
