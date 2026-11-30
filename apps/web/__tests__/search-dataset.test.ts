import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); vi.resetModules(); });
const valid = { hi3: { characters: [{ id: 'one', name: 'One', nameAlt: '' }] } };
const projection = () => ({ games: [], guides: [], excluded: [] });
function install(staticFetch: (url: string, options: RequestInit) => Response | Promise<Response>, live = vi.fn().mockImplementation(() => Response.json(projection()))) {
  const fetcher = vi.fn(async (url: string, options: RequestInit) => url.startsWith('/api/search/') ? live(url, options) : staticFetch(url, options));
  vi.stubGlobal('fetch', fetcher);
  return { fetcher, live };
}
it.each(['http', 'json', 'shape', 'network'])('evicts static %s failures and recovers on retry', async kind => {
  const staticFetch = vi.fn().mockImplementationOnce(() => {
    if (kind === 'network') return Promise.reject(new Error('offline'));
    return kind === 'http' ? new Response('', { status: 503 }) : new Response(kind === 'json' ? '{broken' : '{"hi3":{"characters":[{}]}}');
  }).mockImplementation(() => Response.json(valid));
  install(staticFetch);
  const { loadSearchDataset } = await import('@/lib/search-dataset');
  await expect(loadSearchDataset('zh')).rejects.toThrow();
  await expect(loadSearchDataset('zh')).resolves.toEqual(valid);
  expect(staticFetch).toHaveBeenCalledTimes(2);
});
it('shares static requests across concurrent loads and caches only static content', async () => {
  const staticFetch = vi.fn().mockImplementation(() => Response.json(valid));
  const { live } = install(staticFetch);
  const { loadSearchDataset } = await import('@/lib/search-dataset');
  await Promise.all([loadSearchDataset('en'), loadSearchDataset('en')]);
  expect(staticFetch).toHaveBeenCalledTimes(1); expect(live).toHaveBeenCalledTimes(1);
  await loadSearchDataset('en');
  expect(staticFetch).toHaveBeenCalledTimes(1); expect(live).toHaveBeenCalledTimes(2);
  expect(staticFetch.mock.calls[0]?.[1].signal).toBeInstanceOf(AbortSignal);
});
it('refreshes static data after TTL while reading live withdrawals on each open', async () => {
  const clock = vi.spyOn(Date, 'now').mockReturnValue(1000);
  const staticFetch = vi.fn().mockImplementation(() => Response.json(valid));
  const live = vi.fn().mockImplementationOnce(() => Response.json(projection())).mockImplementation(() => Response.json({ ...projection(), excluded: ['/hi3/characters/one'] }));
  install(staticFetch, live);
  const { loadSearchDataset, SEARCH_DATASET_TTL_MS } = await import('@/lib/search-dataset');
  expect((await loadSearchDataset('zh')).hi3?.characters).toHaveLength(1);
  expect((await loadSearchDataset('zh')).hi3?.characters).toHaveLength(0);
  expect(staticFetch).toHaveBeenCalledTimes(1);
  clock.mockReturnValue(1000 + SEARCH_DATASET_TTL_MS);
  await loadSearchDataset('zh'); expect(staticFetch).toHaveBeenCalledTimes(2);
});
it('fails closed if live indexing eligibility is unavailable, then retries without stale results', async () => {
  const staticFetch = vi.fn().mockImplementation(() => Response.json(valid));
  install(staticFetch, vi.fn().mockResolvedValueOnce(new Response('', { status: 503 })).mockImplementation(() => Response.json(projection())));
  const { loadSearchDataset } = await import('@/lib/search-dataset');
  await expect(loadSearchDataset('zh')).rejects.toThrow('eligibility');
  await expect(loadSearchDataset('zh')).resolves.toEqual(valid);
  expect(staticFetch).toHaveBeenCalledTimes(1);
});
it('discovers Chinese Petit Planet guides and rejects cross-owner links', async () => {
  const staticFetch = vi.fn().mockImplementation(() => Response.json(valid));
  install(staticFetch, vi.fn().mockImplementation(() => Response.json({ ...projection(), guides: [{ gameId: 'petit-planet', id: 'gameplay-overview', name: '玩法一览', nameAlt: '星布谷地', type: 'guide', url: '/petit-planet/guides/gameplay-overview' }] })));
  const { loadSearchDataset } = await import('@/lib/search-dataset');
  expect((await loadSearchDataset('zh'))['petit-planet']?.discovery?.[0]?.name).toBe('玩法一览');
  await expect(loadSearchDataset('en')).rejects.toThrow('Unsafe discovery');
});
