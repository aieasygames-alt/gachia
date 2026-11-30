import { createHash } from 'node:crypto'
import { homeEntrySchema, homeSettingsSchema, homeSourceSchema, type HomeEntry, type HomeSettings } from '../../../packages/core/home-feed'
import { getRouteOwner } from '../../../packages/core/route-ownership'
import { publicGame } from '../../../packages/core/game-registry'

export function canonicalJSON(value: unknown): string {
  if (Array.isArray(value)) return '[' + value.map(canonicalJSON).join(',') + ']'
  if (value && typeof value === 'object') return '{' + Object.entries(value).sort(([a], [b]) => a.localeCompare(b))
    .map(([key, row]) => JSON.stringify(key) + ':' + canonicalJSON(row)).join(',') + '}'
  return JSON.stringify(value)
}
export const homepageDigest = (value: unknown) => createHash('sha256').update(canonicalJSON(value)).digest('hex')
type RecordDoc = { id: number | string; _status?: unknown; hold?: unknown; structuredValue?: unknown; sourceRecord?: unknown; updatedAt?: unknown }
const object = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === 'object' && !Array.isArray(value)

export function recordHomeEntries(record: RecordDoc, gameId: string, publicRows: unknown[], now = new Date()): HomeEntry[] {
  const game = publicGame(gameId)
  if (!game || record._status !== 'published' || record.hold !== false || !object(record.sourceRecord)
    || record.sourceRecord.game !== gameId || !object(record.structuredValue)) throw new Error('Only approved current structured records can create a summary')
  const value = record.structuredValue
  if (typeof value.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.id)) throw new Error('Missing canonical content identity')
  const publicRow = publicRows.find(row => object(row) && row.id === value.id)
  if (!publicRow || homepageDigest(publicRow) !== homepageDigest(value)) throw new Error('CMS record differs from the actual public content; homepage sync pending')
  const family = record.sourceRecord.family
  const kinds = { guides: 'guide', characters: 'character', weapons: 'equipment', items: 'material' } as const
  if (typeof family !== 'string' || !Object.hasOwn(kinds, family)) throw new Error('Unsupported summary family')
  const verifiedAt = typeof value.updatedAt === 'string' ? value.updatedAt : undefined
  if (!verifiedAt || !/^\d{4}-\d{2}-\d{2}$/.test(verifiedAt)) throw new Error('A reviewed content date is required; sync time is not a publication date')
  const validUntil = new Date(Date.parse(verifiedAt) + 30 * 86400000).toISOString()
  if (Date.parse(validUntil) <= now.valueOf()) return []
  const revision = homepageDigest(value)
  const isVersion = family === 'guides' && value.id === 'banner-schedule-guide' && typeof value.currentVersion === 'string'
  return game.publicLocales.flatMap(locale => {
    const title = value[locale === 'zh' ? 'title' : locale === 'en' ? 'titleEn' : 'titleJa']
    const summary = value[locale === 'zh' ? 'summary' : locale === 'en' ? 'summaryEn' : 'summaryJa']
    const body = value[locale === 'zh' ? 'content' : locale === 'en' ? 'contentEn' : 'contentJa']
    // Do not turn an English fallback or a name-only translation into a published foreign-language guide.
    if (typeof title !== 'string' || typeof summary !== 'string' || typeof body !== 'string' || body.trim().length < 80) return []
    const canonicalPath = `/${locale}/${gameId}/${family}/${value.id}`
    return [homeEntrySchema.parse({ contentId: `${gameId}:${kinds[family as keyof typeof kinds]}:${value.id}`, gameId,
      owner: getRouteOwner(canonicalPath), contentRevision: revision, locale, availableLocales: [locale],
      region: locale === 'zh' ? '适用区服与条件见正文' : locale === 'ja' ? '対象サーバー・条件は本文を確認' : 'See the page for server scope and conditions',
      kind: isVersion ? 'version' : kinds[family as keyof typeof kinds], title, summary, canonicalPath, verifiedAt, validUntil, status: isVersion ? 'current' : 'reference',
      isPublic: true, isIndexable: true, _status: 'published', hold: false })]
  })
}

export function approvedHomepageSettings(doc: unknown): HomeSettings {
  if (!object(doc) || doc._status !== 'published') throw new Error('Homepage settings have not been approved')
  const featured = Array.isArray(doc.featured) ? doc.featured : []
  return homeSettingsSchema.parse({ ...(object(doc.title) && Object.values(doc.title).every(value => typeof value === 'string' && value.length) ? { title: doc.title } : {}),
    featured: featured.map(row => {
      if (!object(row)) throw new Error('Invalid featured row')
      const { contentId, locale, order, reason, startsAt, endsAt } = row
      return { contentId, locale, order, reason, ...(startsAt ? { startsAt } : {}), ...(endsAt ? { endsAt } : {}) }
    }) })
}

export function approvedHomeSource(gameId: string, sourceRevision: number, docs: HomeEntry[]) {
  return homeSourceSchema.parse({ schemaVersion: 1, gameId, sourceRevision, sourceVersion: homepageDigest(docs), docs })
}

export function assertIndexableCanonical(html: string, expected: string) {
  const tags = html.match(/<(?:meta|link)\b[^>]*>/gi) ?? []
  const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'))?.[1]
  if (!tags.some(tag => attr(tag, 'rel') === 'canonical' && attr(tag, 'href') === expected)
    || tags.some(tag => ['robots', 'googlebot'].includes(attr(tag, 'name')?.toLowerCase() ?? '') && /\bnoindex\b/i.test(attr(tag, 'content') ?? ''))) {
    throw new Error('Canonical page is not eligible for public homepage discovery')
  }
}
