import { describe, expect, it } from 'vitest';
import { getCharacterListData } from '@/lib/game-data/characters';
import { characters, getZzzCharacterById, getZzzCharacterRankLabel } from '@gachia/data/games/zzz/characters';

describe('ZZZ independent grade in public consumers', () => {
  it.each([
    ['zh', '独立等级', '强攻'],
    ['en', 'Independent Grade', 'Attack'],
    ['ja', '独立等級', '強攻'],
  ] as const)('keeps Pyrois outside S/A list sections in %s', async (locale, label, specialty) => {
    const entries = await getCharacterListData('zzz', locale);
    const pyrois = entries.find((entry) => entry.id === 'pyrois');
    expect(pyrois).toMatchObject({ rarityLabel: label, rankGroup: label, subtitle: specialty });
    expect(getZzzCharacterRankLabel(getZzzCharacterById('pyrois')!, locale)).toBe(label);
    expect(entries.filter((entry) => entry.rankGroup === 'S').some((entry) => entry.id === 'pyrois')).toBe(false);
  });

  it('does not turn an independent grade into four-star rarity in the shared adapter', () => {
    expect(characters.find((entry) => entry.id === 'pyrois')?.rarity).toBe(0);
  });

  it('preserves existing S/A grouping and ordinary rank labels', async () => {
    const entries = await getCharacterListData('zzz', 'zh');
    expect(entries.find((entry) => entry.id === 'velina-airgid')).toMatchObject({ rarityLabel: 'S', rankGroup: 'S' });
    expect(getZzzCharacterRankLabel(getZzzCharacterById('velina-airgid')!, 'en')).toBe('S-Rank');
    expect(getZzzCharacterRankLabel(getZzzCharacterById('billy')!, 'zh')).toBe('A-Rank');
  });
});
