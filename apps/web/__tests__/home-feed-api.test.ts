import { afterEach, describe, expect, it, vi } from 'vitest';
const state = vi.hoisted(() => ({ read: vi.fn(), write: vi.fn(), feed: vi.fn() }));
vi.mock('@/lib/home-feed-store', () => ({ readHomeFeedStore: state.read, writeHomeFeedStore: state.write }));
vi.mock('@/lib/home-feed', () => ({ getHomeFeed: state.feed }));
import { GET, PUT } from '../app/api/cms/home-feed/route';
import { mainReleaseHomeEntries } from '../lib/home-feed-adapters';
const request = (body: unknown, token = 'test-home-token') => new Request('https://gachia.com/api/cms/home-feed', { method: 'PUT',
 headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(body) });
afterEach(() => { vi.unstubAllEnvs(); vi.resetAllMocks(); });
describe('home summary publication API', () => {
 it('rejects unauthorized writes and private reads before touching data', async () => {
  vi.stubEnv('HOME_FEED_PUBLISH_TOKEN', 'test-home-token');
  expect((await PUT(request({}, 'wrong'))).status).toBe(401);
  expect((await GET(new Request('https://gachia.com/api/cms/home-feed?view=publication'))).status).toBe(401);
  expect(state.read).not.toHaveBeenCalled(); expect(state.write).not.toHaveBeenCalled();
 });
 it('accepts complete approved projections, rejects drafts and reports CAS conflicts', async () => {
  vi.stubEnv('HOME_FEED_PUBLISH_TOKEN', 'test-home-token');
  const doc = mainReleaseHomeEntries().find(row => row.gameId === 'wuwa')!;
  const body = { source: 'wuwa', baseRevision: 0, sourceRevision: 1, value: { schemaVersion: 1, gameId: 'wuwa', sourceRevision: 1, sourceVersion: 'reviewed-release', docs: [doc] } };
  expect((await PUT(request({ ...body, value: { ...body.value, docs: [{ ...doc, _status: 'draft' }] } }))).status).toBe(400);
  state.write.mockResolvedValue({ source: 'wuwa', revision: 1, source_revision: 1 });
  const response = await PUT(request(body)); expect(response.status).toBe(200); expect(response.headers.get('cache-control')).toBe('no-store');
  state.write.mockResolvedValue(null); expect((await PUT(request(body))).status).toBe(409);
 });
 it('rejects oversized streams before parsing or persistence', async () => {
  vi.stubEnv('HOME_FEED_PUBLISH_TOKEN', 'test-home-token');
  expect((await PUT(request({ text: 'x'.repeat(270000) }))).status).toBe(413);
  expect(state.write).not.toHaveBeenCalled();
 });
 it('rejects unapproved editorial targets and validates the locale', async () => {
  vi.stubEnv('HOME_FEED_PUBLISH_TOKEN', 'test-home-token'); state.feed.mockResolvedValue({ entries: [] });
  const response = await PUT(request({ source: '@settings', baseRevision: 0, sourceRevision: 1,
   value: { featured: [{ contentId: 'unpublished', locale: 'zh', reason: 'Recommendation', order: 1 }] } }));
  expect(response.status).toBe(422); expect(state.write).not.toHaveBeenCalled();
  expect((await GET(new Request('https://gachia.com/api/cms/home-feed?locale=fr'))).status).toBe(400);
 });
});
