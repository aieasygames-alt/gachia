import { expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContentReviewNotice } from '@/components/wiki/content-review-notice';
import { isContentUnderReview } from '@/lib/seo-metadata';
import { getCharacterListData, getCharacterMetaData } from '@/lib/game-data/characters';
import { getGuideListData } from '@/lib/game-data/guides';
import sitemap from '@/app/sitemaps/main/sitemap';
import characters from '../../../packages/data/games/roco/raw-characters.json';
import guides from '../../../packages/data/games/roco/raw-guides.json';

it.each(['zh', 'en', 'ja'] as const)('keeps community mechanics distinct from official-source approval in %s', locale => {
  const html = renderToStaticMarkup(createElement(ContentReviewNotice, { reviewedAt: '2026-12-02', locale, sourceChecked: true, communityReference: true }));
  expect(html).toContain('data-content-review="official-and-cn-community"');
  expect(html).not.toContain('data-content-review="official-source-update"');
  expect(html).toContain({ zh: '培养方向为编辑分析', en: 'training directions are editorial analysis', ja: '育成方向は編集部考察' }[locale]);
  expect(html).toContain({ zh: '国际服当前机制', en: 'Current global mechanics', ja: '国際版の現行仕様' }[locale]);
});

it('requires the explicit editorial marker rather than interpreting arbitrary source statuses as approval', () => {
  for (const input of [null, undefined, true, [], {}, { contentReview: null }, { contentReview: 'needs_verification' }, { contentReview: { status: 'verified' } }]) {
    expect(isContentUnderReview(input)).toBe(false);
  }
  expect(isContentUnderReview({ contentReview: { status: 'needs_verification' } })).toBe(true);
});

it.each(['zh', 'en', 'ja'] as const)('propagates editorial status through %s list and metadata adapters', async locale => {
  const list = await getCharacterListData('roco', locale);
  const guideList = await getGuideListData('roco', locale);
  for (const row of characters.filter(isContentUnderReview)) {
    const meta = await getCharacterMetaData('roco', row.id, locale);
    expect(isContentUnderReview(meta)).toBe(true);
    const card = list.find(entry => entry.id === row.id)!;
    expect(card.rarityLabel).toBeUndefined();
    expect(card.rankGroup).toBe('all');
    expect(card.elementLabel).toBe({ zh: '待核实', en: 'Unverified', ja: '未確認' }[locale]);
  }
  for (const row of guides.filter(isContentUnderReview)) {
    expect(guideList.guides.find(entry => entry.id === row.id)?.title).toBe(locale === 'zh' ? row.title : locale === 'ja' ? row.titleJa : row.titleEn);
  }
});

it('excludes reviewed details in every locale without globally dropping readable Roco pages', async () => {
  const urls = new Set((await sitemap()).map(row => row.url));
  for (const locale of ['zh', 'en', 'ja']) {
    for (const row of characters.filter(isContentUnderReview)) expect(urls.has(`https://gachia.com/${locale}/roco/characters/${row.id}`)).toBe(false);
    for (const row of guides.filter(isContentUnderReview)) expect(urls.has(`https://gachia.com/${locale}/roco/guides/${row.id}`)).toBe(false);
    expect(urls.has(`https://gachia.com/${locale}/roco/characters`)).toBe(true);
    expect(urls.has(`https://gachia.com/${locale}/roco/guides`)).toBe(true);
  }
  expect(urls.has('https://gachia.com/en/roco/guides/starter-guide')).toBe(false);
  expect(urls.has('https://gachia.com/en/roco/guides/global-player-feedback-roadmap-playbook')).toBe(false);
});

// Unit calls have no Next request; production request handling stays real.
vi.mock('next/server', async importOriginal => ({
  ...await importOriginal<typeof import('next/server')>(),
  connection: async () => {},
}));
