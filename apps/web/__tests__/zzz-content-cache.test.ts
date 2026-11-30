import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import middleware from '../middleware';
import { ZZZ_PROFILE_REVIEWS } from '@gachia/data/cms/zzz-profiles';
import { ZZZ_EQUIPMENT_REVIEWS } from '@gachia/data/cms/zzz-equipment';

const origin = 'https://gachia.com';
const policy = (path: string, headers = {}) => {
  let url = origin + path;
  for (let hop = 0; hop < 6; hop++) {
    const response = middleware(new NextRequest(url, { headers }));
    const location = response.headers.get('location');
    if (!location) return response.headers.get('cache-control');
    url = location;
  }
  throw new Error('Redirect did not converge');
};
const indexes = ['', 'version', 'events', 'guides', 'redeem-codes', 'characters', 'weapons', 'drive-discs', 'download', 'build', 'compare', 'teams', 'tier-list', 'calculator'];

describe('reviewed ZZZ publication cache policy', () => {
  it('applies the reviewed policy to the Attack engine detail route', () => {
    expect(policy('/zh/zzz/weapons/jinzui-qiulong')).toBe('no-store');
    expect(policy('/zh/zzz/drive-discs/jinzui-qiulong')).toBe('public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
  });

  it.each(['zh', 'en', 'ja'])('serves current HTML and prefetched RSC content in %s', locale => {
    const paths = [
      ...indexes.map(slug => `/${locale}/zzz${slug ? '/' + slug : ''}`),
      ...Object.keys(ZZZ_PROFILE_REVIEWS).map(slug => `/${locale}/zzz/characters/${slug}`),
      ...Object.keys(ZZZ_EQUIPMENT_REVIEWS).map(slug => `/${locale}/zzz/${ZZZ_EQUIPMENT_REVIEWS[slug]?.scope === 'level-60-stats-and-1-star-effect' ? 'weapons' : 'drive-discs'}/${slug}`),
      ...['v3-3-special-program-prep-guide', 'banner-schedule-guide', 'steam-3-0-start-guide', 'rupture-specialty-guide', 'new-attributes-guide', 'team-building-guide', 'meta-teams-v3-guide', 'meta-teams-v2-guide'].map(slug => `/${locale}/zzz/guides/${slug}`),
    ];
    for (const path of paths) {
      expect(policy(path), path).toBe('no-store');
      expect(policy(path + '?_rsc=test', { RSC: '1', 'Next-Router-Prefetch': '1' }), path).toBe('no-store');
    }
  });

  it.each(['/zh/zzz/characters/anby', '/zh/zzz/weapons/starlight-engine', '/zh/zzz/items', '/zh/zzz/guides/attribute-guide', '/zh/zzz/characters/yixuan/extra', '/zh/hi3/weapons', '/zh/about'])(
    'retains the existing public policy for %s', path => {
      expect(policy(path)).toBe('public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
    },
  );

  it.each(['/zzz/characters', '/en/en/zzz/characters/', '/zh/%7Azz/characters?view=all'])(
    'normalizes %s before applying the policy', path => {
      let url = origin + path;
      for (let hop = 0; hop < 6; hop++) {
        const response = middleware(new NextRequest(url));
        const location = response.headers.get('location');
        if (!location) {
          expect(response.headers.get('cache-control')).toBe('no-store');
          return;
        }
        url = location;
      }
      throw new Error('Redirect did not converge');
    },
  );
});
