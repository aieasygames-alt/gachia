import { isStarRailCmsMaterial } from '@gachia/data/cms/starrail-materials';
import { isStarRailCmsEquipment } from '@gachia/data/cms/starrail-equipment';
import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './lib/i18n/routing';
import { GAME_IDS, LOCALES } from '@gachia/core';
import type { GameId, SupportedLocale } from '@gachia/core';
import { isWorkerPreviewOrigin } from './lib/preview-origin';
import { isRetiredPage } from './lib/retired-pages';
import { shadowLocalEnabled } from '../../packages/core/shadow-local-gate';
import { isStarRailCmsGuide } from '@gachia/data/cms/starrail-guides';
import { STARRAIL_CMS_CHARACTERS, STARRAIL_CMS_CHARACTER_ALIASES } from '@gachia/data/cms/starrail-character';
import { ZZZ_PROFILE_REVIEWS } from '@gachia/data/cms/zzz-profiles';
import { ZZZ_EQUIPMENT_REVIEWS } from '@gachia/data/cms/zzz-equipment';

const intlMiddleware = createMiddleware(routing);

const DEFAULT_CANONICAL_LOCALE: LocaleId = 'zh';

type LocaleId = SupportedLocale;

const LEGACY_CHARACTER_LIST_REDIRECTS: Partial<Record<GameId, readonly string[]>> = {
  endfield: ['angelina', 'saria', 'amiya', 'surtr', 'hound', 'fang', 'silverash', 'texas', 'orchid', 'exusiai'],
  nte: ['lacrimosa'],
  sea: ['princess', 'gail', 'edward'],
  starrail: ['griseo'],
};

const LEGACY_STARRAIL_ITEM_SLUGS = ['ancient-spar', 'scorched-acorn', 'storm-eye', 'void-cast-iron'] as const;

const LEGACY_ROOT_ROUTES: Record<string, string> = {
  about: '/zh/about',
  calendar: '/zh/calendar',
  characters: '/zh/games',
  eggs: '/zh/roco/eggs',
  games: '/zh/games',
  guides: '/zh/games',
  map: '/zh/games',
  merchant: '/zh/roco/merchant',
  'pull-planner': '/zh/tools/pull-planner',
  'redeem-codes': '/zh/games',
  'tier-list': '/zh/games',
  'type-chart': '/zh/roco/type-chart',
  'update-radar': '/zh/update-radar',
};

const LEGACY_PATH_REDIRECTS: Record<string, string> = {
  '/tools/pull-planner': '/zh/tools/pull-planner',
  '/sea/guides/spongebob-collab-summer-faq-SpongeBob夏': '/zh/sea/guides/spongebob-collab-summer-faq',
  '/zzz/guides/steam-3-0-start-guide-Steam入門': '/zh/zzz/guides/steam-3-0-start-guide',
};

const GAME_ROUTE_DENYLIST: Partial<Record<GameId, readonly string[]>> = {
  aniimo: ['weapons', 'items', 'tier-list', 'build', 'compare', 'teams', 'artifacts', 'drive-discs', 'disk-sets', 'calculator', 'gacha', 'anomalies'],
  skjh: ['characters', 'tier-list', 'artifacts', 'drive-discs', 'disk-sets', 'compare', 'gacha', 'anomalies'],
  roco: ['items', 'artifacts', 'drive-discs', 'disk-sets', 'calculator', 'compare', 'teams', 'gacha', 'anomalies'],
  sea: ['weapons', 'artifacts', 'drive-discs', 'disk-sets', 'compare', 'teams', 'gacha', 'anomalies', 'map'],
};

function isIndexableRoute(game: GameId, route: string): boolean {
  return !GAME_ROUTE_DENYLIST[game]?.includes(route);
}

const GAME_ROUTE_ALLOWLIST: Partial<Record<GameId, readonly string[]>> = {
  nte: ['characters', 'weapons', 'items', 'tier-list', 'version', 'download', 'map', 'guides', 'disk-sets', 'redeem-codes', 'gacha', 'anomalies'],
  zzz: ['characters', 'weapons', 'items', 'tier-list', 'version', 'download', 'guides', 'drive-discs', 'build', 'compare', 'teams', 'gacha', 'redeem-codes', 'events'],
};

