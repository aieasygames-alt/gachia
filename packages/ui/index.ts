import { headerFeaturedGameIds } from './header-navigation';
import { GAMES, GAME_IDS } from '@gachia/core';
import type { GameId, SupportedLocale } from '@gachia/core';

export type HeaderRoute = {
  id: string;
  label: Record<SupportedLocale, string>;
};

export const headerGameIds = GAME_IDS;
export { headerFeaturedGameIds } from './header-navigation';
export const headerMoreGameIds = GAME_IDS.filter((id) => !headerFeaturedGameIds.includes(id as typeof headerFeaturedGameIds[number]));

export const headerLanguageLabels: Record<SupportedLocale, string> = {
  zh: '中文',
  en: 'EN',
  ja: 'JA',
};

export const sharedHeaderLayout = {
  desktopInset: 16,
  mobileInset: 12,
  compactBreakpoint: 1023,
} as const;

export function mainSitePath(locale: SupportedLocale, path = '') {
  return `https://gachia.com/${locale}${path}`;
}

export function headerGameName(gameId: GameId, locale: SupportedLocale) {
  return GAMES[gameId].name[locale];
}

export type SharedHeaderGameItem = {
  id: GameId;
  label: string;
};

export type SharedHeaderModel = {
  featuredGames: SharedHeaderGameItem[];
  moreGames: SharedHeaderGameItem[];
  moreGamesLabel: string;
  languages: Array<{ locale: SupportedLocale; label: string }>;
};

export function createSharedHeaderModel(locale: SupportedLocale): SharedHeaderModel {
  const toItem = (id: GameId): SharedHeaderGameItem => ({ id, label: headerGameName(id, locale) });
  const localizedGameIds = locale === 'zh' ? headerGameIds : headerGameIds.filter((id) => id !== 'lvmeng');

  return {
    featuredGames: headerFeaturedGameIds.filter((id) => localizedGameIds.includes(id)).map(toItem),
    moreGames: headerMoreGameIds.filter((id) => localizedGameIds.includes(id)).map(toItem),
    moreGamesLabel: locale === 'zh' ? '更多游戏' : locale === 'ja' ? 'その他のゲーム' : 'More games',
    languages: (['zh', 'en', 'ja'] as const).map((target) => ({ locale: target, label: headerLanguageLabels[target] })),
  };
}

export type SharedHeaderLink = {
  href: string;
  label: string;
  current?: boolean;
};

export type SharedGameHeaderModel = {
  gameId: GameId;
  locale: SupportedLocale;
  brandHref: string;
  searchLabel: string;
  skipLabel: string;
  featuredGames: SharedHeaderGameItem[];
  moreGames: SharedHeaderGameItem[];
  moreGamesLabel: string;
  localeLinks: SharedHeaderLink[];
  sectionLabel: string;
  sectionLinks: SharedHeaderLink[];
};

export function createSharedGameHeaderModel({
  gameId,
  locale,
  localeLinks,
  sectionLabel,
  sectionLinks,
  brandHref = mainSitePath(locale),
}: {
  gameId: GameId;
  locale: SupportedLocale;
  localeLinks: SharedHeaderLink[];
  sectionLabel: string;
  sectionLinks: SharedHeaderLink[];
  brandHref?: string;
}): SharedGameHeaderModel {
  const header = createSharedHeaderModel(locale);

  return {
    gameId,
    locale,
    brandHref,
    searchLabel: locale === 'zh' ? '搜索' : locale === 'ja' ? '検索' : 'Search',
    skipLabel: locale === 'zh' ? '跳至主要内容' : locale === 'ja' ? '本文へ移動' : 'Skip to main content',
    featuredGames: header.featuredGames,
    moreGames: header.moreGames,
    moreGamesLabel: header.moreGamesLabel,
    localeLinks,
    sectionLabel,
    sectionLinks,
  };
}

export { SharedGameHeader } from './shared-game-header';
