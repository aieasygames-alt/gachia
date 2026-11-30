import type { SupportedLocale } from '@gachia/core';
import type { StarRailUpdate, UpdateKind } from '@gachia/data/cms/starrail-updates';

/** Use the same published locale identity for metadata, discovery and summaries. */
export function findPublishedStarRailEntry(
  docs: readonly StarRailUpdate[], locale: SupportedLocale, kind: UpdateKind, slug: string,
) {
  return docs.find(doc => doc._status === 'published' && doc.locale === locale && doc.kind === kind && doc.slug === slug) ?? null;
}

export function isLocalizedWuwaFoundation(
  entry: { nameEn?: string; nameJa?: string; descriptionEn?: string }, locale: SupportedLocale,
) {
  return locale === 'zh' || Boolean((locale === 'ja' ? entry.nameJa : entry.nameEn)?.trim() && entry.descriptionEn?.trim());
}
