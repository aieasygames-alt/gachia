export const GAME = 'petit-planet';
export const MAX_BYTES = 256 * 1024;
export const MAX_DOCS = 100;
export type Source = { url: string; title: string };
export type Article = {
  slug: string; title: string; summary: string; body: string;
  checkedAt: string; region: string; boundary: string; sources: Source[];
  _status: 'published'; hold: false;
};
export type Publication = { revision: number; docs: Article[]; syncedAt: string };

const REVIEWED_ANNOUNCEMENTS = new Set([
  'https://planet.hoyoverse.com/zh-cn/news?detail=167105',
  'https://planet.hoyoverse.com/zh-cn/news?detail=167464',
  'https://planet.hoyoverse.com/zh-cn/news?detail=167465',
  'https://planet.mihoyo.com/news?tab=0&detail=167456',
  'https://planet.mihoyo.com/news?tab=0&detail=167631',
  'https://planet.hoyoverse.com/zh-cn/news?detail=167634',
  'https://planet.mihoyo.com/news?tab=0&detail=167605',
  'https://planet.hoyoverse.com/zh-cn/news?detail=167612',
  'https://planet.mihoyo.com/news?tab=0&detail=167604',
  'https://planet.hoyoverse.com/zh-cn/news?detail=167611',
  'https://planet.mihoyo.com/news?detail=167610',
  'https://planet.hoyoverse.com/zh-cn/news?detail=167618',
  'https://planet.mihoyo.com/news?gacha=1',
  'https://planet.mihoyo.com/news?detail=167437',
]);

// Individual editorial reviews, never a blanket third-party domain allowance.
const REVIEWED_THIRD_PARTY_SOURCES = new Set([
  'https://www.youtube.com/watch?v=Ep-YIyqcyuY',
  'https://forum.gamer.com.tw/C.php?bsn=83741&snA=108&tnum=1',
]);

const object = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const text = (v: unknown, max: number): v is string => typeof v === 'string' && v.trim().length > 0 && v.length <= max && !v.includes('\0');
export const isSlug = (v: unknown): v is string => typeof v === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v) && v.length <= 80;
export function isDate(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === v;
}
export function isSourceURL(v: unknown): v is string {
  if (typeof v !== 'string') return false;
  try {
    const u = new URL(v);
    if (u.protocol !== 'https:' || u.username || u.password || u.port || u.hash) return false;
    if (REVIEWED_THIRD_PARTY_SOURCES.has(u.href)) return true;
    // Exact reviewed announcements only; each new source needs its own editorial review.
    if (u.search) return REVIEWED_ANNOUNCEMENTS.has(u.href);
    return (
      u.hostname === 'planet.hoyoverse.com' && ['/zh-cn/', '/zh-cn/home'].includes(u.pathname) ||
      u.hostname === 'planet.mihoyo.com' && ['/home', '/'].includes(u.pathname)
    );
  } catch { return false; }
}
export function parseArticle(v: unknown): Article {
  if (!object(v) || !isSlug(v.slug) || !text(v.title, 160) || !text(v.summary, 1000) || !text(v.body, 24000) ||
      !isDate(v.checkedAt) || !text(v.region, 200) || !text(v.boundary, 2000) || v._status !== 'published' || v.hold !== false ||
      !Array.isArray(v.sources) || v.sources.length < 1 || v.sources.length > 8) throw new Error('Invalid published Petit Planet article');
  const sources = v.sources.map(s => {
    if (!object(s) || !isSourceURL(s.url) || !text(s.title, 200)) throw new Error('Use a reviewed Petit Planet source');
    return { url: s.url, title: s.title };
  });
  return { slug: v.slug, title: v.title, summary: v.summary, body: v.body, checkedAt: v.checkedAt,
    region: v.region, boundary: v.boundary, sources, _status: 'published', hold: false };
}
export function parseDocs(value: unknown): Article[] {
  if (!Array.isArray(value) || value.length > MAX_DOCS) throw new Error('Invalid complete publication');
  const docs = value.map(parseArticle).sort((a, b) => a.slug.localeCompare(b.slug));
  if (new Set(docs.map(d => d.slug)).size !== docs.length) throw new Error('Duplicate article slug');
  if (new TextEncoder().encode(JSON.stringify(docs)).length > MAX_BYTES - 1024) throw new Error('Publication too large');
  return docs;
}
export function parseSync(value: unknown): { baseRevision: number; docs: Article[] } {
  if (!object(value) || value.game !== GAME || value.locale !== 'zh' || value.schemaVersion !== 1 ||
      !Number.isSafeInteger(value.baseRevision) || Number(value.baseRevision) < 0 || Number(value.baseRevision) >= Number.MAX_SAFE_INTEGER) {
    throw new Error('Invalid game, locale or revision');
  }
  return { baseRevision: Number(value.baseRevision), docs: parseDocs(value.docs) };
}
export function fromCMS(record: unknown, gameID: number): Article {
  if (!object(record) || record.game !== gameID || record.kind !== 'guides' || record._status !== 'published' || record.hold !== false ||
      record.bodyFormat !== 'plain' || record.structuredValue != null || !object(record.sourceRecord)) throw new Error('CMS article is not approved');
  const source = record.sourceRecord;
  if (source.petitPlanetEditorial !== 1 || source.game !== GAME || source.locale !== 'zh' || !isSlug(source.slug) ||
      record.stableKey !== `petit-planet:zh:${source.slug}` || record.legacyId !== source.slug ||
      record.legacyPath !== `/zh/petit-planet/guides/${source.slug}`) throw new Error('CMS article identity mismatch');
  if (!object(record.reviewEvidence) || record.reviewEvidence.petitPlanetEditorial !== 1) throw new Error('Missing editorial metadata');
  const meta = record.reviewEvidence;
  const local = (value: unknown) => object(value) ? value.zh : value;
  return parseArticle({ slug: source.slug, title: local(record.title), body: local(record.body), summary: meta.summary,
    checkedAt: meta.checkedAt, region: meta.region, boundary: meta.boundary, sources: meta.sources, _status: record._status, hold: record.hold });
}

export function draftInput(value: unknown) {
  if (!object(value)) throw new Error('Article input required');
  // Validate the editorial shape without allowing input to authorize publication.
  const article = parseArticle({ ...value, _status: 'published', hold: false });
  const { slug, title, body, _status, hold, ...meta } = article;
  return { slug, title, body, meta: { petitPlanetEditorial: 1, ...meta } };
}
