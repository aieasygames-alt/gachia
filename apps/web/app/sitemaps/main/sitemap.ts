import { loadStarRailUpdates } from '@/lib/starrail-publication';
import { findPublishedStarRailEntry, isLocalizedWuwaFoundation } from '@/lib/content-indexability';
import { isStarRailCmsMaterial } from '@gachia/data/cms/starrail-materials';
import { isStarRailCmsGuide } from '@gachia/data/cms/starrail-guides';
import { STARRAIL_CMS_CHARACTERS } from '@gachia/data/cms/starrail-character';
import { isStarRailCmsEquipment } from '@gachia/data/cms/starrail-equipment';
import { GAMES, LOCALES, MAIN_SITEMAP_GAME_IDS, isMainSitemapPath, type PublicGameId } from '@gachia/core';
import type { MetadataRoute } from 'next';
import { getEntryUpdatedAt, hasLocalizedContent, isAniimoCharacterIndexable, isContentUnderReview } from '@/lib/seo-metadata';
import { GAME_DEPLOYMENTS } from '@gachia/core';
import { isGuideReadable } from '@/lib/retired-pages';
import { isRocoPublicPageUnderReview } from '@/lib/roco-public-review';

const BASE_URL = 'https://gachia.com';
// CMS withdrawals and newly approved translations must affect discovery immediately.
export const dynamic = 'force-dynamic';

// Games with real content for each category
const CHAR_GAMES = ['starrail', 'wuwa', 'zzz', 'hi3', 'guihuan', 'ananta', 'endfield', 'sea', 'roco', 'roco-cn', 'aniimo'] as const;
const WEAPON_GAMES = ['starrail', 'wuwa', 'zzz', 'hi3', 'guihuan', 'ananta', 'endfield', 'sea', 'skjh'] as const;
const GUIDE_GAMES = ['starrail', 'wuwa', 'zzz', 'hi3', 'guihuan', 'ananta', 'endfield', 'sea', 'skjh', 'roco', 'roco-cn', 'aniimo'] as const;
const ARTIFACT_GAMES = ['starrail'] as const;
const ECHO_GAMES = ['wuwa'] as const;
const DISK_SET_GAMES = [] as const;
const DRIVE_DISC_GAMES = ['zzz'] as const;
const ITEM_GAMES = ['starrail', 'wuwa', 'zzz', 'hi3', 'guihuan', 'ananta', 'endfield', 'sea', 'skjh', 'roco-cn'] as const;
const STATIC_SITE_PAGES = ['about', 'contact', 'privacy', 'terms', 'sitemap', 'calendar', 'tools/pull-planner', 'content-verification', 'update-radar'] as const;

// Category routes that have real content per game
const REAL_CONTENT_ROUTES: Record<string, string[]> = {
  hi3: ['characters', 'weapons', 'items', 'version', 'guides', 'download'],
  starrail: ['characters', 'weapons', 'items', 'tier-list', 'version', 'download', 'calculator', 'map', 'guides', 'artifacts', 'compare', 'teams'],
  wuwa: ['characters', 'weapons', 'items', 'tier-list', 'version', 'download', 'map', 'guides', 'compare', 'teams'],
  zzz: ['characters', 'weapons', 'items', 'tier-list', 'version', 'download', 'guides', 'drive-discs', 'build', 'compare', 'teams', 'redeem-codes'],
  guihuan: ['characters', 'weapons', 'items', 'tier-list', 'version', 'download', 'guides', 'build', 'compare', 'teams'],
  ananta: ['characters', 'weapons', 'items', 'tier-list', 'version', 'download', 'guides'],
  endfield: ['characters', 'weapons', 'items', 'tier-list', 'version', 'download', 'guides', 'build', 'compare', 'teams', 'map'],
  sea: ['characters', 'guides', 'items', 'tier-list', 'version', 'download', 'calculator', 'redeem-codes'],
  skjh: ['weapons', 'guides', 'items', 'redeem-codes', 'version', 'download', 'calculator', 'teams', 'map'],
  roco: ['characters', 'guides', 'weapons', 'tier-list', 'version', 'download', 'redeem-codes', 'type-chart', 'merchant', 'eggs', 'events'],
  'roco-cn': ['characters', 'guides', 'items', 'weapons', 'tier-list', 'version', 'download', 'redeem-codes', 'type-chart', 'merchant', 'eggs', 'events'],
  aniimo: ['characters', 'guides', 'map', 'version', 'download', 'redeem-codes'],
};

