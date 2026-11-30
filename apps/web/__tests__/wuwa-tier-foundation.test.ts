import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getTierListCharacterName, type TierListClientCharacter } from '@/lib/game-data/tier-list-client-data';
import { filterWuWaTierCharacters, groupWuWaTierCharacters, WUWA_TIER_ORDER } from '@/lib/wuwa-tier-list';

const rows: TierListClientCharacter[] = JSON.parse(readFileSync(new URL('../public/data-client/tier-list-wuwa.json', import.meta.url), 'utf8'));

describe('WuWa published foundation tier consumers', () => {
  it('keeps all 53 identities visible and never assigns Lili a fabricated tier', () => {
    expect(rows).toHaveLength(53);
    expect(new Set(rows.map(row => row.id)).size).toBe(53);
    const groups = groupWuWaTierCharacters(rows);
    expect(groups.unranked?.map(row => row.id)).toContain('lili');
    expect(WUWA_TIER_ORDER.flatMap(tier => groups[tier] ?? [])).toHaveLength(53);
    expect(rows.find(row => row.id === 'lili')).toMatchObject({ name: '莉莉', image: '/images/wuwa/characters/lili.webp' });
    expect(rows.find(row => row.id === 'lili')?.tierRank).toBeUndefined();
    expect(rows.find(row => row.id === 'lili')?.tierReason).toBeUndefined();
  });

  it('searches a profile without English or Japanese names and applies element filters', () => {
    expect(filterWuWaTierCharacters(rows, 'all', ' LILI ').map(row => row.id)).toEqual(['lili']);
    expect(filterWuWaTierCharacters(rows, 'spectro', '莉莉').map(row => row.id)).toEqual(['lili']);
    expect(filterWuWaTierCharacters(rows, 'aero', '莉莉')).toEqual([]);
    for (const locale of ['zh', 'en', 'ja']) expect(getTierListCharacterName(rows.find(row => row.id === 'lili')!, locale)).toBe('莉莉');
  });
});
