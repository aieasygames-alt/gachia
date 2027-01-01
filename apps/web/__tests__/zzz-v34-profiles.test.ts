import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { getZzzElementLabel, getZzzSpecialtyLabel, getZzzSpecialtyKey, ZZZ_ELEMENTS } from '@gachia/data/games/zzz/display';
import { getZzzCharacterById, getZzzCharacterName } from '@gachia/data/games/zzz/characters';
import { getCharacterListData, getCharacterMetaData, getCharactersForStaticParams } from '../lib/game-data/characters';
import { ZZZ_PROFILE_REVIEWS } from '@gachia/data/cms/zzz-profiles';

describe('v3.4 reviewed basic agent intake and consumers', () => {
  it.each(['zh', 'en', 'ja'] as const)('publishes matching list, detail metadata and static routes in %s', async locale => {
    const listing = await getCharacterListData('zzz', locale);
    const routes = await getCharactersForStaticParams('zzz');
    for (const id of ['robin', 'sunbringer']) {
      const character = getZzzCharacterById(id)!;
      const card = listing.find(x => x.id === id)!;
      const metadata = await getCharacterMetaData('zzz', id, locale);
      expect(card.name).toBe(getZzzCharacterName(character, locale));
      expect(metadata?.name).toBe(card.name);
      expect(metadata?.elementLabel).toBe(card.elementLabel);
      expect(metadata?.specialtyLabel).toBe(card.subtitle);
      expect(metadata?.image).toContain(`/images/zzz/characters/${id}.webp`);
      expect(routes).toContainEqual({ id });
      expect(ZZZ_PROFILE_REVIEWS[id]?.checkedAt).toBe('2026-12-03');
      expect(character.tierRank).toBe('');
      expect(character.teamComps).toEqual([]);
      expect(character.recommendedBuild.bestWeapon).toBe('');
      expect(character.recommendedBuild.bestDriveDisc).toBe('');
      expect(Object.values(character.skills).every(skill => Object.values(skill).every(text => text === ''))).toBe(true);
    }
  });

  it('keeps Genesis Flare distinct and accepts legacy Armorer aliases', () => {
    expect(ZZZ_ELEMENTS).toContain('genesis-flare');
    expect(['zh','en','ja'].map(lang => getZzzElementLabel('genesis-flare', lang as 'zh'))).toEqual(['燎源','Genesis Flare','燎源']);
    expect(getZzzElementLabel('lumen', 'zh')).toBe('流明');
    expect(getZzzElementLabel('fire', 'zh')).toBe('火');
    for (const value of ['Armorer', 'armorer', '锋御 (CN)']) {
      expect(getZzzSpecialtyKey(value)).toBe('armorer');
      expect(['zh','en','ja'].map(lang => getZzzSpecialtyLabel(value, lang as 'zh'))).toEqual(['锋御','Armorer','鋭御']);
    }
  });

  it('keeps free Robin eligibility separate from the current limited channel', () => {
    const robin = getZzzCharacterById('robin')!;
    expect(robin.acquisitionMethod).toContain('2027年2月24日05:59 UTC+8');
    expect(robin.acquisitionMethod).toContain('2027年1月12日14:59服务器时间');
    expect(robin.acquisitionMethod).toContain('等级≥5');
    expect(robin.descriptionJa).toContain('兎と縄');
    expect(robin.acquisitionMethodJa).toContain('2027年2月24日06:59 JST');
    expect(getZzzCharacterById('sunbringer')?.acquisitionMethod).not.toContain('免费');
  });

  it('preserves all 61 other character objects and only corrects three Claret leaves', () => {
    const current = JSON.parse(fs.readFileSync(new URL('../../../packages/data/games/zzz/raw-characters.json', import.meta.url), 'utf8'));
    const before = JSON.parse(fs.readFileSync(new URL('../../../reports/zzz-robin-sunbringer-2026-12-03/raw-characters-before.json', import.meta.url), 'utf8'));
    expect(current).toHaveLength(64);
    expect(current.filter((x: {id: string}) => !['claret-flint','robin','sunbringer'].includes(x.id))).toEqual(before.filter((x: {id: string}) => x.id !== 'claret-flint'));
    const old = before.find((x: {id: string}) => x.id === 'claret-flint');
    const next = current.find((x: {id: string}) => x.id === 'claret-flint');
    expect(Object.keys(old).filter(key => JSON.stringify(old[key]) !== JSON.stringify(next[key])).sort()).toEqual(['descriptionEn','descriptionJa','specialtyEn']);
    expect(next.specialtyEn).toBe('Armorer');
    expect(next.descriptionEn).not.toContain('has not been verified');
  });
});
