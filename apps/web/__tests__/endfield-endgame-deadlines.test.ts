import { describe, expect, it } from 'vitest';
import { getEndfieldGuideById, getEndfieldGuideContent, getEndfieldGuideFaqAnswer } from '@gachia/data/games/endfield/guides';
import { endfieldGuideVersion } from '@/lib/endfield-guide-version';

describe('Endfield challenge deadlines and superseded version rewards', () => {
  const endgame = getEndfieldGuideById('endgame-guide')!;
  const crisis = getEndfieldGuideById('crisis-contract-guide')!;
  const history = getEndfieldGuideById('danqingdu-cn-update-guide')!;

  it('separates old-shop closure, future stages and cumulative rewards', () => {
    expect(endgame.content).toContain('机密圣所兑换在04:00结束，暴君武装在12:00才开放');
    expect(endgame.content).toContain('第二关在12/09 04:00后开放');
    expect(endgame.content).toContain('这不是每个关卡或每次轮换都送300');
    expect(endgame.content).toContain('11月28日尚未开始');
    expect(endgame.content).toContain('公告描述为解谜活动');
    expect(endgame.content).not.toMatch(/深层模拟|部署费用DP|全队满级才能/);
    expect(endgame).not.toHaveProperty('updatedAt');
    expect(endgame).not.toHaveProperty('currentVersion');
  });

  it('does not reopen an ended challenge or promise missed rewards through the shop', () => {
    expect(crisis.content).toContain('兑换期不等于挑战仍开放');
    expect(crisis.content).toContain('不承诺自动转化或邮件补发');
    expect(crisis.content).toContain('2000是公告列出的商店奖励量');
    expect(getEndfieldGuideFaqAnswer(crisis.faq[0]!, 'zh')).toContain('2026/12/02 04:00');
    for (const locale of ['zh', 'en', 'ja'] as const) {
      const body = getEndfieldGuideContent(crisis, locale);
      expect(body).not.toMatch(/^## Pioneer Test/);
      expect(body).toContain('2026/12/02 04:00');
      for (const guide of [endgame, crisis, history]) {
        const content = getEndfieldGuideContent(guide, locale);
        expect(content).toContain('https://endfield.hypergryph.com/news/5979');
        expect(content).toContain('https://endfield.hypergryph.com/news/6094');
      }
    }
  });

  it('preserves existing Japanese content and marks old mail and timed rewards as expired', () => {
    expect(history.content).toContain('旧邮件期限已过');
    expect(history.content).toContain('经营里程阶段奖励');
    expect(history.content).toContain('已于11月5日04:00结束');
    expect(history.content).toContain('不从干员寻访结束日倒推武器申领截止日');
    expect(history.faq).toEqual([]);
    expect(history.contentJa).toBeTruthy();
    expect(getEndfieldGuideContent(history, 'ja')).toBe(history.contentJa);
    expect(getEndfieldGuideContent(crisis, 'ja')).toBe(crisis.contentEn);
    expect(getEndfieldGuideContent(endgame, 'ja')).toBe(endgame.contentEn);
  });

  it('localizes ended and retrospective scopes without exposing editorial English in Chinese', () => {
    expect(endfieldGuideVersion(crisis.currentVersion!, 'zh')).toContain('已结束');
    expect(endfieldGuideVersion(history.currentVersion!, 'zh')).toContain('历史回顾');
    for (const guide of [crisis, history]) {
      expect(endfieldGuideVersion(guide.currentVersion!, 'zh')).not.toMatch(/[a-z]/i);
      expect(endfieldGuideVersion(guide.currentVersion!, 'en')).not.toBe(endfieldGuideVersion(guide.currentVersion!, 'zh'));
      expect(endfieldGuideVersion(guide.currentVersion!, 'ja')).toContain('中国版');
    }
  });
});
