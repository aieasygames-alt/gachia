/** Public entry metadata only. Content and routes are served by each independent Worker. */
export const INDEPENDENT_GAME_HUBS = [{
  id: 'petit-planet', name: '星布谷地', locale: 'zh', primary: '#80c9a5',
  image: '/_games/petit-planet/cover.png',
  description: '公测信息、官方预约入口与开服常见问题。',
  links: [
    { href: '/zh/petit-planet', label: '游戏首页' },
    { href: '/zh/petit-planet/guides/reservation-download', label: '预约与下载' },
    { href: '/zh/petit-planet/guides/launch-faq', label: '公测 FAQ' },
    { href: '/zh/petit-planet/guides', label: '攻略百科' },
  ],
}] as const;
export const independentGameHubs = (locale: string) => INDEPENDENT_GAME_HUBS.filter(hub => hub.locale === locale);