type SitemapItem = { id: string; foundationSource?: unknown; nameEn?: string; nameJa?: string; descriptionEn?: string };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    const starrail = await loadStarRailUpdates(locale);
    // Home pages
    entries.push({
      url: `${BASE_URL}/${locale}`,
      changeFrequency: 'daily',
      priority: 1,
    });

    // Only include Main-sitemap-owned games with real content
    for (const [gameId, game] of Object.entries(GAMES)) {
      if (!MAIN_SITEMAP_GAME_IDS.includes(gameId as PublicGameId)) continue;
      const realRoutes = REAL_CONTENT_ROUTES[gameId];
      if (!realRoutes) continue;
      // Deployment status is separate from the path owner and indexing policy.
      const deployment = GAME_DEPLOYMENTS[gameId as keyof typeof GAME_DEPLOYMENTS];
      if (deployment?.status && deployment.status !== 'live') continue;

      // Game home page
      if (!isRocoPublicPageUnderReview(gameId)) entries.push({
        url: `${BASE_URL}/${locale}/${gameId}`,
        changeFrequency: 'weekly',
        priority: 0.9,
      });

      // Category pages (only real content routes)
      for (const route of realRoutes) {
        if (isRocoPublicPageUnderReview(gameId, route)) continue;
        if (!game.routes[route as keyof typeof game.routes]) continue;
        entries.push({
          url: `${BASE_URL}/${locale}/${gameId}/${route}`,
          changeFrequency: 'weekly',
          priority: 0.8,
        });
      }

      if (gameId === 'aniimo') {
        entries.push({
          url: `${BASE_URL}/${locale}/aniimo/s1-check`,
          changeFrequency: 'weekly',
          priority: 0.8,
        });
      }

      // Character detail pages
      if (CHAR_GAMES.includes(gameId as typeof CHAR_GAMES[number])) {
        const chars = await getCharactersForGame(gameId);
        for (const char of chars) {
          if (isContentUnderReview(char)) continue;
          if (gameId === 'wuwa' && char.foundationSource && !isLocalizedWuwaFoundation(char, locale)) continue;
          if (gameId === 'starrail' && Object.hasOwn(STARRAIL_CMS_CHARACTERS, char.id)) {
            const slug = STARRAIL_CMS_CHARACTERS[char.id as keyof typeof STARRAIL_CMS_CHARACTERS];
            const doc = findPublishedStarRailEntry(starrail.updates, locale, 'character', slug);
            if (!doc || doc.characterData?.id !== char.id) continue;
          }
          if (gameId === 'aniimo' && !isAniimoCharacterIndexable(char, locale)) continue;
          entries.push({
            url: `${BASE_URL}/${locale}/${gameId}/characters/${char.id}`,
            changeFrequency: 'weekly',
            priority: 0.7,
          });
        }
      }

      // Weapon detail pages
      if (WEAPON_GAMES.includes(gameId as typeof WEAPON_GAMES[number])) {
        const weapons = await getWeaponsForGame(gameId);
        for (const weapon of weapons) {
          if (gameId === 'starrail' && isStarRailCmsEquipment('weapons', weapon.id)
            && !findPublishedStarRailEntry(starrail.updates, locale, 'equipment', weapon.id)) continue;
          entries.push({
            url: `${BASE_URL}/${locale}/${gameId}/weapons/${weapon.id}`,
            changeFrequency: 'weekly',
            priority: 0.6,
          });
        }
      }

      // Guide detail pages
      if (GUIDE_GAMES.includes(gameId as typeof GUIDE_GAMES[number])) {
        const guides = await getGuidesForGame(gameId);
        for (const guide of guides) {
          if (gameId === 'starrail' && isStarRailCmsGuide(guide.id)) {
            const doc = findPublishedStarRailEntry(starrail.updates, locale, 'guide', guide.id);
            if (doc) entries.push({ url: `${BASE_URL}/${locale}/starrail/guides/${guide.id}`, changeFrequency: 'weekly', priority: 0.7, lastModified: doc.checkedAt });
            continue;
          }
          if (isContentUnderReview(guide) || !isGuideReadable(gameId, guide.id, locale) || !hasLocalizedContent(guide, locale)) continue;
          const guideHints = getGuideSitemapHints(guide);

          entries.push({
            url: `${BASE_URL}/${locale}/${gameId}/guides/${guide.id}`,
            changeFrequency: guideHints.changeFrequency,
            priority: guideHints.priority,
            lastModified: getEntryUpdatedAt(guide),
          });
        }
      }

      // Artifact detail pages
      if (ARTIFACT_GAMES.includes(gameId as typeof ARTIFACT_GAMES[number])) {
        const sets = await getArtifactsForGame(gameId);
        for (const set of sets) {
          if (gameId === 'starrail' && isStarRailCmsEquipment('artifacts', set.id)
            && !findPublishedStarRailEntry(starrail.updates, locale, 'equipment', set.id)) continue;
          entries.push({
            url: `${BASE_URL}/${locale}/${gameId}/artifacts/${set.id}`,
            changeFrequency: 'weekly',
            priority: 0.7,
          });
        }
      }

      // Echo detail pages
      if (ECHO_GAMES.includes(gameId as typeof ECHO_GAMES[number])) {
        const wuwaEchoSets = await getEchoesForGame(gameId);
        for (const echo of wuwaEchoSets) {
          entries.push({
            url: `${BASE_URL}/${locale}/wuwa/echoes/${echo.id}`,
            changeFrequency: 'weekly',
            priority: 0.6,
          });
        }
      }

      // Disk set detail pages
      if (DISK_SET_GAMES.includes(gameId as typeof DISK_SET_GAMES[number])) {
        const nteDiskSets = await getDiskSetsForGame(gameId);
        for (const ds of nteDiskSets) {
          entries.push({
            url: `${BASE_URL}/${locale}/nte/disk-sets/${ds.id}`,
            changeFrequency: 'weekly',
            priority: 0.6,
          });
        }
      }

      // Drive disc detail pages
      if (DRIVE_DISC_GAMES.includes(gameId as typeof DRIVE_DISC_GAMES[number])) {
        const zzzDriveDiscs = await getDriveDiscsForGame(gameId);
        for (const dd of zzzDriveDiscs) {
          entries.push({
            url: `${BASE_URL}/${locale}/zzz/drive-discs/${dd.id}`,
            changeFrequency: 'weekly',
            priority: 0.6,
          });
        }
      }

      // Item / Material detail pages
      if (ITEM_GAMES.includes(gameId as typeof ITEM_GAMES[number])) {
        const items = await getItemsForGame(gameId);
        for (const item of items) {
          if (gameId === 'starrail' && isStarRailCmsMaterial(item.id) && !findPublishedStarRailEntry(starrail.updates, locale, 'material', item.id)) continue;
          entries.push({
            url: `${BASE_URL}/${locale}/${gameId}/items/${item.id}`,
            changeFrequency: 'weekly',
            priority: 0.5,
          });
        }
      }
    }

    for (const page of STATIC_SITE_PAGES) {
      if ((page === 'content-verification' || page === 'update-radar') && locale !== 'zh') continue;
      entries.push({
        url: `${BASE_URL}/${locale}/${page}`,
        changeFrequency: 'monthly',
        priority: page === 'sitemap' ? 0.3 : 0.4,
      });
    }
  }

  return entries.filter(entry => isMainSitemapPath(new URL(entry.url).pathname));
}

