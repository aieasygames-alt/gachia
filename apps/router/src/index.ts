import { routePetitPlanet } from './petit-planet-policy';
interface Env {
  PETIT_PLANET_SITE?: Fetcher;
  PETIT_PLANET_ENABLED?: string;
  MAIN_SITE: Fetcher;
  NTE_SITE?: Fetcher;
  NTE_ENABLED?: string;
  NTE_CONTENT_ENABLED?: string;
  AZUR_PROMILIA_SITE?: Fetcher;
  AZUR_PROMILIA_ENABLED?: string;
  GENSHIN_SITE?: Fetcher;
  GENSHIN_ENABLED?: string;
  GENSHIN_FULL_CUTOVER?: string;
  GENSHIN_CONTENT_ENABLED?: string;
  GENSHIN_MAP_ENABLED?: string;
  GENSHIN_MEDIA_ENABLED?: string;
  LVMENG_SITE?: Fetcher;
  LVMENG_ENABLED?: string;
  PREVIEW_MODE?: string;
  HI3_READING_SITE?: Fetcher;
  HI3_READING_ENABLED?: string;
  AZUR_PROMILIA_CANARY_COOKIE?: string;
  GENSHIN_CANARY_COOKIE?: string;
  GENSHIN_CANARY_TOKEN?: string;
  LVMENG_CANARY_COOKIE?: string;
}

import { GENERATED_GAME_DEPLOYMENTS } from './generated-game-deployments';
import { useHi3Reading } from './hi3-reading-policy';
import { getRouteOwner } from '../../../packages/core/route-ownership';
import { isGenshinContentPath, serveGenshinContent, unavailableGenshinContent } from './genshin-content';
import { genshinMapPath } from '../../../packages/core/genshin-map';
import { serveGenshinMap, unavailableGenshinMap } from './genshin-map';
import { isGenshinMediaPath, serveGenshinMedia } from './genshin-media';
import { isNteContentPath, serveNteContent, unavailableNteContent } from './nte-content';

const NTE_DEPLOYMENT = GENERATED_GAME_DEPLOYMENTS.find((deployment) => deployment.id === 'nte');
const AZUR_PROMILIA_DEPLOYMENT = GENERATED_GAME_DEPLOYMENTS.find((deployment) => deployment.id === 'azur-promilia');
const GENSHIN_DEPLOYMENT = GENERATED_GAME_DEPLOYMENTS.find((deployment) => deployment.id === 'genshin');
const LVMENG_DEPLOYMENT = GENERATED_GAME_DEPLOYMENTS.find((deployment) => deployment.id === 'lvmeng');

function isEnabled(value: string | undefined): boolean {
  return value === 'true';
}

function hasCanaryCookie(request: Request, expected: string | undefined, cookieName: string): boolean {
  if (!expected) return true;
  const cookies = request.headers.get('cookie') ?? '';
  return cookies.split(';').some((part) => part.trim() === `${cookieName}=${expected}`);
}

function requestForNteWorker(request: Request): Request {
  const url = new URL(request.url);
  if (NTE_DEPLOYMENT && (url.pathname === NTE_DEPLOYMENT.sitemapPath || url.pathname === `${NTE_DEPLOYMENT.sitemapPath}/`)) {
    url.pathname = '/sitemap.xml';
    return new Request(url, request);
  }
  const assetPrefix = '/_games/nte/_next/';
  if (url.pathname.startsWith(assetPrefix)) {
    url.pathname = `/_next/${url.pathname.slice(assetPrefix.length)}`;
    return new Request(url, request);
  }
  return request;
}

function requestForAzurPromiliaWorker(request: Request): Request {
  const url = new URL(request.url);
  if (AZUR_PROMILIA_DEPLOYMENT && (url.pathname === AZUR_PROMILIA_DEPLOYMENT.sitemapPath || url.pathname === `${AZUR_PROMILIA_DEPLOYMENT.sitemapPath}/`)) {
    url.pathname = '/sitemap.xml';
    return new Request(url, request);
  }
  const assetPrefix = '/_games/azur-promilia/_next/';
  if (url.pathname.startsWith(assetPrefix)) {
    url.pathname = `/_next/${url.pathname.slice(assetPrefix.length)}`;
    return new Request(url, request);
  }
  return request;
}

