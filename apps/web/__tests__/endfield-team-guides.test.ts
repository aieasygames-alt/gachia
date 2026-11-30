import { describe, expect, it } from 'vitest';
import { getEndfieldGuideById, getEndfieldGuideContent, getEndfieldGuideFaqAnswer } from '@gachia/data/games/endfield/guides';
import { endfieldGuideVersion } from '@/lib/endfield-guide-version';

describe('Endfield conditional team and investment guides', () => {
  const team = getEndfieldGuideById('team-building-guide')!;
  const investment = getEndfieldGuideById('best-operators-tier-list')!;

  it('replaces deployment-resource advice with four-operator interaction planning', () => {
    expect(team.content).toContain('战斗编队最多四名干员');
    expect(team.content).toContain('共享技力');
    expect(team.content).toContain('其他队员的连携技造成伤害');
    expect(team.content).toContain('这是按技能文字整理的衔接示例');
    expect(team.content).not.toMatch(/4-6名|DP管理|先锋优先部署|撤退回收/);
    expect(team.contentEn).not.toMatch(/4-6 operator|DP generation|Retreat operators/);
  });

  it('keeps healing pickups, debuff consumption and status terminology distinct', () => {
    for (const guide of [team, investment]) {
      expect(guide.content).toContain('腐蚀');
      expect(guide.content).toContain('不处于破防或法术附着状态');
      expect(guide.content).toContain('触碰');
      expect(guide.content).toContain('生命值百分比最低');
      expect(guide.contentEn).toContain('Susceptibility');
      expect(guide.contentEn).toContain('Vulnerable');
    }
  });

  it('does not turn the investment guide into an unsupported strongest-operator verdict', () => {
    expect(investment.updatedAt).toBe('2026-11-28');
    expect(investment.content).not.toMatch(/^## SS级|^## S级/m);
    expect(investment.content).toContain('结构化节奏榜');
    expect(investment.content).toContain('不代表本页已重新评定其全部排名');
    expect(getEndfieldGuideFaqAnswer(investment.faq[0]!, 'zh')).toContain('不提供已验证的当前最强干员排名');
    expect(getEndfieldGuideFaqAnswer(team.faq[0]!, 'zh')).toContain('不承诺通用最强阵容');
    expect(endfieldGuideVersion(investment.currentVersion!, 'zh')).toBe('国服基础机制参考（精确数值以当前说明为准）');
  });

  it('publishes sourced bodies in all locales alongside the refreshed event deadline guide', () => {
    for (const guide of [team, investment]) {
      for (const locale of ['zh', 'en', 'ja'] as const) {
        const content = getEndfieldGuideContent(guide, locale);
        expect(content).not.toMatch(/^## Pioneer Test/);
        for (const entry of [623, 89, 12, 11]) expect(content).toContain(`gameEntryId=${entry}&`);
        expect(content).toContain('https://endfield.hypergryph.com/news/5979');
      }
      expect(getEndfieldGuideContent(guide, 'ja')).toBe(guide.contentEn);
    }
    expect(getEndfieldGuideContent(getEndfieldGuideById('crisis-contract-guide')!, 'zh')).not.toMatch(/^## Pioneer Test/);
  });
});
