import { PUBLIC_GAME_REGISTRY, GAMES } from '@gachia/core';

/** Native owners share public identity, locales, images and deployment discovery with the platform. */
export const INDEPENDENT_GAME_HUBS = PUBLIC_GAME_REGISTRY.filter(game => !Object.hasOwn(GAMES, game.id)).flatMap(game =>
  game.publicLocales.map(locale => ({
    id: game.id, name: game.name[locale], locale, primary: game.primary, image: game.image,
    description: '公测信息、官方预约入口与开服常见问题。',
    links: [
      { href: `/${locale}/${game.id}`, label: '游戏首页' },
      { href: `/${locale}/${game.id}/guides/reservation-download`, label: '预约与下载' },
      { href: `/${locale}/${game.id}/guides/launch-faq`, label: '公测 FAQ' },
      { href: `/${locale}/${game.id}/guides`, label: '攻略百科' },
    ],
  })));
export const independentGameHubs = (locale: string) => INDEPENDENT_GAME_HUBS.filter(hub => hub.locale === locale);
