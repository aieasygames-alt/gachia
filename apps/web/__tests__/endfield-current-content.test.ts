import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import middleware from '../middleware';
import { getEndfieldGuideById, getEndfieldGuideContent, getEndfieldGuideFaqAnswer } from '@gachia/data/games/endfield/guides';
import { getVersionSnapshot } from '@/lib/version-snapshots';
import { getOfficialContentUpdates } from '@gachia/data/official-content-updates';

describe('Endfield current CN publication', () => {
  it('separates publication date, check date and future reward availability', () => {
    expect(getVersionSnapshot('endfield')).toMatchObject({ releaseDate: '2026-11-25', dateKind: 'release', lastUpdatedAt: '2026-11-28', status: 'live' });
    const notice = getOfficialContentUpdates('endfield')[0]!;
    expect(notice.facts[0]?.zh).toContain('并非11月28日已可领取');
    expect(notice.facts[1]?.zh).toContain('服务器时间');
    expect(notice.facts[2]?.zh).toContain('邮件有效30天');
    expect(notice.facts[2]?.zh).toContain('邮件下次版本维护失效');
  });

  it('uses the current search article without the automatic test-archive prefix', () => {
    const current = getEndfieldGuideById('gacha-headhunting-guide')!;
    const old = getEndfieldGuideById('crisis-contract-guide')!;
    for (const locale of ['zh', 'en', 'ja'] as const) {
      expect(getEndfieldGuideContent(current, locale)).not.toMatch(/^## Pioneer Test/);
      expect(getEndfieldGuideContent(old, locale)).not.toMatch(/^## Pioneer Test/);
      expect(getEndfieldGuideContent(old, locale)).toContain('2026/12/02 04:00');
      const content = getEndfieldGuideContent(current, locale);
      expect(content).toContain('https://endfield.hypergryph.com/news/8535');
      expect(content).toContain('240');
      expect(getEndfieldGuideFaqAnswer(current.faq[0]!, locale)).not.toMatch(/100抽硬保底|Hard pity at 100/);
    }
    expect(getEndfieldGuideContent(current, 'ja')).toBe(current.contentEn);
  });


  it('serves the refreshed combat and industry guides with sourced mechanics in every locale', () => {
    for (const id of ['combat-system-guide', 'base-building-guide']) {
      const guide = getEndfieldGuideById(id)!;
      expect(guide.updatedAt).toBe('2026-11-28');
      for (const locale of ['zh', 'en', 'ja'] as const) {
        const content = getEndfieldGuideContent(guide, locale);
        expect(content).not.toMatch(/^## Pioneer Test/);
        expect(content).toContain('https://endfield.hypergryph.com/news/5979');
        expect(content).toContain('https://endfield.hypergryph.com/news/6094');
        expect(content).toContain('gameEntryId=623');
      }
      expect(getEndfieldGuideContent(guide, 'ja')).toBe(guide.contentEn);
    }
    const combat = getEndfieldGuideById('combat-system-guide')!;
    expect(combat.content).toContain('战技：看共享技力');
    expect(combat.content).toContain('终结技：看该干员自己的能量');
    expect(combat.content).not.toMatch(/部署费用|切换时有短暂无敌/);
    const base = getEndfieldGuideById('base-building-guide')!;
    expect(base.content).toContain('完成「重建家园·其二」后解锁');
    expect(base.content).toContain('物资调度终端升至4级');
    expect(base.content).toContain('建设进度奖励仍可继续获取');
    expect(base.content).not.toMatch(/塔拉二号|制造站|训练室/);
  });

  it('corrects the beginner identity and keeps the three sourced paths connected', () => {
    const beginner = getEndfieldGuideById('beginner-guide')!;
    expect(beginner.content).toContain('玩家身份是管理员，探索地点为塔卫二');
    expect(beginner.content).not.toMatch(/欢迎，博士|塔拉二号|驻派博士/);
    expect(beginner.content).toContain('不合并承诺每个新号都可领4800');
    expect(beginner.content).toContain('/endfield/guides/gacha-headhunting-guide');
    expect(beginner.content).toContain('/endfield/guides/download-install-guide');
  });

  it.each(['zh', 'en', 'ja'])('prevents cached HTML and prefetched RSC from mixing publication batches in %s', locale => {
    for (const suffix of ['', '/version', '/events', '/guides', '/download', '/guides/beginner-guide', '/guides/gacha-headhunting-guide', '/guides/download-install-guide', '/guides/combat-system-guide', '/guides/base-building-guide']) {
      for (const headers of [new Headers(), new Headers({ RSC: '1', 'Next-Router-Prefetch': '1' })]) {
        const response = middleware(new NextRequest(`https://gachia.com/${locale}/endfield${suffix}`, { headers }));
        expect(response.headers.get('cache-control')).toBe('no-store');
      }
    }
    const old = middleware(new NextRequest(`https://gachia.com/${locale}/endfield/guides/best-operators-tier-list`));
    expect(old.headers.get('cache-control')).toBe('no-store');
  });
});
