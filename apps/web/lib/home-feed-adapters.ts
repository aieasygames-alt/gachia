import { createHash } from 'node:crypto';
import { getRouteOwner, publicGame, type SupportedLocale } from '@gachia/core';
import { homeEntrySchema, type HomeEntry } from '@gachia/core/home-feed';
import { STARRAIL_CMS_CHARACTERS } from '@gachia/data/cms/starrail-character';
import { isStarRailCmsGuide } from '@gachia/data/cms/starrail-guides';
import { isStarRailCmsMaterial } from '@gachia/data/cms/starrail-materials';
import { isStarRailCmsEquipment } from '@gachia/data/cms/starrail-equipment';
import type { StarRailPublication } from '@gachia/data/cms/starrail-publication';
import type { LivePublication } from '@gachia/data/cms/live-updates';
import { OFFICIAL_CONTENT_UPDATES } from '@gachia/data/official-content-updates';
import type { GenshinPlatformContent } from '@gachia/core/genshin-platform';
import type { NtePlatformContent } from '@gachia/core/nte-platform';
import { parseDocs, type Publication as PetitPublication } from '../../game-petit-planet/src/content';

export const summaryRevision = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const publicationFlags = { isPublic: true, isIndexable: true, _status: 'published', hold: false } as const;
const validity = (date: string, days = 30) => new Date(Date.parse(date) + days * 86400000).toISOString();
const checked = (input: unknown): HomeEntry[] => { const parsed = homeEntrySchema.safeParse(input); return parsed.success ? [parsed.data] : []; };

export function starRailHomeEntries(publication: StarRailPublication): HomeEntry[] {
  return publication.docs.flatMap(doc => {
    let suffix: string | null = null;
    if (doc.kind === 'version') suffix = 'version';
    else if (doc.kind === 'banner') suffix = 'guides/banner-schedule-guide';
    else if (doc.kind === 'event') suffix = 'events';
    else if (doc.kind === 'guide' && isStarRailCmsGuide(doc.slug)) suffix = `guides/${doc.slug}`;
    else if (doc.kind === 'material' && isStarRailCmsMaterial(doc.slug)) suffix = `items/${doc.slug}`;
    else if (doc.kind === 'character' && doc.characterData && STARRAIL_CMS_CHARACTERS[doc.characterData.id as keyof typeof STARRAIL_CMS_CHARACTERS] === doc.slug) suffix = `characters/${doc.characterData.id}`;
    else if (doc.kind === 'equipment') {
      for (const category of ['weapons', 'artifacts']) if (isStarRailCmsEquipment(category, doc.slug)) suffix = `${category}/${doc.slug}`;
    }
    if (!suffix) return [];
    return checked({ contentId: `starrail:${doc.kind}:${doc.slug}`, gameId: 'starrail', owner: 'main', contentRevision: summaryRevision(doc),
      locale: doc.locale, availableLocales: publication.docs.filter(row => row.kind === doc.kind && row.slug === doc.slug).map(row => row.locale),
      kind: doc.kind, title: doc.title, summary: doc.summary, canonicalPath: `/${doc.locale}/starrail/${suffix}`,
      region: doc.region, verifiedAt: doc.checkedAt, validUntil: validity(doc.checkedAt),
      status: doc.kind === 'version' ? 'current' : 'reference', ...publicationFlags });
  });
}

