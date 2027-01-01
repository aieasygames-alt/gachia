import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { anantaWeapons, weapons, isReviewedAnantaWeapon } from '@gachia/data/games/ananta/weapons';
import { AnantaWeaponReview, anantaWeaponMetadata } from '../components/wiki/ananta-weapon-review';
import { getWeaponListData, getWeaponDetailData, getWeaponsForStaticParams } from '../lib/game-data/weapons';
vi.mock('@/lib/i18n/navigation', async () => {
  const { createElement } = await import('react');
  return { Link: (props: { href: string; children: import('react').ReactNode }) => createElement('a', props) };
});
const ids = ['infinite-trigger-gauntlet', 'overcharge-hammer', 'data-spiral', 'void-devourer', 'dream-bouquet', 'joy-staff', 'nova-city-hunter', 'chaos-rift-gauntlet', 'spark-lance', 'chaos-power-gauntlet', 'city-spirit-staff', 'surge-pulse-bow', 'garden-key', 'novice-trigger-manual'];
describe('Ananta legacy weapon review', () => {
  it('preserves routes while excluding withdrawn weapons from build data', async () => {
    expect(anantaWeapons).toHaveLength(14);
    expect(await getWeaponsForStaticParams('ananta')).toHaveLength(14);
    expect(anantaWeapons.filter(isReviewedAnantaWeapon).map(w => w.id)).toEqual(ids);
    expect(weapons.filter(w => ids.includes(w.id))).toHaveLength(0);
    const list = await getWeaponListData('ananta', 'zh');
    for (const id of ids) {
      expect(list.find(w => w.id === id)).toMatchObject({ stats: [], rankLabel: '', typeLabel: '' });
      expect(await getWeaponDetailData('ananta', id, 'en')).toMatchObject({ infoCards: [], statsLine: '', hasPassive: false });
    }
  });
  it.each(['zh', 'en', 'ja'] as const)('marks all fourteen historical records initially triaged in %s', locale => {
    const html = renderToStaticMarkup(createElement(AnantaWeaponReview, { locale }));
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toContain('(14)');
    expect(html).not.toContain('(0)');
    expect(html).not.toContain('Legacy records awaiting review');
    expect(html).not.toContain('历史条目：尚待本轮审查');
    expect(html).toContain(locale === 'zh' ? '14条历史记录已完成本轮初审' : 'All 14 historical records have completed initial triage');
    for (const w of anantaWeapons) expect(html).toContain(`/ananta/weapons/${w.id}`);
    expect(html).not.toMatch(/<img|SSR|★★★★★|ATK 0|0★/);
    expect(anantaWeaponMetadata(locale).robots.index).toBe(false);
  });
  it.each(ids)('removes stat and build claims from %s in all locales', id => {
    const weapon = anantaWeapons.find(w => w.id === id)!;
    for (const locale of ['zh', 'en', 'ja'] as const) {
      const html = renderToStaticMarkup(createElement(AnantaWeaponReview, { locale, weapon }));
      expect(html).toContain(id);
      expect(html).toContain('4814120/ANANTA/');
      expect(html).toContain(locale === 'zh' ? '旧数值和战斗效果已撤下' : 'old stats and combat effects have been withdrawn');
      expect(html).not.toMatch(/<img|512|480|380|340|240|10%|8%|28%|24%|14%|12%|44%|20%|18%|16%|40%|★★★★|ATK 0|0★|Best Characters/);
      const meta = anantaWeaponMetadata(locale, weapon);
      expect(meta.description).not.toMatch(/祈愿获取|banner claims/);
      expect(meta.robots.index).toBe(false);
      expect(meta.alternates.canonical).toBe(`https://gachia.com/${locale}/ananta/weapons/${id}`);
      expect(meta.alternates).not.toHaveProperty('languages');
      expect(meta.description).not.toMatch(/4 records|8 records|ten await|6 await|首批|其余/);
      if (['dream-bouquet', 'joy-staff'].includes(id)) expect(weapon.howToObtainEn).toContain('old “Limited Esper Wish Banner” claim has been withdrawn');
      if (['nova-city-hunter', 'chaos-rift-gauntlet', 'spark-lance', 'chaos-power-gauntlet', 'city-spirit-staff', 'surge-pulse-bow'].includes(id)) expect(weapon.howToObtainEn).toContain('old “Standard Esper Wish Banner” claim has been withdrawn');
      if (id === 'garden-key') expect(weapon.howToObtainEn).toContain('old “World Exploration” claim has been withdrawn');
      if (id === 'novice-trigger-manual') expect(weapon.howToObtainEn).toContain('old “Novice Quests” claim has been withdrawn');
    }
  });
});
