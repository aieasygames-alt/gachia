import { describe, expect, it } from 'vitest';
import { getWuWaCharacterDescription, getWuWaCharacterImage, getWuWaCharacterName, toWuWaCoreCharacter, wuwaCharacters } from '@gachia/data/games/wuwa/characters';
import type { WuWaCharacter } from '@gachia/data/games/wuwa/types';
import { getSharedBuildCharacters } from '@/lib/game-data/shared-builds';

const foundation: WuWaCharacter = {
  id: 'source-chinese-only', name: '仅中文资料样本', rarity: 5, element: 'spectro', weaponType: 'Pistols',
  description: '仅用于缺翻译基础资料的测试。', releaseVersion: '3.8', status: 'foundation-only',
  foundationSource: { region: 'CN', checkedOn: '2026-11-28', sources: ['https://mc.kurogames.com/main/news/detail/5779'] },
};

describe('WuWa source-language foundations', () => {
  it.each(['zh', 'en', 'ja'] as const)('falls back to source Chinese without fabricating localized fields in %s', locale => {
    expect(getWuWaCharacterName(foundation, locale)).toBe(foundation.name);
    expect(getWuWaCharacterDescription(foundation, locale)).toBe(foundation.description);
    expect(foundation.nameEn).toBeUndefined(); expect(foundation.nameJa).toBeUndefined();
    expect(foundation.descriptionEn).toBeUndefined();
  });

  it('produces usable core display strings while keeping unknown stats and images empty', () => {
    const core = toWuWaCoreCharacter(foundation);
    expect(core.name).toEqual({ zh: foundation.name, en: foundation.name, ja: foundation.name });
    expect(core.description).toEqual({ zh: foundation.description, en: foundation.description, ja: foundation.description });
    expect(core.stats).toEqual({ baseHp: [], baseAtk: [], baseDef: [] });
    expect(core.images).toEqual({ icon: '', card: '', gachaSplash: '' });
    expect(getWuWaCharacterImage(foundation)).toBe('');
    expect(core.skills).toEqual([]); expect(core.materials).toEqual([]);
  });

  it('uses verified localized strings when present and does not mistake blank strings for translations', () => {
    const localized = { ...foundation, nameEn: 'Test name', nameJa: 'テスト', descriptionEn: 'Test description' };
    expect(getWuWaCharacterName(localized, 'en')).toBe('Test name');
    expect(getWuWaCharacterName(localized, 'ja')).toBe('テスト');
    expect(getWuWaCharacterDescription(localized, 'ja')).toBe('Test description');
    expect(getWuWaCharacterName({ ...foundation, nameEn: '' }, 'en')).toBe(foundation.name);
  });

  it('preserves display, core identity, images and panels for all 52 public characters', () => {
    const legacy = wuwaCharacters.filter(char => !char.foundationSource);
    expect(legacy).toHaveLength(52);
    for (const char of legacy) {
      const core = toWuWaCoreCharacter(char);
      expect(core.name).toEqual({ zh: char.name, en: char.nameEn, ja: char.nameJa || char.nameEn });
      expect(core.description).toEqual({ zh: char.description, en: char.descriptionEn, ja: char.descriptionEn });
      expect(core.images.icon).toBe(`/images/wuwa/characters/${char.id}.webp`);
      expect(getWuWaCharacterImage(char)).toContain(`/images/wuwa/characters/${char.id}.webp`);
      expect(core.stats).toEqual({ baseHp: [char.stats?.hp], baseAtk: [char.stats?.atk], baseDef: [char.stats?.def] });
    }
  });

  it('uses the requested display language for shared-build image alternatives', async () => {
    const char = wuwaCharacters[0]!;
    const [entry] = await getSharedBuildCharacters('wuwa', [char.id], 'zh');
    expect(entry?.imageAlt).toBe(char.name);
    expect(entry?.name).toBe(char.name);
  });
});
