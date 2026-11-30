import { publicGame, type SupportedLocale } from '@gachia/core';
import { discoverySchema, type SearchDiscovery } from '@gachia/core/search-discovery';

type Entry = { id: string; name: string; nameAlt: string };
export type SearchDataset = Partial<Record<'characters' | 'weapons' | 'items' | 'artifacts', Entry[]>> & {
  discovery?: Array<Entry & { url: string; type: 'game' | 'guide' }>;
};
export const SEARCH_DATASET_TTL_MS = 60000;
const cache = new Map<SupportedLocale, { promise: Promise<Record<string, SearchDataset>>; expiresAt: number }>();
const discoveryRequests = new Map<SupportedLocale, Promise<SearchDiscovery>>();

function staticDataset(locale: SupportedLocale): Promise<Record<string, SearchDataset>> {
  const cached = cache.get(locale);
  if (cached && cached.expiresAt > Date.now()) return cached.promise;
  const promise = fetch(`/data-manifest/search-${locale}.json`, { cache: 'no-store', signal: AbortSignal.timeout(15000) })
    .then(async response => {
      if (!response.ok) throw new Error('Search index unavailable');
      const data: unknown = await response.json();
      if (!data || typeof data !== 'object' || Array.isArray(data) || !Object.keys(data).length) throw new Error('Invalid search index');
      for (const dataset of Object.values(data)) {
        if (!dataset || typeof dataset !== 'object' || Array.isArray(dataset)) throw new Error('Invalid dataset');
        for (const key of ['characters', 'weapons', 'items', 'artifacts']) {
          const rows = (dataset as Record<string, unknown>)[key];
          if (rows !== undefined && (!Array.isArray(rows) || rows.some(row => !row || typeof row.id !== 'string' || typeof row.name !== 'string' || typeof row.nameAlt !== 'string'))) throw new Error('Invalid search entries');
        }
      }
      const current = cache.get(locale);
      if (current?.promise === promise) current.expiresAt = Date.now() + SEARCH_DATASET_TTL_MS;
      return data as Record<string, SearchDataset>;
    }).catch((error: unknown) => {
      if (cache.get(locale)?.promise === promise) cache.delete(locale);
      throw error;
    });
  cache.set(locale, { promise, expiresAt: Infinity });
  return promise;
}

async function liveDiscovery(locale: SupportedLocale) {
  const inFlight = discoveryRequests.get(locale);
  if (inFlight) return inFlight;
  const promise = fetch(`/api/search/discovery?locale=${locale}`, { cache: 'no-store', signal: AbortSignal.timeout(15000) })
    .then(async response => {
      if (!response.ok) throw new Error('Published search eligibility unavailable');
      return discoverySchema.parse(await response.json());
    });
  discoveryRequests.set(locale, promise);
  try { return await promise; }
  finally { if (discoveryRequests.get(locale) === promise) discoveryRequests.delete(locale); }
}

export async function loadSearchDataset(locale: SupportedLocale): Promise<Record<string, SearchDataset>> {
  // Cache only immutable static material. Withdrawals and newly published guides are read on every open/retry.
  const [data, projection] = await Promise.all([staticDataset(locale), liveDiscovery(locale)]);
  const datasets: Record<string, SearchDataset> = {};
  const excluded = new Set(projection.excluded);
  for (const [gameId, dataset] of Object.entries(data)) {
    if (!publicGame(gameId)?.publicLocales.includes(locale)) continue;
    const copy: SearchDataset = {};
    for (const key of ['characters', 'weapons', 'items', 'artifacts'] as const) {
      if (dataset[key]) copy[key] = dataset[key].filter(row => !excluded.has(`/${gameId}/${key}/${row.id}`));
    }
    datasets[gameId] = copy;
  }
  for (const row of [...projection.games, ...projection.guides]) {
    if (!publicGame(row.gameId)?.publicLocales.includes(locale) || !new RegExp(`^/${row.gameId}(?:/[a-z0-9-]+)*$`).test(row.url)) throw new Error('Unsafe discovery entry');
    const dataset = datasets[row.gameId] ??= {};
    (dataset.discovery ??= []).push({ id: row.id, name: row.name, nameAlt: row.nameAlt, url: row.url, type: row.type });
  }
  return datasets;
}