function getGuideSitemapHints(entry: unknown): Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority'> {
  if (!entry || typeof entry !== 'object') return { changeFrequency: 'weekly', priority: 0.7 };
  const guide = entry as { id?: unknown; category?: unknown; updatedAt?: unknown };
  const id = typeof guide.id === 'string' ? guide.id : '';
  const category = typeof guide.category === 'string' ? guide.category : '';
  const updatedAt = typeof guide.updatedAt === 'string' ? guide.updatedAt : '';
  const isFreshIntent =
    category === 'banner' ||
    category === 'version' ||
    id.includes('banner') ||
    id.includes('version') ||
    id.includes('download') ||
    id.includes('launch') ||
    id.includes('redeem-code');

  if (isFreshIntent && updatedAt) return { changeFrequency: 'daily', priority: 0.8 };
  return { changeFrequency: 'weekly', priority: 0.7 };
}

async function getCharactersForGame(gameId: string): Promise<SitemapItem[]> {
  switch (gameId) {
    case 'hi3': return (await import('@gachia/data/games/hi3/characters')).hi3Characters;
    case 'starrail': return (await import('@gachia/data/games/starrail/character-summaries')).starrailCharacterSummaries;
    case 'wuwa': return (await import('@gachia/data/games/wuwa/characters')).wuwaCharacters;
    case 'zzz': return (await import('@gachia/data/games/zzz/characters')).zzzCharacters;
    case 'guihuan': return (await import('@gachia/data/games/guihuan/characters')).guihuanCharacters;
    case 'ananta': return (await import('@gachia/data/games/ananta/characters')).anantaCharacters;
    case 'endfield': return (await import('@gachia/data/games/endfield/characters')).endfieldCharacters;
    case 'sea': return (await import('@gachia/data/games/sea/characters')).seaCharacters;
    case 'roco': return (await import('@gachia/data/games/roco/characters')).rocoCharacters;
    case 'roco-cn': return (await import('@gachia/data/games/roco-cn/character-summaries')).rocoCnCharacterSummaries;
    case 'aniimo': return (await import('@gachia/data/games/aniimo/characters')).aniimoCharacters;
    case 'azur-promilia': return (await import('@gachia/data/games/azur-promilia')).characters;
    default: return [];
  }
}

