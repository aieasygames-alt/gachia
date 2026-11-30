import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { getEndfieldGuideById, getEndfieldGuideContent, getEndfieldGuideFaqAnswer } from '@gachia/data/games/endfield/guides';
import { EndfieldGuideVersionNotice } from '@/components/wiki/endfield-guide-version';

describe('Endfield mechanics refresh publication boundaries', () => {
  it('distinguishes same-element burst, later-element reactions, and physical effects in the delivered content', () => {
    const guide = getEndfieldGuideById('elements-reactions-guide')!;
    expect(guide.content).toContain('后施加的属性决定反应类型');
    expect(guide.content).toContain('破防不是破盾，也不是失衡条');
    expect(guide.content).toContain('同属性附着');
    expect(guide.content).not.toContain('三元素配队：更具灵活性但需要更多DP管理');
    expect(guide.contentEn).toContain('Dealing elemental damage does not');
    expect(guide.contentEn).toContain('Vulnerable stacks are not a synonym');
  });
  it('replaces unsupported stat mappings and the fixed damage formula with scoped comparisons', () => {
    const guide = getEndfieldGuideById('damage-formula-guide')!;
    expect(guide.content).toContain('| 力量 | 提高最大生命值 |');
    expect(guide.content).toContain('| 敏捷 | 影响固定物理抗性 |');
    expect(guide.content).toContain('| 智识 | 影响固定法术抗性 |');
    expect(guide.content).toContain('D × [(1 - r) + r × c]');
    expect(guide.content).toContain('不允许暴击的伤害段不适用这个模型');
    for (const content of [guide.content, guide.contentEn]) expect(content).not.toContain('(195 +');
    expect(guide.summaryJa).not.toContain('完全解説');
  });
  it('keeps crafting and gear bonuses conditional instead of promising universal costs and rankings', () => {
    const guide = getEndfieldGuideById('gear-guide')!;
    expect(guide.content).toContain('三件同套装');
    expect(guide.content).toContain('穿戴者施加燃烧或腐蚀');
    expect(guide.content).toContain('【待制造】');
    expect(guide.content).toContain('装备方案');
    expect(guide.content).toContain('【涉渊】【拓荒】【长息】【集成实训】');
    expect(guide.content).not.toMatch(/### SS级套装|Wood x2|Valley Stock Bill x30/);
    expect(guide.contentEn).toContain('not a complete November CN inventory');
  });
  it('retains source dates, honest localization fallback, usable FAQ and localized version scopes', () => {
    for (const id of ['elements-reactions-guide', 'damage-formula-guide', 'gear-guide']) {
      const guide = getEndfieldGuideById(id)!;
      for (const locale of ['zh', 'en', 'ja'] as const) {
        const content = getEndfieldGuideContent(guide, locale);
        expect(content).toContain('gameEntryId=623');
        expect(content).toContain('https://endfield.hypergryph.com/news/5979');
        expect(content).toContain('https://www.prydwen.gg/arknights-endfield/guides/');
        expect(getEndfieldGuideFaqAnswer(guide.faq[0]!, locale).length).toBeGreaterThan(30);
        if (guide.currentVersion) {
          const html = renderToStaticMarkup(React.createElement(EndfieldGuideVersionNotice, { version: guide.currentVersion, locale }));
          expect(html).toContain({zh:'国服基础机制参考',en:'Mainland China fundamentals',ja:'中国版の基礎知識'}[locale]);
          expect(html).not.toContain('版本范围待核实');
        }
      }
      expect(getEndfieldGuideContent(guide, 'ja')).toBe(guide.contentEn);
    }
  });
});
