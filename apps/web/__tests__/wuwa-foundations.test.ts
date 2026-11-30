import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import middleware from '../middleware';
import { WuWaTeams } from '../app/[lang]/[game]/teams/wuwa-teams-client';
import { getCharacterListData } from '@/lib/game-data/characters';
import { getWeaponListData, getWeaponDetailData } from '@/lib/game-data/weapons';
import guides from '@gachia/data/games/wuwa/raw-guides.json';

describe('WuWa foundation corrections', () => {
  it.each(['zh', 'en', 'ja'] as const)('renders exactly three accessible slots in %s', locale => {
    const html = renderToStaticMarkup(createElement(WuWaTeams, { locale }));
    const labels = locale === 'zh' ? ['选择第1位角色','选择第2位角色','选择第3位角色'] : locale === 'en' ? ['Select slot 1','Select slot 2','Select slot 3'] : ['スロット1を選択','スロット2を選択','スロット3を選択'];
    for (const label of labels) expect(html).toContain(`aria-label="${label}"`);
    expect((html.match(/border-dashed/g) ?? []).length).toBe(3);
    expect(html).toContain('(0/3)');
    expect(html).not.toMatch(/Team Stats Total|队伍属性总和|Hyperbloom/);
  });

  it('uses the corrected facts in list filters, not only raw JSON', async () => {
    const characters = await getCharacterListData('wuwa', 'zh');
    expect(characters.find(c => c.id === 'jianxin')).toMatchObject({ rarityLabel: '5★', rankGroup: '5★' });
    const weapons = await getWeaponListData('wuwa', 'zh');
    expect(weapons.find(w => w.id === 'blazing-brilliance')).toMatchObject({ name: '赫奕流明', typeGroup: 'Sword', typeLabel: '迅刀' });
  });

  it('localizes Sword and Broadblade without swapping their Chinese classes', async () => {
    const weapon = await getWeaponDetailData('wuwa', 'blazing-brilliance', 'zh');
    expect(JSON.stringify(weapon)).toContain('迅刀');
    const broadblade = await getWeaponDetailData('wuwa', 'ages-of-harvest', 'zh');
    expect(JSON.stringify(broadblade)).toContain('长刃');
  });

  it('removes the invalid recommendation from both guide languages and FAQ', () => {
    const guide = guides.find(g => g.id === 'echo-system-guide')!;
    expect(guide.content).toContain('4+4+1+1+1 | 11');
    expect(guide.content).toContain('超出12上限');
    expect(guide.contentEn).toContain('4+4+1+1+1 = 11');
    expect(guide.faq?.[0]?.answerZh).toContain('不能装配');
    expect(guide.faq?.[0]?.answer).not.toContain('12+ COST');
    expect(guide.content).not.toContain('总COST上限随Union Level');
    expect(guide.faq?.[2]?.answer).not.toContain('60 Waveplate per attempt');
  });

  it.each(['zh','en','ja'])('serves changed consumers without stale HTML or RSC in %s', locale => {
    for (const slug of ['teams','characters','weapons','tier-list','characters/jianxin','weapons/blazing-brilliance','guides/echo-system-guide']) {
      for (const headers of [{}, {RSC: '1', 'Next-Router-Prefetch': '1'}] as Record<string, string>[]) {
        expect(middleware(new NextRequest(`https://gachia.com/${locale}/wuwa/${slug}`, {headers})).headers.get('cache-control')).toBe('no-store');
      }
    }
    expect(middleware(new NextRequest(`https://gachia.com/${locale}/wuwa/characters/jiyan`)).headers.get('cache-control')).toBe('no-store');
  });
});