function requestForGenshinWorker(request: Request): Request {
  const url = new URL(request.url);
  if (GENSHIN_DEPLOYMENT && (url.pathname === GENSHIN_DEPLOYMENT.sitemapPath || url.pathname === `${GENSHIN_DEPLOYMENT.sitemapPath}/`)) {
    url.pathname = '/sitemap.xml';
    return new Request(url, request);
  }
  const assetPrefix = '/_games/genshin/_next/';
  if (url.pathname.startsWith(assetPrefix)) {
    url.pathname = `/_next/${url.pathname.slice(assetPrefix.length)}`;
    return new Request(url, request);
  }
  return request;
}

function requestForLvmengWorker(request: Request): Request {
  const url = new URL(request.url);
  if (LVMENG_DEPLOYMENT && (url.pathname === LVMENG_DEPLOYMENT.sitemapPath || url.pathname === `${LVMENG_DEPLOYMENT.sitemapPath}/`)) {
    url.pathname = '/sitemap.xml';
    return new Request(url, request);
  }
  const assetPrefix = '/_games/lvmeng/_next/';
  if (url.pathname.startsWith(assetPrefix)) {
    url.pathname = `/_next/${url.pathname.slice(assetPrefix.length)}`;
    return new Request(url, request);
  }
  return request;
}

