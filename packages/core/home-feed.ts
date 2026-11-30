import { z } from 'zod';
import { publicGame } from './game-registry';
import { getRouteOwner } from './route-ownership';

export const HOME_FEED_MAX_BYTES = 256 * 1024;
const locale = z.enum(['zh', 'en', 'ja']);
const date = z.string().refine(value => /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)
  && Number.isFinite(Date.parse(value)) && new Date(value.slice(0, 10) + 'T00:00:00Z').toISOString().startsWith(value.slice(0, 10)), 'An ISO date or timestamp with an explicit timezone is required');
const instant = date.refine(value => value.includes('T'), 'Use an explicit timezone for schedule boundaries');
const text = (max: number) => z.string().trim().min(1).max(max);

export const homeEntrySchema = z.object({
  contentId: text(220), gameId: text(80), owner: text(80), contentRevision: text(120),
  locale, availableLocales: z.array(locale).min(1).max(3),
  region: text(200), serverTimeZone: text(80).optional(),
  kind: z.enum(['version', 'banner', 'event', 'guide', 'character', 'equipment', 'material', 'codes', 'reference']),
  title: text(200), summary: text(2000), canonicalPath: text(300),
  image: text(500).optional(), publishedAt: date.optional(), substantivelyUpdatedAt: date.optional(),
  sourcePublishedAt: date.optional(), verifiedAt: date,
  startsAt: instant.optional(), endsAt: instant.optional(), validUntil: instant.optional(),
  status: z.enum(['current', 'scheduled', 'reference']),
  isPublic: z.literal(true), isIndexable: z.literal(true), _status: z.literal('published'), hold: z.literal(false),
}).strict().superRefine((entry, ctx) => {
  const game = publicGame(entry.gameId);
  const expected = `/${entry.locale}/${entry.gameId}`;
  const path = entry.canonicalPath;
  if (!game || !game.publicLocales.includes(entry.locale) || !entry.availableLocales.includes(entry.locale)
    || entry.availableLocales.some(lang => !game.publicLocales.includes(lang))
    || !(path === expected || path.startsWith(`${expected}/`)) || /[?#%\\\s]/.test(path)
    || path.split('/').slice(1).some(segment => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(segment))
    || path.includes('/../') || path.includes('/./') || path.includes('//') || path.endsWith('/')
    || entry.owner !== getRouteOwner(path)) {
    ctx.addIssue({ code: 'custom', message: 'Unregistered public locale, canonical path or route owner' });
  }
  if (entry.startsAt && entry.endsAt && Date.parse(entry.startsAt) >= Date.parse(entry.endsAt)) {
    ctx.addIssue({ code: 'custom', message: 'Invalid schedule window' });
  }
  if (entry.serverTimeZone) {
    try { new Intl.DateTimeFormat('en', { timeZone: entry.serverTimeZone }); }
    catch { ctx.addIssue({ code: 'custom', message: 'Unknown server timezone' }); }
  }
  if (entry.image && (!entry.image.startsWith('/') || entry.image.startsWith('//') || /[\\\s]/.test(entry.image))) {
    ctx.addIssue({ code: 'custom', message: 'Use a same-site public image' });
  }
});
export type HomeEntry = z.infer<typeof homeEntrySchema>;

export const homeSourceSchema = z.object({
  schemaVersion: z.literal(1), gameId: text(80), sourceRevision: z.number().int().positive().safe(),
  sourceVersion: text(200), docs: z.array(homeEntrySchema).max(120),
}).strict().superRefine((source, ctx) => {
  if (!publicGame(source.gameId) || source.docs.some(doc => doc.gameId !== source.gameId)
    || new Set(source.docs.map(doc => `${doc.locale}:${doc.contentId}`)).size !== source.docs.length) {
    ctx.addIssue({ code: 'custom', message: 'Mixed games or duplicate content identities' });
  }
});
export type HomeSource = z.infer<typeof homeSourceSchema>;

export const homeSettingsSchema = z.object({
  title: z.object({ zh: text(120), en: text(120), ja: text(120) }).partial().optional(),
  featured: z.array(z.object({ contentId: text(220), locale, order: z.number().int().min(0).max(100),
    reason: text(300), startsAt: instant.optional(), endsAt: instant.optional(),
  }).strict().refine(row => !row.startsAt || !row.endsAt || Date.parse(row.startsAt) < Date.parse(row.endsAt))).max(30),
}).strict().refine(settings => new Set(settings.featured.map(row => `${row.locale}:${row.contentId}`)).size === settings.featured.length);
export type HomeSettings = z.infer<typeof homeSettingsSchema>;

export function visibleHomeEntries(entries: readonly HomeEntry[], lang: HomeEntry['locale'], now = new Date()) {
  const time = now.valueOf();
  const byIdentity = new Map<string, HomeEntry>();
  for (const input of entries) {
    const parsed = homeEntrySchema.safeParse(input);
    if (!parsed.success) continue;
    const row = parsed.data;
    if (row.locale !== lang || (row.validUntil && Date.parse(row.validUntil) <= time)
      || (row.endsAt && Date.parse(row.endsAt) <= time)
      || (row.startsAt && Date.parse(row.startsAt) > time && row.status !== 'scheduled')) continue;
    const key = `${row.gameId}:${row.contentId}`;
    const previous = byIdentity.get(key);
    if (!previous || homeEntryTime(row) > homeEntryTime(previous)) byIdentity.set(key, row);
  }
  // A second projection may point to the same page; readers need one entry per canonical URL.
  const paths = new Set<string>();
  return [...byIdentity.values()].sort((a, b) => homeEntryTime(b) - homeEntryTime(a) || a.contentId.localeCompare(b.contentId))
    .filter(row => !paths.has(row.canonicalPath) && Boolean(paths.add(row.canonicalPath)));
}

export function homeEntryTime(row: HomeEntry) {
  return Date.parse(row.substantivelyUpdatedAt ?? row.publishedAt ?? row.verifiedAt);
}

export function selectHomeFeed(entries: readonly HomeEntry[], settings: HomeSettings, lang: HomeEntry['locale'], now = new Date()) {
  const visible = visibleHomeEntries(entries, lang, now);
  const time = now.valueOf();
  const featured = settings.featured.filter(row => row.locale === lang && (!row.startsAt || Date.parse(row.startsAt) <= time)
    && (!row.endsAt || Date.parse(row.endsAt) > time)).sort((a, b) => a.order - b.order)
    .flatMap(pin => { const entry = visible.find(row => row.contentId === pin.contentId); return entry ? [{ ...entry, reason: pin.reason }] : []; }).slice(0, 3);
  const versions = visible.filter(row => row.kind === 'version' && row.status === 'current')
    .filter((row, index, list) => list.findIndex(other => other.gameId === row.gameId) === index);
  return { recent: visible.slice(0, 8), featured, versions,
    deadlines: visible.filter(row => row.endsAt && row.status === 'current'), entries: visible };
}
