export const PETIT_PLANET_DEPLOYMENT = {
  id: 'petit-planet', worker: 'gachia-game-petit-planet',
  assetPrefix: '/_games/petit-planet', sitemapPath: '/sitemaps/petit-planet/index.xml',
  status: 'live', binding: 'PETIT_PLANET_SITE', enabled: 'PETIT_PLANET_ENABLED',
} as const;

export function isPetitPlanetRequest(path: string): boolean {
  return /^\/(?:zh|en|ja)\/petit-planet(?:\/|$)/.test(path) ||
    /^\/_games\/petit-planet(?:\/|$)/.test(path) ||
    /^\/sitemaps\/petit-planet(?:\/|$)/.test(path) ||
    path === '/api/cms/petit-planet';
}

export async function routePetitPlanet(request: Request, enabled?: string, site?: Fetcher): Promise<Response | null> {
  if (!isPetitPlanetRequest(new URL(request.url).pathname)) return null;
  // No Main fallback: this new game has no equivalent Main pages or content.
  if (enabled !== 'true') return new Response('页面尚未开放', { status: 404, headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
  if (!site) return new Response('资料暂时不可用', { status: 503, headers: { 'cache-control': 'no-store' } });
  try {
    const r = await site.fetch(request);
    const headers = new Headers(r.headers);
    if (request.headers.get('x-gachia-route-debug') === '1') headers.set('x-gachia-route-target', 'petit-planet');
    return new Response(r.body, { status: r.status, statusText: r.statusText, headers });
  } catch {
    return new Response('资料暂时不可用', { status: 503, headers: { 'cache-control': 'no-store' } });
  }
}
