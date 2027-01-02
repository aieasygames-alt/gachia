export const LIVE_UPDATE_GAMES = [
  'zzz',
  'wuwa',
  'endfield',
  'hi3',
  'aniimo',
  'ananta',
  'guihuan',
  'roco',
  'roco-cn',
  'sea',
  'skjh',
  'genshin',
  'nte',
  'lvmeng',
  'azur-promilia',
] as const;
export const LIVE_UPDATE_LOCALES = ['zh', 'en', 'ja'] as const;
export const LIVE_UPDATE_KINDS = ['version', 'banner', 'event', 'redeem-code'] as const;
export const LIVE_CODE_STATUSES = ['active', 'expired', 'unverified'] as const;

export const LIVE_PUBLICATION_BYTES = 512 * 1024;
export const LIVE_PUBLICATION_LIMIT = 300;
export const LIVE_LOCALE_LIMIT = 100;

export type LiveUpdateGameId = (typeof LIVE_UPDATE_GAMES)[number];
export type LiveUpdateLocale = (typeof LIVE_UPDATE_LOCALES)[number];
export type LiveUpdateKind = (typeof LIVE_UPDATE_KINDS)[number];
export type LiveCodeStatus = (typeof LIVE_CODE_STATUSES)[number];

export interface LiveCodeData {
  code: string;
  status: LiveCodeStatus;
  rewards: string;
  expiresAt?: string;
}

export interface LiveWindowData {
  startsAt?: string;
  endsAt?: string;
  timezoneNote?: string;
}

export interface LiveUpdate {
  gameId: LiveUpdateGameId;
  locale: LiveUpdateLocale;
  slug: string;
  kind: LiveUpdateKind;
  title: string;
  summary: string;
  region: string;
  checkedAt: string;
  currentVersion?: string;
  releaseDate?: string;
  codeData?: LiveCodeData;
  window?: LiveWindowData;
  facts: Array<{ text: string }>;
  boundary: string;
  sources: Array<{ url: string }>;
}