async function fetchWithRouteMarker(worker: Fetcher, request: Request, marker: string): Promise<Response> {
  const response = await worker.fetch(request);
  const headers = new Headers(response.headers);
  const contentType = headers.get('content-type') ?? '';
  const isPublicHtml = request.method === 'GET' && response.status === 200 && contentType.includes('text/html') && !request.headers.has('cookie') && !request.headers.has('authorization');
  // Game workers are independently deployed. Never let the router retain their HTML
  // across a release; static assets retain their immutable cache policy downstream.
  if (isPublicHtml) headers.set('cache-control', 'private, no-cache, no-store, max-age=0, must-revalidate');
  if (request.headers.get('x-gachia-route-debug') === '1') headers.set('x-gachia-route-target', marker);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const petitPlanet = await routePetitPlanet(request, env.PETIT_PLANET_ENABLED, env.PETIT_PLANET_SITE);
    if (petitPlanet) return petitPlanet;

    if (isEnabled(env.NTE_CONTENT_ENABLED) && isNteContentPath(url.pathname)) {
      if (!env.NTE_SITE || env.NTE_ENABLED === 'false') return unavailableNteContent(request);
      const base: Pick<Fetcher, 'fetch'> = { fetch: async input => {
        const next = input instanceof Request ? input : new Request(input);
        if (isEnabled(env.GENSHIN_CONTENT_ENABLED) && isGenshinContentPath(new URL(next.url).pathname)) {
          if (!env.GENSHIN_SITE || !isEnabled(env.GENSHIN_ENABLED) || !isEnabled(env.GENSHIN_FULL_CUTOVER)) return unavailableGenshinContent(next);
          return serveGenshinContent(next, env.GENSHIN_SITE, env.MAIN_SITE);
        }
        return env.MAIN_SITE.fetch(next);
      } };
      return serveNteContent(request, env.NTE_SITE, base);
    }

    // Turning off media ownership restores Main without changing page or data ownership.
    if (isEnabled(env.GENSHIN_MEDIA_ENABLED) && isGenshinMediaPath(url.pathname)) {
      const owner = isEnabled(env.GENSHIN_ENABLED) && isEnabled(env.GENSHIN_FULL_CUTOVER) ? env.GENSHIN_SITE : undefined;
      return serveGenshinMedia(request, owner);
    }

    // Public map data is a separate migration opt-in; player progress stays on Main.
    if (isEnabled(env.GENSHIN_MAP_ENABLED) && genshinMapPath(url.pathname)) {
      if (!env.GENSHIN_SITE || !isEnabled(env.GENSHIN_ENABLED) || !isEnabled(env.GENSHIN_FULL_CUTOVER)) return unavailableGenshinMap(request);
      return serveGenshinMap(request, env.GENSHIN_SITE);
    }

    // This separate opt-in stays off until the new game assets and compatibility reads are accepted.
    if (isEnabled(env.GENSHIN_CONTENT_ENABLED) && isGenshinContentPath(url.pathname)) {
      if (!env.GENSHIN_SITE || !isEnabled(env.GENSHIN_ENABLED) || !isEnabled(env.GENSHIN_FULL_CUTOVER)) {
        return unavailableGenshinContent(request);
      }
      return serveGenshinContent(request, env.GENSHIN_SITE, env.MAIN_SITE);
    }

    // Preview hosts must stay out of search indexes; production keeps its existing robots file.
    if (env.PREVIEW_MODE === 'true' && url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', {
        headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex' },
      });
    }

    // This remains false until preview and SEO parity checks have passed.
    // Falling back preserves all current production behavior and URLs.
    if (useHi3Reading(request, { previewMode: env.PREVIEW_MODE, enabled: env.HI3_READING_ENABLED })) {
      if (!env.HI3_READING_SITE) {
        return new Response('Reading preview unavailable', { status: 503,
          headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
      }
      // Do not silently fall back to a different content version if the selected preview fails.
      try {
        const response = await fetchWithRouteMarker(env.HI3_READING_SITE, request, 'hi3-reading-preview');
        const headers = new Headers(response.headers);
        headers.set('x-robots-tag', 'noindex, nofollow');
        headers.set('cache-control', 'no-store');
        return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
      } catch {
        return new Response('Reading preview unavailable', { status: 503,
          headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
      }
    }

    if (env.NTE_SITE && env.NTE_ENABLED !== 'false' && getRouteOwner(url.pathname) === 'nte') {
      return fetchWithRouteMarker(env.NTE_SITE, requestForNteWorker(request), 'nte');
    }

    if (isEnabled(env.AZUR_PROMILIA_ENABLED) && env.AZUR_PROMILIA_SITE && getRouteOwner(url.pathname) === 'azur-promilia' && hasCanaryCookie(request, env.AZUR_PROMILIA_CANARY_COOKIE, 'gachia_azur_promilia_canary')) {
      return fetchWithRouteMarker(env.AZUR_PROMILIA_SITE, requestForAzurPromiliaWorker(request), 'azur-promilia');
    }

    const genshinCanaryToken = env.GENSHIN_CANARY_TOKEN ?? env.GENSHIN_CANARY_COOKIE;
    const genshinCanaryAllowed = isEnabled(env.GENSHIN_FULL_CUTOVER) || hasCanaryCookie(request, genshinCanaryToken, 'gachia_genshin_canary');
    if (isEnabled(env.GENSHIN_ENABLED) && env.GENSHIN_SITE && getRouteOwner(url.pathname) === 'genshin' && genshinCanaryAllowed) {
      return fetchWithRouteMarker(env.GENSHIN_SITE, requestForGenshinWorker(request), 'genshin');
    }

    const lvmengCanaryEnabled = Boolean(env.LVMENG_CANARY_COOKIE) && hasCanaryCookie(request, env.LVMENG_CANARY_COOKIE, 'gachia_lvmeng_canary');
    if (env.LVMENG_SITE && getRouteOwner(url.pathname) === 'lvmeng' && (isEnabled(env.LVMENG_ENABLED) || lvmengCanaryEnabled)) {
      return fetchWithRouteMarker(env.LVMENG_SITE, requestForLvmengWorker(request), 'lvmeng');
    }

    return env.MAIN_SITE.fetch(request);
  },
} satisfies ExportedHandler<Env>;
