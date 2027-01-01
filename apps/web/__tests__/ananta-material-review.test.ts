import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { anantaMaterials, items, isReviewedAnantaMaterial } from '@gachia/data/games/ananta/items';
import { AnantaMaterialReview, anantaMaterialMetadata } from '../components/wiki/ananta-material-review';
import { getItemData, getItemListData, getItemsForStaticParams, getCharactersNeedingMaterial } from '../lib/game-data/items';
vi.mock('@/lib/i18n/navigation', async () => {
  const { createElement } = await import('react');
  return { Link: (props: { href: string; children: import('react').ReactNode }) => createElement('a', props) };
});
const ids = ['novice-trigger-guide', 'advanced-trigger-guide', 'elite-trigger-guide', 'faint-chaos-shard', 'glowing-chaos-shard', 'radiant-chaos-shard', 'nova-coin', 'anomaly-crystal', 'pure-anomaly-crystal', 'pristine-anomaly-core', 'urban-spirit-fragment', 'urban-spirit-crystal', 'chaos-tainted-fang', 'surge-conductor', 'spark-ember', 'psyche-prism', 'void-essence', 'bloom-petal', 'nova-city-specialty', 'trigger-permit'];
describe('Ananta historical material review', () => {
  it('preserves twenty routes and hides unconfirmed build data and character mappings', async () => {
    expect(anantaMaterials).toHaveLength(20);
    expect(await getItemsForStaticParams('ananta')).toHaveLength(20);
    expect(anantaMaterials.filter(isReviewedAnantaMaterial).map(m => m.id)).toEqual(ids);
    expect(items).toHaveLength(0);
    const list = await getItemListData('ananta', 'zh');
    for (const id of ids) {
      expect(items.find(m => m.id === id)).toBeUndefined();
      expect(list.find(m => m.id === id)).toMatchObject({ rarity: 0, type: '' });
      expect(await getItemData('ananta', id, 'en')).toMatchObject({ rarity: 0, type: '' });
      expect(await getCharactersNeedingMaterial('ananta', id)).toEqual([]);
    }
    expect(await getItemData('ananta', 'missing', 'en')).toBeNull();
    expect(await getItemsForStaticParams('wuwa')).not.toHaveLength(0);
  });
  it.each(['zh', 'en', 'ja'] as const)('shows the review queue and twenty historical links in %s', locale => {
    const html = renderToStaticMarkup(createElement(AnantaMaterialReview, { locale }));
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toContain('(20)');
    expect(html).toContain(locale === 'zh' ? '全部20条历史材料已完成初审' : 'All 20 historical material records have completed initial triage');
    expect(html).not.toContain(locale === 'zh' ? '历史条目：尚待本轮审查' : 'Legacy records awaiting review');
    expect(html).not.toContain(locale === 'zh' ? '未审条目的旧详情' : 'Old details in pending records');
    for (const m of anantaMaterials) expect(html).toContain(`/ananta/items/${m.id}`);
    expect(html).not.toMatch(/<img|★|identity-unconfirmed|A.C.D. training|精英异常域挑战/);
    expect(anantaMaterialMetadata(locale).robots.index).toBe(false);
  });
  it.each(ids)('replaces generated upgrade claims in %s in three locales', id => {
    const material = anantaMaterials.find(m => m.id === id)!;
    expect(Object.keys(material)).toHaveLength(7);
    for (const locale of ['zh', 'en', 'ja'] as const) {
      const html = renderToStaticMarkup(createElement(AnantaMaterialReview, { locale, material }));
      expect(html).toContain(id);
      expect(html).toContain('4814120/ANANTA/');
      expect(html).toContain(locale === 'zh' ? '旧记录未提供具体经验数值' : 'old record contained no specific EXP values');
      expect(html).toContain(locale === 'zh' ? '货币金额、兑换或合成比例、突破及技能消耗数量' : 'currency amounts, exchange or crafting ratios, or ascension and skill costs');
      expect(html).toContain(locale === 'zh' ? material.source : material.sourceEn);
      expect(html).toContain(locale === 'zh' ? '周常重置、掉落次数与技能投入同样需要明确规则支持' : 'Weekly resets, drop limits and skill investment also require explicit rules');
      expect(html).toContain(locale === 'zh' ? 'Boss名称、属性、掉率与刷取成本也不能由历史名称推导。' : 'Boss names, attributes, drop rates and farming costs also cannot be inferred from historical names.');
      expect(html).toContain(locale === 'zh' ? '周常标签也不能确认开放时间、奖励刷新或领取规则。' : 'A weekly label alone does not confirm availability windows, reward resets or claim rules.');
      if (['nova-city-specialty', 'trigger-permit'].includes(id)) {
        expect(html).toContain(locale === 'zh' ? '采集点、刷新周期、许可用途、解锁门槛与交易规则均需官方说明。' : 'Gathering locations, refresh cycles, permit uses, unlock conditions and exchange rules require official documentation.');
      }
      expect(html).toContain(locale === 'zh' ? '获取说法已撤下' : 'acquisition claim has been withdrawn');
      expect(html).toContain(locale === 'zh' ? '旧分类、星级、获取说法和培养推荐已撤下' : 'Old categories, rarity, acquisition claims and upgrade advice have been withdrawn');
      expect(html).not.toMatch(/chaos-exp|Chaos EXP Material/);
      expect(html).not.toMatch(/<img|★|FAQPage|主要用于角色的等级突破和技能提升|主C优先|没有角色需要此材料/);
      const meta = anantaMaterialMetadata(locale, material);
      expect(meta.robots.index).toBe(false);
      expect(meta.alternates.canonical).toBe(`https://gachia.com/${locale}/ananta/items/${id}`);
      expect(meta.alternates).not.toHaveProperty('languages');
      if (locale === 'ja') expect(html).toContain('English fallback');
    }
  });
});
