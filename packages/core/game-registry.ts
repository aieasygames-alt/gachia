import { GAMES, GAME_IDS } from './constants';
import { GAME_DEPLOYMENTS, type GameDeployment } from './deployments';
import type { GameId, SupportedLocale } from './types';

// Legacy data modules remain typed by GameId; discovery also covers native owners.
export type PublicGameId = GameId | 'petit-planet';
export type GameRuntime = 'main' | 'next-worker' | 'native-worker';
export type SitemapOwner = 'main' | 'independent';

export interface PublicGame {
  id: PublicGameId;
  name: Record<SupportedLocale, string>;
  publicLocales: readonly SupportedLocale[];
  primary: string;
  image: string;
  modules: readonly string[];
  runtime: GameRuntime;
  sitemapOwner: SitemapOwner;
  deployment?: GameDeployment;
}

const DEFAULT_PUBLIC_LOCALES: readonly SupportedLocale[] = ['zh', 'en', 'ja'];
const GAME_PUBLIC_LOCALES: Partial<Record<PublicGameId, readonly SupportedLocale[]>> = {
  lvmeng: ['zh'],
  'petit-planet': ['zh'],
};

function resolveRuntime(id: PublicGameId, deployment?: GameDeployment): GameRuntime {
  if (id === 'petit-planet') return 'native-worker';
  return deployment?.deployment === 'game' ? 'next-worker' : 'main';
}

function resolveSitemapOwner(deployment?: GameDeployment): SitemapOwner {
  return deployment?.deployment === 'game' && deployment.status === 'live' ? 'independent' : 'main';
}

export const PUBLIC_GAME_REGISTRY: readonly PublicGame[] = [
  ...GAME_IDS.map((id): PublicGame => {
    const deployment = GAME_DEPLOYMENTS[id];
    return {
      id,
      name: GAMES[id].name,
      publicLocales: GAME_PUBLIC_LOCALES[id] ?? DEFAULT_PUBLIC_LOCALES,
      primary: GAMES[id].theme.primary,
      image: `/images/og/${id}.webp`,
      modules: Object.entries(GAMES[id].routes).filter(([, enabled]) => enabled).map(([route]) => route),
      runtime: resolveRuntime(id, deployment),
      sitemapOwner: resolveSitemapOwner(deployment),
      deployment,
    };
  }),
  {
    id: 'petit-planet',
    name: { zh: '星布谷地', en: 'Petit Planet', ja: 'プチプラネット' },
    publicLocales: GAME_PUBLIC_LOCALES['petit-planet'] ?? ['zh'],
    primary: '#80c9a5',
    image: '/_games/petit-planet/cover.png',
    modules: ['guides', 'search'],
    runtime: resolveRuntime('petit-planet', GAME_DEPLOYMENTS['petit-planet']),
    sitemapOwner: resolveSitemapOwner(GAME_DEPLOYMENTS['petit-planet']),
    deployment: GAME_DEPLOYMENTS['petit-planet'],
  },
];

export const MAIN_SITEMAP_GAME_IDS: readonly PublicGameId[] = PUBLIC_GAME_REGISTRY
  .filter(game => game.sitemapOwner === 'main')
  .map(game => game.id);

export function publicGames(locale: SupportedLocale) {
  return PUBLIC_GAME_REGISTRY.filter(game => game.publicLocales.includes(locale));
}

export function publicGame(id: string) {
  return PUBLIC_GAME_REGISTRY.find(game => game.id === id);
}

export function publicGameDeployments(): Record<string, GameDeployment | undefined> {
  return Object.fromEntries(PUBLIC_GAME_REGISTRY.map(game => [game.id, game.deployment]));
}
