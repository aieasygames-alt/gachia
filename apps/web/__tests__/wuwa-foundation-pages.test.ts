import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import type { WuWaCharacter } from '@gachia/data/games/wuwa/types';

const { foundation } = vi.hoisted(() => ({ foundation: {
  id: 'lili', name: '莉莉', rarity: 5, element: 'spectro', weaponType: 'Pistols',
  description: '被卷进联邦城共鸣者战争的调香师少女，因特殊的共鸣能力，在战争中成为了一名心理疗愈师。',
  releaseVersion: '3.8', status: 'foundation-only', acquisition: '「盛放于昨日梦土的花朵」角色活动唤取',
  foundationSource: { region: 'CN', checkedOn: '2026-11-28', sources: ['https://mc.kurogames.com/main/news/detail/5779'] },
} satisfies WuWaCharacter }));
vi.mock('@gachia/data/games/wuwa/characters', async importOriginal => {
  const original = await importOriginal<typeof import('@gachia/data/games/wuwa/characters')>();
  const characters = [...original.wuwaCharacters.filter(char => char.id !== foundation.id), foundation];
  return { ...original, wuwaCharacters: characters, getWuWaCharacterById: (id: string) => characters.find(c => c.id === id) };
});
vi.mock('next/dynamic', () => ({ default: () => () => null }));
vi.mock('@/lib/i18n/navigation', () => ({ Link: ({ children, ...props }: { children?: React.ReactNode; [key: string]: unknown }) => createElement('a', props, children) }));

import { WuWaCharacterDetailPage } from '../app/[lang]/[game]/characters/[id]/wuwa-character-detail';
import { generateMetadata } from '../app/[lang]/[game]/characters/[id]/page';
import { getCharacterListData, getCharacterMetaData } from '@/lib/game-data/characters';
import { getWuWaCharacterImage, toWuWaCoreCharacter } from '@gachia/data/games/wuwa/characters';
import { wuwaCharacterMedia } from '@gachia/data/games/wuwa/character-media';
import { getWuWaMaterialCoverage } from '@gachia/data/games/wuwa/extras';

describe('WuWa additive foundation pages', () => {
  it.each(['zh', 'en', 'ja'] as const)('renders the actual foundation detail with source and no fabricated build in %s', locale => {
    const html = renderToStaticMarkup(createElement(WuWaCharacterDetailPage, { id: 'lili', locale }));
    expect(html).toContain('莉莉');
    expect(html).toContain('data-wuwa-foundation-source');
    expect(html).toContain('https://mc.kurogames.com/main/news/detail/5779');
    expect(html).toContain('盛放于昨日梦土的花朵');
    expect(html).toContain('/images/wuwa/characters/lili.webp');
    expect(html).toMatch(/资料待补|Data pending|データ確認中/);
    expect(html).not.toMatch(/2026-11-27|farming-route-guide|href="\/wuwa\/tier-list"|undefined|NaN/);
    if (locale !== 'zh') expect(html).toContain('data-source-language="zh-Hans"');
    if (locale === 'zh') expect(html).toContain('佩枪');
  });

  it.each(['zh', 'en', 'ja'] as const)('exposes the same new identity through list and metadata in %s', async locale => {
    const list = await getCharacterListData('wuwa', locale);
    expect(list).toHaveLength(53);
    expect(list.find(c => c.id === 'lili')).toMatchObject({ name: '莉莉', rarityLabel: '5★', image: 'https://gachia.com/images/wuwa/characters/lili.webp' });
    const meta = await getCharacterMetaData('wuwa', 'lili', locale);
    expect(meta?.foundationSource?.region).toBe('CN');
    const seo = await generateMetadata({ params: Promise.resolve({ lang: locale, game: 'wuwa', id: 'lili' }) });
    expect(seo.title).not.toMatch(/Build Guide|配装攻略|ビルド攻略/);
    expect(seo.robots).toMatchObject({ index: locale === 'zh', follow: true });
    expect(seo.alternates?.canonical).toBe(`https://gachia.com/${locale}/wuwa/characters/lili`);
  });

  it('uses the pinned original official media bytes across detail and core tools', () => {
    const media = wuwaCharacterMedia.lili!;
    const bytes = readFileSync(new URL(`../public${media.path}`, import.meta.url));
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(media.sha256);
    expect(getWuWaCharacterImage(foundation)).toBe(media.path);
    expect(toWuWaCoreCharacter(foundation).images.icon).toBe(media.path);
    expect(toWuWaCoreCharacter(foundation).stats).toEqual({ baseHp: [], baseAtk: [], baseDef: [] });
    expect(getWuWaMaterialCoverage(['lili'])).toEqual({ recordedIds: ['lili'], missingIds: [] });
  });
});
