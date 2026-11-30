import { describe, it, expect } from 'vitest';
import { isPetitPlanetRequest, routePetitPlanet } from './petit-planet-policy';

describe('Petit Planet deployment boundary', () => {
  it('owns game pages, content API, assets and sitemap without prefix collisions', () => {
    for (const p of ['/zh/petit-planet', '/zh/petit-planet/guides/launch-status', '/en/petit-planet', '/_games/petit-planet/site.css', '/sitemaps/petit-planet/index.xml', '/api/cms/petit-planet']) expect(isPetitPlanetRequest(p)).toBe(true);
    for (const p of ['/zh/petit-planet-other', '/api/cms/starrail', '/api/cms/petit-planet-other', '/zh/wuwa', '/_games/petit-planet-other/site.css']) expect(isPetitPlanetRequest(p)).toBe(false);
  });
  it('keeps an unlaunched game out of Main and preserves other routes', async () => {
    expect((await routePetitPlanet(new Request('https://gachia.com/zh/petit-planet'), 'false'))?.status).toBe(404);
    expect((await routePetitPlanet(new Request('https://gachia.com/zh/petit-planet'), 'true'))?.status).toBe(503);
    expect(await routePetitPlanet(new Request('https://gachia.com/zh/wuwa'), 'true')).toBeNull();
  });
});
