import type { SupportedLocale } from '@gachia/core';

type Localized = Record<SupportedLocale, string>;
export type RocoGlobalEvent = {
  id: string; region: 'global'; category: 'test'; startAt: string; endAt: string; checkedAt: string;
  title: Localized; access: Localized; rewards: Localized; progress: Localized;
  sources: { url: string; urlJa: string; label: Localized }[];
};
export type RocoEventPublication = {
  schemaVersion: 1; gameId: 'roco'; checkedAt: string;
  records: { id: number; _status: 'published'; hold: false; structuredValue: RocoGlobalEvent }[];
};
const object = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const keys = (v: Record<string, unknown>, expected: string[]) => Object.keys(v).sort().join(',') === [...expected].sort().join(',');
function localized(v: unknown): v is Localized {
  return object(v) && keys(v, ['zh', 'en', 'ja']) && Object.values(v).every(s => typeof s === 'string' && s.trim().length > 0 && s.length <= 2000);
}
export function isRocoUTCInstant(v: unknown): v is string {
  return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(v)
    && Number.isFinite(Date.parse(v)) && new Date(v).toISOString() === v.replace('Z', '.000Z');
}
function date(v: unknown): v is string {
  return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && isRocoUTCInstant(v + 'T00:00:00Z');
}
function officialPair(v: unknown): v is RocoGlobalEvent['sources'][number] {
  if (!object(v) || !keys(v, ['url', 'urlJa', 'label']) || !localized(v.label) || typeof v.url !== 'string') return false;
  const match = /^https:\/\/rocokingdom\.com\/news\/detail\/\?id=([a-z0-9]{24})$/.exec(v.url);
  return Boolean(match) && v.urlJa === v.url.replace('/news/', '/ja/news/');
}
export function parseRocoEventPublication(input: unknown): RocoEventPublication | null {
  if (!object(input) || !keys(input, ['schemaVersion', 'gameId', 'checkedAt', 'records']) || input.schemaVersion !== 1 || input.gameId !== 'roco'
    || !date(input.checkedAt) || !Array.isArray(input.records) || input.records.length > 20) return null;
  const ids = new Set<string>(), cmsIDs = new Set<number>();
  for (const record of input.records) {
    if (!object(record) || !keys(record, ['id', '_status', 'hold', 'structuredValue']) || !Number.isSafeInteger(record.id) || Number(record.id) <= 0
      || cmsIDs.has(Number(record.id)) || record._status !== 'published' || record.hold !== false || !object(record.structuredValue)) return null;
    const e = record.structuredValue;
    if (!keys(e, ['id', 'region', 'category', 'startAt', 'endAt', 'checkedAt', 'title', 'access', 'rewards', 'progress', 'sources'])
      || typeof e.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id) || e.id.length > 100 || ids.has(e.id)
      || e.region !== 'global' || e.category !== 'test' || !isRocoUTCInstant(e.startAt) || !isRocoUTCInstant(e.endAt)
      || e.startAt >= e.endAt || !date(e.checkedAt) || e.checkedAt > input.checkedAt
      || !localized(e.title) || !localized(e.access) || !localized(e.rewards) || !localized(e.progress)
      || !Array.isArray(e.sources) || e.sources.length < 2 || e.sources.length > 5 || !e.sources.every(officialPair)
      || new Set(e.sources.map(s => s.url)).size !== e.sources.length) return null;
    ids.add(e.id);cmsIDs.add(Number(record.id));
  }
  return input as RocoEventPublication;
}
// Announced server closure is an exclusive endpoint; no extra day is added.
export function getRocoGlobalEventStatus(event: RocoGlobalEvent, now: Date): 'upcoming' | 'live' | 'ended' {
  if (!Number.isFinite(now.getTime())) throw new Error('Invalid calendar reference time');
  if (now.getTime() < Date.parse(event.startAt)) return 'upcoming';
  return now.getTime() >= Date.parse(event.endAt) ? 'ended' : 'live';
}
export function formatRocoGlobalTime(instant: string, locale: SupportedLocale): string {
  if (!isRocoUTCInstant(instant)) throw new Error('Expected an exact UTC instant');
  const timeZone = { zh: 'Asia/Shanghai', en: 'UTC', ja: 'Asia/Tokyo' }[locale];
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : locale, {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).format(new Date(instant));
}
