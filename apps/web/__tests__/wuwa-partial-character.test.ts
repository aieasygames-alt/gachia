import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { wuwaCharacters, toWuWaCoreCharacter } from '@gachia/data/games/wuwa/characters';
import type { WuWaCharacter } from '@gachia/data/games/wuwa/types';
import { getWuWaMaterialCoverage } from '@gachia/data/games/wuwa/extras';
import { WuWaStatsGrid, WuWaStatsComparisonRows } from '@/components/wiki/wuwa-character-stats';
import { WuWaMaterialCoverageNotice } from '@/components/wiki/wuwa-material-coverage';
import { canSelectWuWaCharacter, wuwaPendingLabel } from '@/lib/wuwa-tools';
import { WuWaCalculator } from '../app/[lang]/[game]/calculator/wuwa-calculator-client';

// Test-only identity: never exported to the website or CMS.
const partial: WuWaCharacter = {
  id: 'test-only-partial', name: '测试角色', nameEn: 'Test Character', element: 'spectro',
  weaponType: 'pistols', rarity: 5, description: '测试资料', descriptionEn: 'Test data', releaseVersion: '3.8', status: 'released',
};

describe('WuWa partial character consumers', () => {
  it.each(['zh', 'en', 'ja'] as const)('explains actual material coverage in the calculator entry in %s', locale => {
    const html = renderToStaticMarkup(createElement(WuWaCalculator, { locale }));
    expect(html).toMatch(/材料资料待补|pending material data|素材データ確認中/);
    expect(html).not.toMatch(/3\.7|only characters with verified|已完成结构化材料核验的角色/);
  });

  it.each(['zh', 'en', 'ja'] as const)('renders six pending values without a stats block in %s', locale => {
    const html = renderToStaticMarkup(createElement(WuWaStatsGrid, { stats: partial.stats, locale }));
    expect(html.split(wuwaPendingLabel(locale))).toHaveLength(7);
    expect(html).not.toMatch(/undefined|NaN|>0<|>0\.0%/);
  });

  it('keeps recorded zero and percentage points while leaving missing fields unknown', () => {
    const html = renderToStaticMarkup(createElement(WuWaStatsGrid, { stats: { hp: 0, critRate: 5, critDmg: 150, atk: NaN }, locale: 'zh' }));
    expect(html).toContain('>0<');
    expect(html).toContain('5.0%');
    expect(html).toContain('150.0%');
    expect(html.split('资料待补')).toHaveLength(4);
    expect(html).not.toContain('NaN');
  });

  it.each(['zh', 'en', 'ja'] as const)('compares a recorded panel with a null panel in %s', locale => {
    const html = renderToStaticMarkup(createElement('table', {}, createElement('tbody', {}, createElement(WuWaStatsComparisonRows, { statsA: { hp: 100, critRate: 5, critDmg: 150 }, statsB: null, locale }))));
    expect(html).toContain('100');
    expect(html).toContain('5.0%');
    expect(html).toContain('150.0%');
    expect(html.split(wuwaPendingLabel(locale))).toHaveLength(10);
  });

  it('normalizes a missing panel to empty growth arrays without synthesizing stats', () => {
    const core = toWuWaCoreCharacter(partial);
    expect(core.id).toBe(partial.id);
    expect(core.stats).toEqual({ baseHp: [], baseAtk: [], baseDef: [] });
    expect(core.materials).toEqual([]);
  });

  it('normalizes a partially recorded panel, retaining actual zero', () => {
    expect(toWuWaCoreCharacter({ ...partial, stats: { hp: 0, atk: 250 } }).stats).toEqual({ baseHp: [0], baseAtk: [250], baseDef: [] });
  });

  it('preserves the recorded panels for all 52 existing characters', () => {
    const legacy = wuwaCharacters.filter(char => !char.foundationSource);
    expect(legacy).toHaveLength(52);
    for (const char of legacy) {
      expect(toWuWaCoreCharacter(char).stats).toEqual({ baseHp: [char.stats?.hp], baseAtk: [char.stats?.atk], baseDef: [char.stats?.def] });
      const html = renderToStaticMarkup(createElement(WuWaStatsGrid, { stats: char.stats, locale: 'zh' }));
      expect(html).not.toContain('资料待补');
      expect(html).toContain('5.0%');
      expect(html).toContain('150.0%');
    }
  });

  it('keeps characters without stats available to the roster planner', () => {
    expect(canSelectWuWaCharacter([wuwaCharacters[0]!, null, null], 1, partial)).toBe(true);
  });

  it('distinguishes recorded and missing mappings for the existing roster', () => {
    const coverage = getWuWaMaterialCoverage(wuwaCharacters.map(char => char.id));
    expect(coverage.recordedIds).toHaveLength(23);
    expect(coverage.missingIds).toHaveLength(30);
    expect(coverage.recordedIds).toContain('lili');
    expect(coverage.recordedIds).toContain('jianxin');
    expect(coverage.missingIds).toContain('shorekeeper');
  });

  it('reports an unknown new identity as missing alongside an existing mapping', () => {
    expect(getWuWaMaterialCoverage(['jianxin', partial.id])).toEqual({ recordedIds: ['jianxin'], missingIds: [partial.id] });
  });

  it.each(['zh', 'en', 'ja'] as const)('explains single-character missing materials in %s', locale => {
    const html = renderToStaticMarkup(createElement(WuWaMaterialCoverageNotice, { missingNames: ['Test Character'], recordedCount: 0, locale }));
    expect(html).toContain('role="status"');
    expect(html).toContain('Test Character');
    expect(html).toMatch(/不能计算|unavailable|計算できません/);
    expect(html).not.toMatch(/小计|subtotal|小計/);
  });

  it.each(['zh', 'en', 'ja'] as const)('labels mixed material results as a subtotal in %s', locale => {
    const html = renderToStaticMarkup(createElement(WuWaMaterialCoverageNotice, { missingNames: ['Test Character'], recordedCount: 1, locale }));
    expect(html).toMatch(/小计|subtotal|小計/);
    expect(html).toContain('Test Character');
    expect(html).toContain('1');
  });

  it.each(['zh', 'en', 'ja'] as const)('does not show a missing-data notice for fully mapped selections in %s', locale => {
    expect(renderToStaticMarkup(createElement(WuWaMaterialCoverageNotice, { missingNames: [], recordedCount: 2, locale }))).toBe('');
  });
});
