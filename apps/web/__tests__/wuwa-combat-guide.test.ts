import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import middleware from '../middleware';
import { getGuideById, getGuideContent, getGuideFaqAnswer } from '@gachia/data/games/wuwa/guides';
import { getGuideListData } from '../lib/game-data/guides';

const guide = getGuideById('combat-system-guide')!;
describe('WuWa combat guide publication', () => {
  it.each(['zh', 'en', 'ja'] as const)('serves fresh HTML and RSC for the refreshed guide in %s', lang => {
    for (const headers of [new Headers(), new Headers({ RSC: '1', 'Next-Router-Prefetch': '1' })]) {
      expect(middleware(new NextRequest(`https://gachia.com/${lang}/wuwa/guides/combat-system-guide`, { headers })).headers.get('cache-control')).toBe('no-store');
      expect(middleware(new NextRequest(`https://gachia.com/${lang}/zzz/guides/combat-system-guide`, { headers })).headers.get('cache-control')).not.toBe('no-store');
    }
  });

  it('requires full outgoing Concerto in both body and FAQ instead of promising every switch triggers skills', () => {
    expect(guide.content).toMatch(/在场角色的协奏能量充满后切换角色/);
    expect(guide.contentEn).toMatch(/on-field Resonator’s Concerto Energy is full/);
    expect(getGuideFaqAnswer(guide.faq[0]!, 'zh')).toContain('不会');
    expect(getGuideFaqAnswer(guide.faq[0]!, 'en')).toContain('No.');
    expect(getGuideFaqAnswer(guide.faq[0]!, 'en')).toContain('clears that energy');
    for (const copy of [guide.content, guide.contentEn]) expect(copy).not.toMatch(/切入角色时自动释放|Automatically triggered when switching IN|Grants invincibility frames|Press Z to/);
  });

  it('keeps the three energy/mechanic systems distinct in the reader-facing FAQ', () => {
    const zh = getGuideFaqAnswer(guide.faq[1]!, 'zh');
    const en = getGuideFaqAnswer(guide.faq[1]!, 'en');
    for (const term of ['协奏能量', '共鸣解放', '共鸣回路']) expect(zh).toContain(term);
    for (const term of ['Concerto', 'Resonance Liberation', 'Forte Circuit']) expect(en).toContain(term);
    expect(guide.content).toContain('共鸣回路也不等同于固有技能');
  });

  it.each(['zh', 'en'] as const)('keeps official references and Lili data limits visible in %s', lang => {
    const text = getGuideContent(guide, lang);
    for (const id of [691, 5779, 5733]) expect(text).toContain(`https://mc.kurogames.com/main/news/detail/${id}`);
    expect(text).not.toContain('/detail/392');
    expect(text).toContain(`/${lang}/wuwa/characters/lili`);
    expect(getGuideFaqAnswer(guide.faq[2]!, lang)).toMatch(lang === 'zh' ? /进一步核实/ : /further verification/);
  });

  it('projects refreshed metadata and the existing Japanese English fallback without adding a false publication date', async () => {
    for (const lang of ['zh', 'en', 'ja'] as const) {
      const list = await getGuideListData('wuwa', lang);
      const entry = list.guides.find(g => g.id === guide.id);
      expect(entry?.title).toBe(lang === 'zh' ? guide.title : guide.titleEn);
    }
    expect(getGuideContent(guide, 'ja')).toBe(guide.contentEn);
    expect(guide).not.toHaveProperty('date');
    expect(guide).not.toHaveProperty('updatedAt');
  });
});