const LVMENG_ROUTES = new Set([
  'characters',
  'guides',
  'starter-guide',
  'world',
  'map',
  'progression',
  'news',
  'version',
  'download',
  'redeem-codes',
  'faq',
  'roadmap',
]);

function isUnsupportedGameRoute(game: GameId, route: string): boolean {
  const allowedRoutes = GAME_ROUTE_ALLOWLIST[game];
  return Boolean(allowedRoutes && !allowedRoutes.includes(route));
}

function asLocale(segment?: string): LocaleId | undefined {
  return LOCALES.includes(segment as LocaleId) ? (segment as LocaleId) : undefined;
}

function asGame(segment?: string): GameId | undefined {
  return GAME_IDS.includes(segment as GameId) ? (segment as GameId) : undefined;
}

function redirectTo(request: NextRequest, pathname: string, clearSearch = false) {
  // NextURL.clone retains the incoming trailing-slash flag when pathname changes.
  const url = new URL(request.nextUrl.href);
  url.pathname = pathname;
  if (clearSearch) url.search = '';
  return NextResponse.redirect(url, 301);
}

function stripLabelSuffix(segment?: string) {
  if (!segment) return undefined;
  const decoded = decodeURIComponent(segment);
  const stripped = decoded
    .replace(/[：:].*$/, '')
    .replace(/[-\s]*[^\x00-\x7F].*$/, '')
    .trim()
    .replace(/-+$/, '');
  return stripped && stripped !== '.' && stripped !== '..' && stripped !== decoded
    ? encodeURIComponent(stripped)
    : undefined;
}

function routeMiddleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let decodedSegments: string[];
  let normalizedSegments: string[];
  try {
    // Decode exactly once per segment; encoded separators must not change route ownership.
    decodedSegments = pathname.split('/').map(segment => decodeURIComponent(segment));
    normalizedSegments = decodedSegments.map(segment => segment.trim().replace(/\s+/g, '-'));
    if (decodedSegments.some(segment => /[/\\\x00-\x1F\x7F]/.test(segment)) ||
        normalizedSegments.some(segment => segment === '.' || segment === '..')) {
      throw new URIError('Unsafe pathname segment');
    }
  } catch {
    return new NextResponse(null, {
      status: 400,
      headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
    });
  }
  if (pathname === '/robots.txt' || pathname === '/sitemap.xml' || pathname.startsWith('/sitemaps/')) return NextResponse.next();
  const decodedPathname = decodedSegments.join('/');
  const segments = pathname.split('/').filter(Boolean);
  const [firstSegment, secondSegment, thirdSegment, fourthSegment] = segments;
  const locale = asLocale(firstSegment);
  const game = asGame(locale ? secondSegment : firstSegment);
  // Let the unsupported items page return 404, not a misleading redirect to the review hub.
  const requiresRocoItemsNotFound = game === 'roco' && (locale ? thirdSegment : secondSegment) === 'items';

  const legacyPathTarget = LEGACY_PATH_REDIRECTS[decodedPathname];
  if (legacyPathTarget) return redirectTo(request, legacyPathTarget);

  if (isRetiredPage(decodedPathname)) {
    return new NextResponse(null, { status: 404 });
  }

  const legacyRootRoute = firstSegment ? LEGACY_ROOT_ROUTES[firstSegment] : undefined;
  if (!locale && !game && segments.length === 1 && legacyRootRoute) {
    return redirectTo(request, legacyRootRoute);
  }

  // Lvmeng is served exclusively by its Chinese dedicated Worker. Never let the
  // main site generate localized or unknown-path fallback pages for it.
  if (game === 'lvmeng') {
    const isSupportedChinesePage = locale === 'zh' && (
      !thirdSegment ||
      LVMENG_ROUTES.has(thirdSegment) ||
      (isStarRailCmsEquipment(thirdSegment ?? '', fourthSegment ?? '') && segments.length === 4) ||
    (thirdSegment === 'characters' && Boolean(fourthSegment) && segments.length === 4)
    );
    if (!isSupportedChinesePage) {
      return new NextResponse(null, { status: 404 });
    }
  }

  if (locale && game && thirdSegment && fourthSegment) {
    const cleanedDetailSegment = stripLabelSuffix(fourthSegment);
    if (cleanedDetailSegment) {
      return redirectTo(request, `/${locale}/${game}/${thirdSegment}/${cleanedDetailSegment}`);
    }
  }

  if (game && !locale) {
    const cleanedSecondSegment = stripLabelSuffix(secondSegment);
    const cleanedThirdSegment = stripLabelSuffix(thirdSegment);

    if (secondSegment && !thirdSegment && cleanedSecondSegment) {
      if (isIndexableRoute(game, cleanedSecondSegment)) {
        return redirectTo(request, `/${DEFAULT_CANONICAL_LOCALE}/${game}/${cleanedSecondSegment}`);
      }
    }

    if (secondSegment && thirdSegment && cleanedThirdSegment) {
      return redirectTo(request, `/${DEFAULT_CANONICAL_LOCALE}/${game}/${secondSegment}/${cleanedThirdSegment}`);
    }
  }

  // Compare URL-encoded paths, not Unicode text against its encoded representation.
  const normalizedPathname = `/${normalizedSegments.filter(Boolean).map(segment => encodeURIComponent(segment)).join('/')}`;
  if (normalizedPathname !== pathname) {
    return redirectTo(request, normalizedPathname);
  }

  // Normalize accidental double-locale URLs, e.g. /en/en/zzz/weapons/starlight-engine.
  if (locale && asLocale(secondSegment)) {
    return redirectTo(request, `/${locale}/${segments.slice(2).join('/')}`);
  }

  // Repair historical URLs that dropped the game segment.
  if (locale && secondSegment === 'items' && thirdSegment && (thirdSegment === 'stagnant-shadow-shape-of-abundance' || LEGACY_STARRAIL_ITEM_SLUGS.includes(thirdSegment as typeof LEGACY_STARRAIL_ITEM_SLUGS[number]))) {
    return redirectTo(request, `/${locale}/starrail/items/${thirdSegment}`);
  }

  if (locale && secondSegment === 'guides' && thirdSegment === 'detailed-tier-list') {
    return redirectTo(request, `/${locale}/nte/guides/${thirdSegment}`);
  }

  // Old Star Rail slug without the canonical hyphen.
  if (locale && secondSegment === 'starrail' && thirdSegment === 'characters' && fourthSegment === 'jingyuan') {
    return redirectTo(request, `/${locale}/starrail/characters/jing-yuan`);
  }

  if (locale && secondSegment === 'starrail' && thirdSegment === 'characters' && fourthSegment === 'preservation-trailblazer') {
    return redirectTo(request, `/${locale}/starrail/characters`);
  }

  if (locale && secondSegment === 'starrail' && thirdSegment === 'characters' && fourthSegment === 'harmony-trailblazer') {
    return redirectTo(request, `/${locale}/starrail/characters`);
  }

  // Wuthering Waves echo detail pages are live, but there is no standalone echo index.
  if (locale && secondSegment === 'wuwa' && thirdSegment === 'echoes' && !fourthSegment) {
    return redirectTo(request, `/${locale}/wuwa`);
  }

  if (locale && game && thirdSegment === 'characters' && fourthSegment) {
    const legacySlugs = LEGACY_CHARACTER_LIST_REDIRECTS[game];
    if (legacySlugs?.includes(fourthSegment)) {
      return redirectTo(request, `/${locale}/${game}/characters`);
    }
  }

  if (locale && game && thirdSegment && !fourthSegment) {
    if (!requiresRocoItemsNotFound && (!isIndexableRoute(game, thirdSegment) || isUnsupportedGameRoute(game, thirdSegment))) {
      return redirectTo(request, `/${locale}/${game}`);
    }
  }

  // Redirect legacy lang-less game URLs to one stable canonical locale.
  if (game && !locale) {
    const targetLocale = DEFAULT_CANONICAL_LOCALE;

    if (secondSegment && !thirdSegment) {
      if (!requiresRocoItemsNotFound && !isIndexableRoute(game, secondSegment)) {
        return redirectTo(request, `/${targetLocale}/${game}`);
      }
    }

    if (game === 'wuwa' && secondSegment === 'echoes' && !thirdSegment) {
      return redirectTo(request, `/${targetLocale}/wuwa`);
    }

    if (game === 'starrail' && secondSegment === 'characters' && thirdSegment === 'jingyuan') {
      return redirectTo(request, `/${targetLocale}/starrail/characters/jing-yuan`);
    }

    if (secondSegment === 'characters' && thirdSegment) {
      const legacySlugs = LEGACY_CHARACTER_LIST_REDIRECTS[game];
      if (legacySlugs?.includes(thirdSegment)) {
        return redirectTo(request, `/${targetLocale}/${game}/characters`);
      }
    }

    return redirectTo(request, `/${targetLocale}${pathname}`);
  }

  // These routes now belong to the game Worker; never serve an empty Main fallback.
  if (locale && game === 'nte' && thirdSegment === 'items') {
    return new NextResponse(null, { status: 404,
      headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
  }
  if (locale && game === 'genshin' && (!thirdSegment ||
      ['characters', 'weapons', 'items', 'artifacts', 'guides', 'redeem-codes', 'build', 'calculator', 'compare', 'teams', 'tier-list', 'map', 'version', 'download', 'gacha'].includes(thirdSegment))) {
    return new NextResponse(null, {
      status: 404,
      headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
    });
  }

  if (locale && game === 'starrail' && thirdSegment === 'characters' && segments.length === 4 && Object.hasOwn(STARRAIL_CMS_CHARACTER_ALIASES, fourthSegment ?? '')) {
    const canonical = STARRAIL_CMS_CHARACTER_ALIASES[fourthSegment as keyof typeof STARRAIL_CMS_CHARACTER_ALIASES];
    const target = new URL(request.nextUrl.href);
    target.pathname = `/${locale}/starrail/characters/${canonical}`;
    const response = NextResponse.redirect(target, 308);
    response.headers.set('Cache-Control', 'no-store');
    return response;
  }

  const response = intlMiddleware(request);

  // Reviewed content must reach readers after each publication, including RSC requests.
  const isStaticAsset = pathname.startsWith('/_next') || pathname.startsWith('/images');
  const isApiRoute = pathname.startsWith('/api/');
  const isHomepage = pathname === '/' || Boolean(locale && segments.length === 1);
  const isMarketIntel = locale && secondSegment === 'tools' && thirdSegment === 'market-intel' && segments.length === 3;
  const isStarRailUpdates = locale && game === 'starrail' && (
    segments.length === 2 ||
    (['version', 'events', 'calculator', 'characters', 'weapons', 'artifacts', 'items'].includes(thirdSegment ?? '') && segments.length === 3) ||
    (isStarRailCmsEquipment(thirdSegment ?? '', fourthSegment ?? '') && segments.length === 4) ||
    (thirdSegment === 'items' && isStarRailCmsMaterial(fourthSegment ?? '') && segments.length === 4) ||
    (thirdSegment === 'characters' && Object.hasOwn(STARRAIL_CMS_CHARACTERS, fourthSegment ?? '') && segments.length === 4) ||
    (thirdSegment === 'guides' && (fourthSegment === 'banner-schedule-guide' || isStarRailCmsGuide(fourthSegment ?? '')) && segments.length === 4)
  );
  const isZzzUpdates = locale && game === 'zzz' && (
    segments.length === 2 ||
    (['version', 'events', 'guides', 'redeem-codes', 'characters', 'weapons', 'drive-discs', 'items', 'download', 'build', 'compare', 'teams', 'gacha', 'tier-list'].includes(thirdSegment ?? '') && segments.length === 3) ||
    (thirdSegment === 'characters' && Object.hasOwn(ZZZ_PROFILE_REVIEWS, fourthSegment ?? '') && segments.length === 4) ||
    (thirdSegment === 'weapons' && ZZZ_EQUIPMENT_REVIEWS[fourthSegment ?? '']?.scope === 'level-60-stats-and-1-star-effect' && segments.length === 4) ||
    (thirdSegment === 'drive-discs' && ['name-and-effects', 'name-effects-and-acquisition'].includes(ZZZ_EQUIPMENT_REVIEWS[fourthSegment ?? '']?.scope ?? '') && Object.hasOwn(ZZZ_EQUIPMENT_REVIEWS, fourthSegment ?? '') && segments.length === 4) ||
    (thirdSegment === 'items' && ['zzz-doomsday-blade', 'zzz-tattered-dreamveil'].includes(fourthSegment ?? '') && segments.length === 4) ||
    (thirdSegment === 'guides' && ['v3-1-anniversary-xbox-guide', 'anniversary-rewards-codes-plan', 'resource-farming-guide', 'farming-route-guide', 'drive-disc-advanced-guide', 'agent-progression-guide', 'drive-disc-guide', 'w-engine-guide', 'v3-0-version-guide', 'v3-4-enter-the-knight-guide', 'v3-4-auction-tycoon-guide', 'v3-4-vivian-ju-fufu-potential-guide', 'v3-4-materials-farming-guide', 'v3-4-version-guide', 'robin-free-claim-guide', 'v3-3-special-program-prep-guide', 'banner-schedule-guide', 'steam-3-0-start-guide', 'rupture-specialty-guide', 'new-attributes-guide', 'team-building-guide', 'meta-teams-v3-guide', 'meta-teams-v2-guide'].includes(fourthSegment ?? '') && segments.length === 4)
  );
  const isWuwaUpdates = locale && game === 'wuwa' && (segments.length === 2 || (segments.length === 3 && ['version', 'events', 'guides', 'teams', 'characters', 'weapons', 'tier-list', 'build', 'compare', 'calculator', 'download', 'redeem-codes'].includes(thirdSegment ?? '')) || (segments.length === 4 && thirdSegment === 'guides' && ['banner-schedule-guide', 'v3-7-live-route', 'v3-7-hsin-suoming-official-reference', 'echo-system-guide', 'yangyang-suisui-sp-pull-plan', 'farming-guide', 'steam-xbox-game-pass-starter', 'combat-system-guide'].includes(fourthSegment ?? '')));
  const isWuwaFoundationDetail = locale && game === 'wuwa' && segments.length === 4 && ['characters', 'weapons'].includes(thirdSegment ?? '');
  const isEndfieldUpdates = locale && game === 'endfield' && (
    segments.length === 2 ||
    (segments.length === 3 && ['version', 'events', 'guides', 'download', 'weapons'].includes(thirdSegment ?? '')) ||
    (segments.length === 4 && thirdSegment === 'guides') ||
    (segments.length === 4 && thirdSegment === 'weapons' && fourthSegment === 'exemplar') ||
    (segments.length === 4 && thirdSegment === 'characters' && ['ardelia', 'gilberta', 'zhuang-fangyi', 'xaihi', 'perlica', 'antal'].includes(fourthSegment ?? ''))
  );
  const isAnantaUpdates = locale && game === 'ananta' && ((segments.length === 4 && thirdSegment === 'items' && ['novice-trigger-guide', 'advanced-trigger-guide', 'elite-trigger-guide', 'faint-chaos-shard', 'glowing-chaos-shard', 'radiant-chaos-shard', 'nova-coin', 'anomaly-crystal', 'pure-anomaly-crystal', 'pristine-anomaly-core', 'urban-spirit-fragment', 'urban-spirit-crystal', 'chaos-tainted-fang', 'surge-conductor', 'spark-ember', 'psyche-prism', 'void-essence', 'bloom-petal', 'nova-city-specialty', 'trigger-permit'].includes(fourthSegment ?? '')) || (segments.length === 4 && thirdSegment === 'weapons' && ['infinite-trigger-gauntlet', 'overcharge-hammer', 'data-spiral', 'void-devourer', 'dream-bouquet', 'joy-staff', 'nova-city-hunter', 'chaos-rift-gauntlet', 'spark-lance', 'chaos-power-gauntlet', 'city-spirit-staff', 'surge-pulse-bow', 'garden-key', 'novice-trigger-manual'].includes(fourthSegment ?? '')) || segments.length === 2 || (segments.length === 3 && ['version', 'download', 'guides', 'tier-list', 'characters', 'weapons', 'items'].includes(thirdSegment ?? '')) || (segments.length === 4 && thirdSegment === 'characters' && ['captain', 'seymour', 'taffy', 'aileen', 'ringo', 'bansy', 'lykaia', 'dila', 'mechanika', 'alan'].includes(fourthSegment ?? '')) || (segments.length === 4 && thirdSegment === 'guides' && ['download-install-guide', 'release-date-beta-pc-faq', 'version-roadmap-guide', 'beginner-guide', 'combat-system-guide', 'pvp-arena-guide', 'anomaly-attribute-guide', 'advanced-combat-guide', 'gear-system-guide', 'esper-tier-list-guide', 'esper-tier-advanced-guide', 'team-building-guide', 'preregistration-no-gacha-guide', 'gacha-strategy-guide', 'gameplay-city-no-gacha-comparison-faq', 'nova-city-exploration-guide', 'nova-city-advanced-guide', 'esper-progression-guide', 'farming-efficiency-guide'].includes(fourthSegment ?? '')));
  const isHi3Updates = locale && game === 'hi3' && (segments.length === 2 || (segments.length === 3 && ['version', 'guides', 'characters', 'weapons', 'items'].includes(thirdSegment ?? '')) || (segments.length === 4 && ['guides', 'characters', 'weapons', 'items'].includes(thirdSegment ?? '')));
  const isRocoUpdates = locale && game === 'roco' && (segments.length === 2 ||
    (segments.length === 4 && thirdSegment === 'characters' && ['sparka', 'cerulla', 'dimo', 'meevy', 'vargyr', 'duckiji'].includes(fourthSegment ?? '')) ||
    (segments.length === 3 && ['version', 'download', 'guides', 'events', 'characters'].includes(thirdSegment ?? '')) ||
    (segments.length === 4 && thirdSegment === 'guides' && ['cbt-registration-guide', 'platforms-and-download-guide', 'roco-kingdom-release-date-guide', 'what-is-roco-kingdom', 'pre-registration-rewards-faq', 'roco-kingdom-crossplay-guide', 'is-roco-kingdom-free-to-play', 'co-op-and-social-guide', 'jinies-guide', 'global-cn-content-roadmap', 'starter-guide', 'battle-system-guide', 'roco-kingdom-vs-pokemon'].includes(fourthSegment ?? '')));
  // Keep HTTP language alternates consistent with these pages' noindex metadata.
  if (isRocoUpdates && thirdSegment !== 'version' && thirdSegment !== 'events' && !(thirdSegment === 'characters' && segments.length === 3) && !(thirdSegment === 'guides' && segments.length === 3)) {
    response.headers.delete('Link');
  }
  if (isHomepage || isMarketIntel || isStarRailUpdates || isZzzUpdates || isWuwaUpdates || isWuwaFoundationDetail || isEndfieldUpdates || isHi3Updates || isAnantaUpdates || isRocoUpdates || (locale && game && thirdSegment === 'shared')) {
    // Owner-backed pages read per request; public shares can expire.
    response.headers.set('Cache-Control', 'no-store');
  } else if (!isStaticAsset && !isApiRoute) {
    response.headers.set(
      'Cache-Control',
      'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400'
    );
  }

  // CRITICAL FIX: Add security headers
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-DNS-Prefetch-Control', 'on');

  if (pathname === '/') {
    const vary = response.headers.get('Vary');
    response.headers.set('Vary', vary ? `${vary}, Accept-Language` : 'Accept-Language');
  }

  return response;
}

export default function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/shadow' || request.nextUrl.pathname.startsWith('/shadow/')) {
    const response = shadowLocalEnabled('main', request.headers.get('host'))
      ? NextResponse.next() : new NextResponse('Not found', { status: 404 });
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return response;
  }
  if (!isWorkerPreviewOrigin(request.nextUrl.origin)) return routeMiddleware(request);
  const response = request.nextUrl.pathname === '/robots.txt'
    ? new NextResponse('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
    : routeMiddleware(request);
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

export const config = {
  matcher: [
    '/shadow/:path*',
    '/',
    '/robots.txt',
    '/sitemap.xml',
    '/sitemaps/:path*',
    '/about',
    '/calendar',
    '/characters',
    '/eggs',
    '/games',
    '/guides',
    '/map',
    '/merchant',
    '/pull-planner',
    '/redeem-codes',
    '/tier-list',
    '/tools/pull-planner',
    '/type-chart',
    '/update-radar',
    '/(zh|en|ja)/:path*',
    '/(sitemap|api|privacy|terms|contact)',
    '/(genshin|starrail|wuwa|nte|zzz|hi3|guihuan|ananta|endfield|sea|skjh|roco|roco-cn|aniimo)/:path*',
  ],
};