export interface LivePublication {
  schemaVersion: 1;
  gameId: LiveUpdateGameId;
  revision: number;
  docs: LiveUpdate[];
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_RE = /^[A-Za-z0-9_-]+$/;
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MIYOUSHE_PATHS: Partial<Record<LiveUpdateGameId, RegExp>> = {
  zzz: /^\/zzz\/article\/\d+$/,
  hi3: /^\/bh3\/article\/\d+$/,
  genshin: /^\/ys\/article\/\d+$/,
};
const TAPTAP_MOMENT_GAMES: ReadonlySet<LiveUpdateGameId> = new Set(['lvmeng', 'azur-promilia']);
const ALLOWED_HOSTS: Record<LiveUpdateGameId, readonly string[]> = {
  zzz: ['zzz.mihoyo.com', 'zenless.hoyoverse.com'],
  wuwa: ['mc.kurogames.com', 'wutheringwaves.kurogames.com'],
  endfield: ['endfield.hypergryph.com', 'endfield.gryphline.com'],
  hi3: ['bh3.mihoyo.com', 'honkaiimpact3.hoyoverse.com'],
  aniimo: ['www.yimo.com', 'www.aniimo.com'],
  ananta: ['ananta.163.com', 'www.anantagame.com'],
  guihuan: ['guihuan.cn', 'world.gh.sarosgame.com', 'gh.sarosgame.com', 'guihuan.qq.com'],
  roco: ['rocokingdom.com', 'rocom.qq.com'],
  'roco-cn': ['rocom.qq.com'],
  sea: ['sea.163.com', 'www.seaofremnants.com'],
  skjh: ['skjh.qq.com'],
  genshin: ['ys.mihoyo.com', 'genshin.hoyoverse.com'],
  nte: ['nte.perfectworld.com', 'nte.wanmei.com', 'yh.wanmei.com'],
  lvmeng: ['lvmeng.zhuziplay.com'],
  'azur-promilia': ['promilia.cn', 'azurpromilia.manjuu.com'],
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const boundedString = (value: unknown, min: number, max: number): value is string =>
  typeof value === 'string' && value.trim().length >= min && value.length <= max;

export function isLiveUpdateGame(value: unknown): value is LiveUpdateGameId {
  return typeof value === 'string' && (LIVE_UPDATE_GAMES as readonly string[]).includes(value);
}

export function isLiveUpdateLocale(value: unknown): value is LiveUpdateLocale {
  return typeof value === 'string' && (LIVE_UPDATE_LOCALES as readonly string[]).includes(value);
}

export function isLiveUpdateKind(value: unknown): value is LiveUpdateKind {
  return typeof value === 'string' && (LIVE_UPDATE_KINDS as readonly string[]).includes(value);
}

export function isLiveContentDate(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const match = DATE_RE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function isAllowedLiveSource(gameId: LiveUpdateGameId, value: unknown): boolean {
  if (!isLiveUpdateGame(gameId) || typeof value !== 'string' || !value.trim() || value.length > 500) {
    return false;
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || url.username || url.password) return false;
  if (ALLOWED_HOSTS[gameId].includes(url.hostname)) return true;
  const miyoushePattern = MIYOUSHE_PATHS[gameId];
  if (miyoushePattern && url.hostname === 'www.miyoushe.com') {
    return miyoushePattern.test(url.pathname) && !url.search && !url.hash;
  }
  if (TAPTAP_MOMENT_GAMES.has(gameId) && url.hostname === 'www.taptap.cn') {
    return /^\/moment\/\d+$/.test(url.pathname) && !url.search && !url.hash;
  }
  return false;
}

function parseCodeData(input: unknown): LiveCodeData | null {
  if (!isRecord(input)) return null;
  if (!boundedString(input.code, 2, 64) || !CODE_RE.test(input.code)) return null;
  if (typeof input.status !== 'string' || !(LIVE_CODE_STATUSES as readonly string[]).includes(input.status)) {
    return null;
  }
  if (!boundedString(input.rewards, 1, 500)) return null;
  const result: LiveCodeData = {
    code: input.code,
    status: input.status as LiveCodeStatus,
    rewards: input.rewards.trim(),
  };
  if (input.expiresAt !== undefined && input.expiresAt !== null && input.expiresAt !== '') {
    if (!boundedString(input.expiresAt, 1, 100)) return null;
    result.expiresAt = input.expiresAt.trim();
  }
  return result;
}

function parseWindowData(input: unknown): LiveWindowData | null {
  if (!isRecord(input)) return null;
  const result: LiveWindowData = {};
  for (const key of ['startsAt', 'endsAt', 'timezoneNote'] as const) {
    const raw = input[key];
    if (raw === undefined || raw === null || raw === '') continue;
    if (!boundedString(raw, 1, 100)) return null;
    result[key] = raw.trim();
  }
  return result;
}

export function parseLiveUpdate(input: unknown): LiveUpdate | null {
  if (!isRecord(input)) return null;
  if (input._status !== undefined && input._status !== 'published') return null;

  const { gameId, locale, slug, kind, title, summary, region, checkedAt, boundary } = input;
  if (!isLiveUpdateGame(gameId) || !isLiveUpdateLocale(locale) || !isLiveUpdateKind(kind)) return null;
  if (!boundedString(slug, 1, 100) || !SLUG_RE.test(slug)) return null;
  if (!boundedString(title, 1, 200)) return null;
  if (!boundedString(summary, 1, 2000)) return null;
  if (!boundedString(region, 1, 200)) return null;
  if (!isLiveContentDate(checkedAt)) return null;
  if (!boundedString(boundary, 1, 2000)) return null;

  if (!Array.isArray(input.facts) || input.facts.length < 1 || input.facts.length > 20) return null;
  const facts: Array<{ text: string }> = [];
  for (const item of input.facts) {
    if (!isRecord(item) || !boundedString(item.text, 1, 4000)) return null;
    facts.push({ text: item.text.trim() });
  }

  if (!Array.isArray(input.sources) || input.sources.length < 1 || input.sources.length > 10) return null;
  const sources: Array<{ url: string }> = [];
  for (const item of input.sources) {
    if (!isRecord(item) || typeof item.url !== 'string' || !isAllowedLiveSource(gameId, item.url)) return null;
    sources.push({ url: item.url });
  }

  const doc: LiveUpdate = {
    gameId,
    locale,
    slug,
    kind,
    title: title.trim(),
    summary: summary.trim(),
    region: region.trim(),
    checkedAt,
    facts,
    boundary: boundary.trim(),
    sources,
  };

  if (kind === 'version') {
    if (!boundedString(input.currentVersion, 1, 100)) return null;
    if (!isLiveContentDate(input.releaseDate)) return null;
    doc.currentVersion = input.currentVersion.trim();
    doc.releaseDate = input.releaseDate;
  }

  if (kind === 'redeem-code') {
    const codeData = parseCodeData(input.codeData);
    if (!codeData) return null;
    doc.codeData = codeData;
  } else if (input.window !== undefined && input.window !== null) {
    const windowData = parseWindowData(input.window);
    if (!windowData) return null;
    if (Object.keys(windowData).length > 0) doc.window = windowData;
  }

  return doc;
}

export function parseLivePublication(expectedGameId: LiveUpdateGameId, input: unknown): LivePublication | null {
  if (!isLiveUpdateGame(expectedGameId) || !isRecord(input)) return null;
  if (input.schemaVersion !== 1 || input.gameId !== expectedGameId) return null;
  if (!Number.isSafeInteger(input.revision) || Number(input.revision) <= 0) return null;
  if (!Array.isArray(input.docs) || input.docs.length > LIVE_PUBLICATION_LIMIT) return null;

  const docs: LiveUpdate[] = [];
  const seenKeys = new Set<string>();
  const localeCounts: Record<LiveUpdateLocale, number> = { zh: 0, en: 0, ja: 0 };

  for (const raw of input.docs) {
    const parsed = parseLiveUpdate(raw);
    if (!parsed || parsed.gameId !== expectedGameId) return null;
    const key = `${parsed.locale}:${parsed.slug}`;
    if (seenKeys.has(key)) return null;
    seenKeys.add(key);
    localeCounts[parsed.locale] += 1;
    if (localeCounts[parsed.locale] > LIVE_LOCALE_LIMIT) return null;
    docs.push(parsed);
  }

  return {
    schemaVersion: 1,
    gameId: expectedGameId,
    revision: Number(input.revision),
    docs,
  };
}