export function gameLiveHomeEntries(publication: LivePublication): HomeEntry[] {
  const game = publicGame(publication.gameId);
  if (!game) return [];
  return publication.docs.flatMap(doc => {
    let suffix = 'version';
    let kind: HomeEntry['kind'] = 'version';
    let status: HomeEntry['status'] = 'reference';
    if (doc.kind === 'version') {
      suffix = 'version';
      kind = 'version';
      status = 'current';
    } else if (doc.kind === 'banner') {
      suffix = doc.gameId === 'zzz' || doc.gameId === 'wuwa' ? 'guides/banner-schedule-guide' : 'version';
      kind = 'banner';
    } else if (doc.kind === 'event') {
      suffix = doc.gameId === 'hi3' ? 'version' : 'events';
      kind = 'event';
    } else {
      suffix = doc.gameId === 'zzz' || doc.gameId === 'wuwa' ? 'redeem-codes' : 'version';
      kind = 'codes';
    }
    if (!game.publicLocales.includes(doc.locale)) return [];
    const availableLocales = [...new Set(
      publication.docs
        .filter(row => row.kind === doc.kind && row.slug === doc.slug && game.publicLocales.includes(row.locale))
        .map(row => row.locale),
    )];
    const canonicalPath = `/${doc.locale}/${doc.gameId}/${suffix}`;
    return checked({
      contentId: `${doc.gameId}:${doc.kind}:${doc.slug}`,
      gameId: doc.gameId,
      owner: getRouteOwner(canonicalPath),
      contentRevision: summaryRevision(doc),
      locale: doc.locale,
      availableLocales: availableLocales.length > 0 ? availableLocales : [doc.locale],
      kind,
      title: doc.title,
      summary: doc.summary,
      canonicalPath,
      region: doc.region,
      verifiedAt: doc.checkedAt,
      validUntil: validity(doc.checkedAt),
      status,
      ...publicationFlags,
    });
  });
}

export function petitHomeEntries(publication: PetitPublication): HomeEntry[] {
  return parseDocs(publication.docs).flatMap(doc => checked({
    contentId: `petit-planet:guide:${doc.slug}`, gameId: 'petit-planet', owner: 'petit-planet',
    contentRevision: summaryRevision(doc), locale: 'zh', availableLocales: ['zh'], kind: 'guide',
    title: doc.title, summary: doc.summary, canonicalPath: `/zh/petit-planet/guides/${doc.slug}`,
    region: doc.region, verifiedAt: doc.checkedAt, validUntil: validity(doc.checkedAt), status: 'reference', ...publicationFlags,
  }));
}

/** These snapshots are part of the verified Main content release, never a local CMS draft. */
export function mainReleaseHomeEntries(): HomeEntry[] {
  return OFFICIAL_CONTENT_UPDATES.filter(doc => !['nte', 'genshin', 'starrail'].includes(doc.gameId)).flatMap(doc => {
    const game = publicGame(doc.gameId);
    return (game?.publicLocales ?? []).flatMap(lang => {
      const path = `/${lang}/${doc.gameId}/version`;
      // Independent owners must supply their own live publication.
      if (getRouteOwner(path) !== 'main') return [];
      return checked({ contentId: `${doc.gameId}:${doc.kind}:${doc.id}`, gameId: doc.gameId, owner: 'main',
        contentRevision: summaryRevision(doc), locale: lang, availableLocales: game!.publicLocales,
        kind: doc.kind === 'version' ? 'version' : 'reference', title: doc.title[lang], summary: doc.facts[0]?.[lang],
        canonicalPath: path, region: doc.region[lang], sourcePublishedAt: doc.publishedAt, verifiedAt: doc.checkedAt,
        validUntil: validity(doc.checkedAt), status: doc.kind === 'version' ? 'current' : 'reference', ...publicationFlags });
    });
  });
}

export function ownerGuideHomeEntries(gameId: 'genshin' | 'nte', content: GenshinPlatformContent | NtePlatformContent): HomeEntry[] {
  return content.data.guides.flatMap(doc => {
    const checkedAt = doc.updatedAt;
    if (!checkedAt) return [];
    return (['zh', 'en', 'ja'] as const).flatMap(lang => checked({
      contentId: `${gameId}:guide:${doc.id}`, gameId, owner: gameId, contentRevision: summaryRevision(doc),
      locale: lang, availableLocales: ['zh', 'en', 'ja'], kind: doc.id === 'banner-schedule-guide' ? 'banner' : 'guide',
      title: doc.title[lang], summary: doc.summary[lang], canonicalPath: `/${lang}/${gameId}/guides/${doc.id}`,
      region: { zh: '资料适用范围见正文', en: 'See the page for server scope', ja: '対象サーバーは本文を確認' }[lang],
      verifiedAt: checkedAt, validUntil: validity(checkedAt), status: 'reference', ...publicationFlags,
    }));
  });
}

export function feedLocale(value: string | null): SupportedLocale | null {
  return value === 'zh' || value === 'en' || value === 'ja' ? value : null;
}