async function getWeaponsForGame(gameId: string): Promise<SitemapItem[]> {
  switch (gameId) {
    case 'hi3': return (await import('@gachia/data/games/hi3/weapons')).hi3Weapons;
    case 'starrail': return (await import('@gachia/data/games/starrail/weapons')).starrailLightCones;
    case 'wuwa': return (await import('@gachia/data/games/wuwa/weapons')).wuwaWeapons;
    case 'zzz': return (await import('@gachia/data/games/zzz/weapons')).zzzWeapons;
    case 'guihuan': return (await import('@gachia/data/games/guihuan/weapons')).guihuanWeapons;
    case 'ananta': return (await import('@gachia/data/games/ananta/weapons')).anantaWeapons;
    case 'endfield': return (await import('@gachia/data/games/endfield/weapons')).endfieldWeapons;
    case 'sea': return (await import('@gachia/data/games/sea/weapons')).seaWeapons;
    case 'skjh': return (await import('@gachia/data/games/skjh/weapons')).skjhWeapons;
    default: return [];
  }
}

async function getGuidesForGame(gameId: string): Promise<SitemapItem[]> {
  switch (gameId) {
    case 'hi3': return (await import('@gachia/data/games/hi3/guides')).hi3Guides;
    case 'starrail': return (await import('@gachia/data/games/starrail/guides')).starrailGuides;
    case 'wuwa': return (await import('@gachia/data/games/wuwa/guides')).wuwaGuides;
    case 'zzz': return (await import('@gachia/data/games/zzz/guides')).zzzGuides;
    case 'guihuan': return (await import('@gachia/data/games/guihuan/guides')).guihuanGuides;
    case 'ananta': return (await import('@gachia/data/games/ananta/guides')).anantaGuides;
    case 'endfield': return (await import('@gachia/data/games/endfield/guides')).endfieldGuides;
    case 'sea': return (await import('@gachia/data/games/sea/guides')).seaGuides;
    case 'skjh': return (await import('@gachia/data/games/skjh/guides')).skjhGuides;
    case 'roco': return (await import('@gachia/data/games/roco/guides')).rocoGuides;
    case 'roco-cn': return (await import('@gachia/data/games/roco-cn/guides')).rocoCnGuides;
    case 'aniimo': return (await import('@gachia/data/games/aniimo/guides')).aniimoGuides;
    case 'azur-promilia': return [];
    default: return [];
  }
}

async function getArtifactsForGame(gameId: string): Promise<SitemapItem[]> {
  switch (gameId) {
    case 'starrail': return (await import('@gachia/data/games/starrail/relics')).relicSets;
    default: return [];
  }
}

async function getEchoesForGame(gameId: string): Promise<SitemapItem[]> {
  switch (gameId) {
    case 'wuwa': return (await import('@gachia/data/games/wuwa/echoes')).echoSets;
    default: return [];
  }
}

async function getDiskSetsForGame(gameId: string): Promise<SitemapItem[]> {
  switch (gameId) {
    default: return [];
  }
}

async function getDriveDiscsForGame(gameId: string): Promise<SitemapItem[]> {
  switch (gameId) {
    case 'zzz': return (await import('@gachia/data/games/zzz/drive-discs')).zzzDriveDiscs;
    default: return [];
  }
}

async function getItemsForGame(gameId: string): Promise<SitemapItem[]> {
  switch (gameId) {
    case 'hi3': return (await import('@gachia/data/games/hi3/items')).hi3Materials;
    case 'starrail': return (await import('@gachia/data/games/starrail/items')).starrailMaterials;
    case 'wuwa': return (await import('@gachia/data/games/wuwa/items')).wuwaMaterials;
    case 'zzz': return (await import('@gachia/data/games/zzz/items')).zzzMaterials;
    case 'guihuan': return (await import('@gachia/data/games/guihuan/items')).guihuanMaterials;
    case 'ananta': return (await import('@gachia/data/games/ananta/items')).anantaMaterials;
    case 'endfield': return (await import('@gachia/data/games/endfield/items')).endfieldMaterials;
    case 'sea': return (await import('@gachia/data/games/sea/items')).seaMaterials;
    case 'skjh': return (await import('@gachia/data/games/skjh/items')).skjhMaterials;
    case 'roco': return (await import('@gachia/data/games/roco/items')).rocoMaterials;
    case 'roco-cn': return (await import('@gachia/data/games/roco-cn/items')).rocoCnMaterials;
    default: return [];
  }
}
