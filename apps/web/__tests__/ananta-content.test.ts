import anantaGuides from '../public/data/ananta/raw-guides.json';
import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import middleware from '../middleware';

describe('Ananta content governance', () => {
  it('keeps acquisition and spending claims within the available official evidence', () => {
    const guide = anantaGuides.find((item) => item.id === 'gacha-strategy-guide');

    expect(guide).toBeDefined();
    expect(guide?.titleEn).toContain('No-Gacha');
    expect(guide?.contentEn).toContain('In-App Purchases');
    expect(guide?.contentEn).toContain('do not provide complete character-acquisition');
    expect(guide?.contentEn).toContain('https://store.steampowered.com/app/4814120/ANANTA/');
    expect(guide?.faq?.[1]?.answer).toContain('Official rates, guarantees and price rules sufficient for calculation were not obtained');
    expect(guide?.contentEn).not.toContain('Limited Wish');
    expect(guide?.contentEn).not.toContain('90 pity');
  });

  it.each(['zh', 'en', 'ja'])('keeps refreshed HTML and prefetched RSC on the same publication in %s', locale => {
    for (const suffix of ['/items', '/items/novice-trigger-guide', '/items/advanced-trigger-guide', '/items/elite-trigger-guide', '/items/faint-chaos-shard', '/items/glowing-chaos-shard', '/items/radiant-chaos-shard', '/items/nova-coin', '/items/anomaly-crystal', '/items/pure-anomaly-crystal', '/items/pristine-anomaly-core', '/items/urban-spirit-fragment', '/items/urban-spirit-crystal', '/items/chaos-tainted-fang', '/items/surge-conductor', '/items/spark-ember', '/items/psyche-prism', '/items/void-essence', '/items/bloom-petal', '/items/nova-city-specialty', '/items/trigger-permit', '', '/characters', '/characters/captain', '/characters/seymour', '/characters/taffy', '/characters/aileen', '/characters/ringo', '/characters/bansy', '/characters/lykaia', '/characters/dila', '/characters/mechanika', '/characters/alan', '/version', '/download', '/guides', '/tier-list', '/guides/download-install-guide', '/guides/release-date-beta-pc-faq', '/guides/version-roadmap-guide', '/guides/beginner-guide', '/guides/combat-system-guide', '/guides/pvp-arena-guide', '/guides/anomaly-attribute-guide', '/guides/advanced-combat-guide', '/guides/gear-system-guide', '/guides/esper-tier-list-guide', '/guides/esper-tier-advanced-guide', '/guides/team-building-guide', '/guides/preregistration-no-gacha-guide', '/guides/gacha-strategy-guide', '/guides/gameplay-city-no-gacha-comparison-faq', '/guides/nova-city-exploration-guide', '/guides/nova-city-advanced-guide', '/guides/esper-progression-guide', '/guides/farming-efficiency-guide']) {
      for (const headers of [new Headers(), new Headers({ RSC: '1', 'Next-Router-Prefetch': '1' })]) {
        const response = middleware(new NextRequest(`https://gachia.com/${locale}/ananta${suffix}`, { headers }));
        expect(response.headers.get('cache-control'), suffix).toBe('no-store');
      }
    }
    const other = middleware(new NextRequest(`https://gachia.com/${locale}/ananta/items/unreviewed-material`));
    expect(other.headers.get('cache-control')).toContain('public');
  });
});
