import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { anantaCharacters, characters, getAnantaCharacterById, getAnantaCharacterName, getAnantaCharacterImage } from '@gachia/data/games/ananta/characters';
import { AnantaCharacterReview, anantaCharacterMetadata } from '../components/wiki/ananta-character-review';
import { getCharacterListData, getCharacterMetaData, getCharactersForStaticParams } from '../lib/game-data/characters';
vi.mock('@/lib/i18n/navigation', async () => {
  const { createElement } = await import('react');
  return { Link: (props: { href: string; children: import('react').ReactNode }) => createElement('a', props) };
});
const ids = ['captain', 'seymour', 'taffy'];
describe('Ananta identity-only profiles', () => {
  it('preserves all ten routes and separates showcases from playable tool data', async () => {
    expect(anantaCharacters).toHaveLength(10);
    expect(await getCharactersForStaticParams('ananta')).toHaveLength(10);
    expect(getAnantaCharacterById('seymour')?.name).toBe('赛默');
    expect(getAnantaCharacterById('taffy')?.name).toBe('塔菲');
    for (const id of ids) {
      const char = getAnantaCharacterById(id)!;
      expect(char.status).toBe('showcased');
      expect(char.availableAtLaunch).toBe(false);
      expect(char.tierRank).toBe('unrated');
      expect(getAnantaCharacterImage(char)).toBe('');
      expect(getAnantaCharacterName(char, 'ja')).toBe(char.nameEn);
      expect(characters.find(c => c.id === id)).toBeUndefined();
      const meta = await getCharacterMetaData('ananta', id, 'zh');
      expect(meta?.tierRank).toBeUndefined();
      expect(meta?.elementLabel).toBe('');
    }
    const list = await getCharacterListData('ananta', 'zh');
    expect(list.filter(char => ids.includes(char.id)).every(char => char.rarityLabel === '' && char.rankGroup === '')).toBe(true);
  });
  it.each(['zh', 'en', 'ja'] as const)('shows reviewed and legacy entries without old stat cards in %s', locale => {
    const html = renderToStaticMarkup(createElement(AnantaCharacterReview, { locale }));
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    for (const char of anantaCharacters) expect(html).toContain(`/ananta/characters/${char.id}`);
    expect(html).toContain('(3)');
    expect(html).toContain('(7)');
    expect(html).not.toContain('(0)');
    expect(html).toContain(locale === 'zh' ? '2026年12月1日' : locale === 'en' ? 'December 1, 2026' : '2026年12月1日');
    expect(characters).toHaveLength(0);
    expect(html).not.toContain('<img');
    expect(html).not.toContain('SSR');
    expect(html).not.toContain('0★');
    expect(anantaCharacterMetadata(locale).robots.index).toBe(locale !== 'ja');
  });
  it.each(ids)('renders only sourced introduction and existing FAQ shape at %s', id => {
    const char = getAnantaCharacterById(id)!;
    for (const locale of ['zh', 'en', 'ja'] as const) {
      const html = renderToStaticMarkup(createElement(AnantaCharacterReview, { locale, character: char }));
      expect(html.match(/<h1[ >]/g)).toHaveLength(1);
      expect(html.match(/<details[ >]/g)).toHaveLength(char.faq.length);
      expect(html).toContain('https://ananta.163.com/index.html');
      expect(html).toContain('https://store.steampowered.com/app/4814120/ANANTA/');
      expect(html).not.toContain('<img');
      for (const old of ['Chaos Combo','Data Spiral','Power Slam','SS Tier','★★★★★','0★']) expect(html).not.toContain(old);
      const meta = anantaCharacterMetadata(locale, char);
      expect(meta.title).not.toContain('Build Guide');
      expect(meta.robots.index).toBe(locale !== 'ja');
      expect(meta.alternates.canonical).toBe(`https://gachia.com/${locale}/ananta/characters/${id}`);
    }
  });
  it.each(['aileen', 'ringo', 'bansy', 'lykaia', 'dila', 'mechanika', 'alan'])('retains pending route %s without asserting an official identity or playable data', async id => {
    const char = getAnantaCharacterById(id)!;
    expect(char.status).toBe('identity-unconfirmed');
    expect(char.availableAtLaunch).toBe(false);
    expect(characters.find(c => c.id === id)).toBeUndefined();
    expect(getAnantaCharacterImage(char)).toBe('');
    expect((await getCharacterMetaData('ananta', id, 'zh'))?.tierRank).toBeUndefined();
    for (const locale of ['zh', 'en', 'ja'] as const) {
      const meta = anantaCharacterMetadata(locale, char);
      expect(meta.robots.index).toBe(false);
      expect(meta.alternates).not.toHaveProperty('languages');
      expect(meta.alternates.canonical).toBe(`https://gachia.com/${locale}/ananta/characters/${id}`);
      const html = renderToStaticMarkup(createElement(AnantaCharacterReview, { locale, character: char }));
      expect(html.match(/<details[ >]/g)).toHaveLength(1);
      expect(html).toContain(id);
      const newReview = ['lykaia', 'dila', 'mechanika', 'alan'].includes(id);
      expect(html).toContain(locale === 'en' ? (newReview ? 'December 1, 2026' : 'November 30, 2026') : (newReview ? '2026年12月1日' : '2026年11月30日'));
      expect(meta.title.match(/Identity unconfirmed|身份待核验|人物の対応は確認待ち/g)).toHaveLength(1);
      expect(html).toContain('https://ananta.163.com/index.html');
      for (const old of ['<img', 'SSR', '0★', '★★★★★', 'Dream Garden', 'Void Rift', 'Pudding', 'Surge Bind', 'Chaos Gauntlet', 'Psyche Amplify']) expect(html).not.toContain(old);
    }
    const list = await getCharacterListData('ananta', 'zh');
    expect(list.find(c => c.id === id)?.rarityLabel).toBe('');
    expect(list.find(c => c.id === id)?.rankGroup).toBe('');
  });

});
