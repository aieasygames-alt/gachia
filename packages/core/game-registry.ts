import { GAMES, GAME_IDS } from './constants';
import { GAME_DEPLOYMENTS, type GameDeployment } from './deployments';
import type { GameId, SupportedLocale } from './types';

// Legacy data modules remain typed by GameId; discovery also covers native owners.
export type PublicGameId = GameId | 'petit-planet';
export interface PublicGame {
  id: PublicGameId;
  name: Record<SupportedLocale, string>;
  publicLocales: readonly SupportedLocale[];
  primary: string;
  image: string;
  modules: readonly string[];
  deployment?: GameDeployment;
}

export const PUBLIC_GAME_REGISTRY: readonly PublicGame[] = [
  ...GAME_IDS.map(id => ({ id, name: GAMES[id].name,
    publicLocales: id === 'lvmeng' ? ['zh'] as const : ['zh', 'en', 'ja'] as const,
    primary: GAMES[id].theme.primary, image: `/images/og/${id}.webp`,
    modules: Object.entries(GAMES[id].routes).filter(([, enabled]) => enabled).map(([route]) => route),
    deployment: GAME_DEPLOYMENTS[id],
  })),
  { id: 'petit-planet', name: { zh: '星布谷地', en: 'Petit Planet', ja: 'プチプラネット' },
    publicLocales: ['zh'], primary: '#80c9a5', image: '/_games/petit-planet/cover.png',
    modules: ['guides', 'search'],
    deployment: GAME_DEPLOYMENTS['petit-planet'],
  },
];

export function publicGames(locale: SupportedLocale) {
  return PUBLIC_GAME_REGISTRY.filter(game => game.publicLocales.includes(locale));
}

export function publicGame(id: string) {
  return PUBLIC_GAME_REGISTRY.find(game => game.id === id);
}

export function publicGameDeployments(): Record<string, GameDeployment | undefined> {
  return Object.fromEntries(PUBLIC_GAME_REGISTRY.map(game => [game.id, game.deployment]));
}
