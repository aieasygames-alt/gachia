import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { TierListSchema } from '@gachia/core';
import { tierLists } from '@gachia/data/games/ananta/tier-lists';
import { getTierListGroups } from '../lib/game-data/tier-lists';
import { AnantaTierReviewPage, anantaTierMetadata } from '../app/[lang]/[game]/tier-list/ananta-tier-review';

vi.mock('@/lib/i18n/navigation', async () => {
  const { createElement } = await import('react');
  return { Link: (props: { href: string; children: import('react').ReactNode }) => createElement('a', props) };
});

describe('Ananta independent tier withdrawal', () => {
  it('retains ten identities and locale readers with explicit unrated values accepted by the contract', () => {
    const ids = ['captain', 'aileen', 'ringo', 'seymour', 'taffy', 'bansy', 'lykaia', 'dila', 'mechanika', 'alan'];
    expect(tierLists.map(list => list.locale)).toEqual(['zh', 'en', 'ja']);
    for (const list of tierLists) {
      expect(TierListSchema.safeParse(list).success).toBe(true);
      expect(list.entries.map(entry => entry.characterId)).toEqual(ids);
      expect(list.entries.every(entry => entry.tier === 'unrated' && entry.role === 'unconfirmed')).toBe(true);
    }
    for (const rank of ['SS', 'S', 'A', 'B', 'C', 'D']) {
      expect(TierListSchema.safeParse({ ...tierLists[0], entries: [{ characterId: 'existing', tier: rank }] }).success).toBe(true);
    }
    expect(TierListSchema.safeParse({ ...tierLists[0], entries: [{ characterId: 'invalid', tier: 'invented' }] }).success).toBe(false);
  });

  it.each(['zh', 'en', 'ja'] as const)('renders evidence status, sources and usable guide links without ranked cards in %s', async locale => {
    const html = renderToStaticMarkup(createElement(AnantaTierReviewPage, { locale }));
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toContain(anantaTierMetadata(locale).title);
    expect(html).toContain('10 ');
    expect(html.match(/<details[ >]/g)).toHaveLength(3);
    expect(html).toContain('https://store.steampowered.com/app/4814120/ANANTA/');
    expect(html).toContain('/ananta/guides/esper-tier-advanced-guide');
    expect(html).toContain('/ananta/guides/esper-progression-guide');
    expect(html).not.toContain('/ananta/characters/');
    expect(html).not.toContain('Best Characters');
    expect(html).not.toContain('SS/S/A/B分级 | 攻略');
    expect(await getTierListGroups('ananta', locale)).toEqual([]);
  });
});
