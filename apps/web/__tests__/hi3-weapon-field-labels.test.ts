import { describe, expect, it } from 'vitest';
import { hi3WeaponFieldLabels } from '../lib/hi3-weapon-field-labels';
import { getWeaponDetailData, getWeaponListData } from '../lib/game-data/weapons';

describe('HI3 per-field evidence presentation', () => {
  for (const locale of ['zh', 'en', 'ja'] as const) {
    it(`uses verified base labels and keeps PRI-ARM star count unknown in ${locale}`, async () => {
      const list = await getWeaponListData('hi3', locale);
      const row = list.find(row => row.id === 'vermillion-liuli')!;
      expect(row.rankGroup).toBe('4-star');
      expect(row.rankLabel).toBe('4-star');
      expect(row.typeGroup).toBe('Fists');
      expect(row.typeLabel).toBe('Fists');
      const detail = await getWeaponDetailData('hi3', row.id, locale);
      expect(detail?.rarity).toBe(4);
      expect(detail?.rank).toBe(row.rankLabel);
      expect(detail?.infoCards[0]?.value).toBe(row.typeLabel);
      const vermillionPri = await getWeaponDetailData('hi3', 'vermillion-liuli-full-burn', locale);
      expect(vermillionPri?.rarity).toBe(0);
      expect(vermillionPri?.rank).not.toMatch(/[0-9]-star/);
      expect(vermillionPri?.infoCards[0]?.value).toBe('PRI-ARM Fists');
      const supported = list.find(row => row.id === 'volatile-sparkler')!;
      expect(supported.rankLabel).toBe('4-star');
      expect(supported.typeLabel).toBe('Drive Core');
      const cn92 = list.find(row => row.id === 'fuyu-terminal')!;
      expect(cn92.rankLabel).toBe('4-star');
      expect(cn92.typeLabel).toBe('Drive Core');
      const pri = list.find(row => row.id === 'fuyu-terminal-pri-arm')!;
      expect(pri.rankGroup).toBe('unverified');
      expect(pri.rankLabel).not.toMatch(/[0-9]-star/);
      expect(pri.typeLabel).toBe('Drive Core');
      const priDetail = await getWeaponDetailData('hi3', pri.id, locale);
      expect(priDetail?.rarity).toBe(0);
      expect(priDetail?.source).toContain('覆羽终端');
    });
  }
  it('cannot reuse Sparkler evidence for changed values or an unknown weapon', () => {
    expect(hi3WeaponFieldLabels('volatile-sparkler', '5-star', 'Drive Core', 'en').rarity).toBe(0);
    expect(hi3WeaponFieldLabels('unknown', '4-star', 'Drive Core', 'en').rarity).toBe(0);
  });
});
