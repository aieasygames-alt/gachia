import { describe, expect, it } from 'vitest';
import { getEndfieldGuideById, getEndfieldGuideContent, getEndfieldGuideFaqAnswer } from '@gachia/data/games/endfield/guides';
import { endfieldGuideVersion } from '@/lib/endfield-guide-version';

describe('Endfield progression and industrial routing', () => {
  const progression = getEndfieldGuideById('progression-guide')!;
  const farming = getEndfieldGuideById('farming-guide')!;
  const blueprint = getEndfieldGuideById('blueprint-aic-factory-guide')!;

  it('keeps promotion gates and specific upgrade costs distinct from universal investment advice', () => {
    expect(progression.content).toContain('依次为20、40、60、80级');
    expect(progression.content).toContain('普通等级1—9与专精1—3');
    expect(progression.content).toContain('不把管理员的材料清单套给全体干员');
    expect(progression.contentEn).not.toMatch(/Promotion required every|Potential reduces DP|EXP 70%/);
    expect(getEndfieldGuideFaqAnswer(progression.faq[0]!, 'zh')).toContain('不默认主C先满级');
  });

  it('separates currencies, source categories, future events and conditional potion preservation', () => {
    expect(farming.content).toContain('折金票');
    expect(farming.content).toContain('核验日尚未开始');
    expect(farming.content).toContain('剩余限时药剂会被销毁');
    expect(farming.content).toContain('不把它写成通用扫荡券');
    expect(farming.contentEn).not.toMatch(/Lungmen Dollars|3x\/day|Event dungeons have boosted drops|Auto-deploy works/);
    expect(getEndfieldGuideFaqAnswer(farming.faq[0]!, 'en')).toContain('deadlines');
  });

  it('replaces blueprint archive scope with current placement and supply constraints', () => {
    expect(blueprint.currentVersion).toBe('国服基础机制参考');
    expect(endfieldGuideVersion(blueprint.currentVersion!, 'zh')).not.toMatch(/[a-zA-Z]{3}/);
    expect(blueprint.content).toContain('仓库材料足够制造设备');
    expect(blueprint.content).toContain('重建家园·其二');
    expect(blueprint.content).toContain('观察至少一个完整生产循环');
    expect(blueprint.contentEn).not.toMatch(/high-intent Endfield searches shifted|Homecoming QoL|Historical scope/);
    expect(getEndfieldGuideFaqAnswer(blueprint.faq[2]!, 'zh')).toContain('仓库余量');
  });

  it('serves sourced bodies and FAQ in all locale paths without losing existing field contracts', () => {
    for (const guide of [progression, farming, blueprint]) {
      for (const locale of ['zh', 'en', 'ja'] as const) {
        const content = getEndfieldGuideContent(guide, locale);
        expect(content).toContain('https://endfield.hypergryph.com/news/5979');
        expect(content).toContain('https://endfield.hypergryph.com/news/6094');
        expect(content).toContain('gameEntryId=623&');
        expect(content).not.toMatch(/^## Pioneer Test/);
      }
      expect(getEndfieldGuideContent(guide, 'ja')).toBe(guide.contentEn);
    }
    expect(progression.updatedAt).toBeUndefined();
    expect(farming.currentVersion).toBeUndefined();
    expect(blueprint.updatedAt).toBe('2026-11-28');
  });
});
