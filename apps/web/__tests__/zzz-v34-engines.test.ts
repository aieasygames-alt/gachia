import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import { getWeaponListData, getWeaponDetailData, getWeaponsForStaticParams } from '../lib/game-data/weapons';
import { getZzzWeaponById, weapons } from '@gachia/data/games/zzz/weapons';
import { WeaponSchema } from '@gachia/core/schemas';
import { getZzzSpecialtyLabel } from '@gachia/data/games/zzz/display';

const ids = ['dragonfire-mirage', 'iridescent-starsong'] as const;
describe('v3.4 current W-Engine publication', () => {
  it.each(['zh', 'en', 'ja'] as const)('keeps base DEF distinct from ATK in %s list and detail', async locale => {
    const list = await getWeaponListData('zzz', locale);
    const fire = await getWeaponDetailData('zzz', ids[0], locale);
    const star = await getWeaponDetailData('zzz', ids[1], locale);
    expect(fire?.infoCards[1]?.value).toBe('446');
    expect(fire?.infoCards[1]?.label).toBe(({ zh: '基础防御力', en: 'Base DEF', ja: '基礎防御力' })[locale] + ' · Lv.60');
    expect(fire?.infoCards[0]?.value).toBe(getZzzSpecialtyLabel('Armorer', locale));
    expect(star?.infoCards[1]?.value).toBe('713');
    expect(star?.source).toContain('2027');
    for (const id of ids) {
      const detail = await getWeaponDetailData('zzz', id, locale);
      const card = list.find(x => x.id === id)!;
      expect(card.name).toBe(detail?.name);
      expect(card.effectDescription).toBe(detail?.effectDescription);
      expect(card.stats[0]).toContain('Lv.60');
      expect(detail?.effectDescription).not.toContain('undefined');
      expect(card.signatureCharacter).toBeUndefined();
    }
  });
  it('preserves all 46 old weapons and supports static routing for both additions', async () => {
    const before = JSON.parse(fs.readFileSync('../../reports/zzz-v34-engines-2026-12-03/raw-weapons-before.json', 'utf8'));
    const raw = JSON.parse(fs.readFileSync('../../packages/data/games/zzz/raw-weapons.json', 'utf8'));
    expect(raw.slice(0,46)).toEqual(before);
    expect(raw).toHaveLength(48);
    const routes = await getWeaponsForStaticParams('zzz');
    for (const id of ids) expect(routes).toContainEqual({ id });
  });
  it('retains DEF in the shared weapon schema without inventing ATK', () => {
    const fire = weapons.find(x => x.id === ids[0])!;
    const result = WeaponSchema.parse(fire);
    expect(result.stats.baseAtk).toEqual([]);
    expect(result.stats.baseDef).toEqual([446]);
    expect(getZzzWeaponById(ids[0])?.baseAtk).toBeUndefined();
  });
  it('preserves each distinct passive trigger, duration, cap and squad restriction', () => {
    const fire = getZzzWeaponById(ids[0])!;
    const star = getZzzWeaponById(ids[1])!;
    for (const word of ['20%', '10%', '25秒', '强化特殊技', '接战状态', '刷新']) expect(fire.effectDescription).toContain(word);
    for (const word of ['15%', '8.5%', '20秒', '30秒', '2层', '延长', '刷新', '追加攻击', '护盾']) expect(star.effectDescription).toContain(word);
    expect(star.effectDescription.match(/全队唯一/g)).toHaveLength(2);
    expect(star.howToObtainZh).toContain('星韵流转');
    expect(star.howToObtainZh).toContain('异名');
    expect(star.effectDescriptionEn).toContain('translated');
    expect(star.effectDescriptionJa).toContain('中国版');
  });
});
