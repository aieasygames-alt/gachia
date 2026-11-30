import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import middleware from '../middleware';
import guides from '@gachia/data/games/wuwa/raw-guides.json';
import { getGuideListData } from '../lib/game-data/guides';
import { getGuideById, getGuideContent } from '@gachia/data/games/wuwa/guides';

const slugs = ['yangyang-suisui-sp-pull-plan', 'farming-guide', 'steam-xbox-game-pass-starter'];
describe('WuWa current-player refresh', () => {
  it.each(['zh', 'en', 'ja'] as const)('invalidates changed HTML and RSC without changing other games in %s', locale => {
    for (const slug of [...slugs.map(s => `guides/${s}`), 'download']) {
      for (const headers of [{}, { RSC: '1', 'Next-Router-Prefetch': '1' }] as Record<string,string>[]) {
        expect(middleware(new NextRequest(`https://gachia.com/${locale}/wuwa/${slug}`, { headers })).headers.get('cache-control')).toBe('no-store');
      }
    }
    expect(middleware(new NextRequest(`https://gachia.com/${locale}/hi3/download`)).headers.get('cache-control')).not.toBe('no-store');
  });

  it('keeps phase boundaries and ordinary character guarantee separate in both languages', () => {
    const g = guides.find(g => g.id === slugs[0])!;
    for (const text of [g.content, g.contentEn!]) {
      expect(text).toContain('09:59'); expect(text).toContain('10:00'); expect(text).toContain('160');
      expect(text).toContain('4954'); expect(text).toContain('5748');
    }
    expect(g.faq?.[2]?.answerZh).toContain('不保证当期UP');
    expect(g.content).not.toContain('玩法解释 + 抽卡影响');
    expect(g.date).toBe('2026-07-21'); // Preserve publication history; review date is in the body.
  });

  it('keeps repeat challenge UX separate from costs and missing material mappings', () => {
    const g = guides.find(g => g.id === slugs[1])!;
    for (const challenge of ['模拟领域','凝素领域','讨伐强敌','战歌重奏','无音清剿']) expect(g.content).toContain(challenge);
    expect(g.content).toContain('没有因此承诺免费领奖');
    expect(g.content).toContain('分项培养计算器');
    expect(g.content).toContain('Encore 3.8社区数据库');
    expect(g.contentEn).toContain('does not promise free rewards');
  });

  it('distinguishes full storage and selected platform capabilities in both languages', () => {
    const g = guides.find(g => g.id === slugs[2])!;
    for (const text of [g.content, g.contentEn!]) {
      for (const value of ['100GB', '155GB', '60GB', '15GB', '13GB', '5723', '5779', 'PSSR']) expect(text).toContain(value);
    }
    expect(g.content).toContain('PS5、Xbox Series S');
    expect(g.content).toContain('部分获资格账号');
  });

  it('exposes updated copy through actual guide metadata/detail consumers', async () => {
    const list = await getGuideListData('wuwa', 'zh');
    for (const slug of slugs) {
      const meta = list.guides.find(g => g.id === slug);
      const detail = getGuideById(slug)!;
      expect(meta?.title).toContain('3.8');
      expect(getGuideContent(detail, 'en')).toContain('November 28');
    }
  });
});
