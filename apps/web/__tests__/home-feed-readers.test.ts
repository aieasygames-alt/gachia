import { afterEach, describe, expect, it, vi } from 'vitest';
const state = vi.hoisted(() => ({ store: vi.fn(), starrail: vi.fn(), context: vi.fn() }));
vi.mock('../lib/home-feed-store', () => ({ readHomeFeedStore: state.store }));
vi.mock('../lib/starrail-publication', () => ({ getStarRailPublication: state.starrail }));
vi.mock('@opennextjs/cloudflare', () => ({ getCloudflareContext: state.context }));
import { getHomeFeed } from '../lib/home-feed';
import { homeEntrySchema } from '@gachia/core/home-feed';

const now = new Date('2026-11-30T00:00:00Z');
const petit = () => ({ initialized: true, revision: 4, syncedAt: '2026-11-29T13:21:30Z', docs: [{
  slug: 'gameplay-overview', title: 'Approved gameplay overview', summary: 'Verified publication summary', body: 'Reviewed body text.',
  region: 'CN official', checkedAt: '2026-11-29', boundary: 'Test scope', sources: [{ title: 'Official', url: 'https://planet.hoyoverse.com/zh-cn/' }], _status: 'published', hold: false,
}] });
const configure = () => {
  const wuwa = homeEntrySchema.parse({ gameId: 'wuwa', owner: 'main', contentId: 'wuwa:guide:current', contentRevision: '1', locale: 'zh', availableLocales: ['zh'],
    region: 'CN', kind: 'version', title: 'WuWa reviewed 3.8', summary: 'Current approved release', canonicalPath: '/zh/wuwa/version',
    verifiedAt: '2026-11-27', status: 'current', isPublic: true, isIndexable: true, _status: 'published', hold: false });
  state.store.mockResolvedValue({ settings: { featured: [] }, settingsRevision: 1, sources: [{ revision: 1, value: { gameId: 'wuwa', docs: [wuwa] } }] });
  state.starrail.mockResolvedValue({ revision: 7, docs: [{ slug: 'planar-sphere-guide', locale: 'zh', kind: 'guide', gameId: 'starrail', title: 'Star Rail published guide', summary: 'Approved guide summary', region: 'CN', checkedAt: '2026-11-29', _status: 'published' }] });
  state.context.mockReturnValue({ env: { PETIT_PLANET_CONTENT: { fetch: async () => Response.json(petit()) } } });
};
afterEach(() => vi.resetAllMocks());
describe('three independent publication chains', () => {
  it('reads WuWa, Star Rail and Petit Planet and follows revisions without rebuilding Main', async () => {
    configure();
    const first = await getHomeFeed('zh', [], now);
    expect(first.entries.map(row => row.gameId)).toEqual(expect.arrayContaining(['wuwa', 'starrail', 'petit-planet']));
    expect(first.revisions.starrail).toBe(7); expect(first.revisions['petit-planet']).toBe(4);
    state.starrail.mockResolvedValue({ revision: 8, docs: [] });
    state.context.mockReturnValue({ env: { PETIT_PLANET_CONTENT: { fetch: async () => Response.json({ ...petit(), revision: 5, docs: [] }) } } });
    state.store.mockResolvedValue({ settings: { featured: [] }, settingsRevision: 2, sources: [{ revision: 2, value: { gameId: 'wuwa', docs: [] } }] });
    const second = await getHomeFeed('zh', [], now);
    expect(second.entries.filter(row => ['wuwa', 'starrail', 'petit-planet'].includes(row.gameId))).toEqual([]);
    expect(second.revisions.starrail).toBe(8);
  });
  it('does not resurrect withdrawn content on source failure or leak Chinese into English', async () => {
    configure();
    expect((await getHomeFeed('en', [], now)).entries.some(row => ['wuwa', 'starrail', 'petit-planet'].includes(row.gameId))).toBe(false);
    state.starrail.mockRejectedValue(new Error('offline'));
    state.context.mockImplementation(() => { throw new Error('offline'); });
    const feed = await getHomeFeed('zh', [], now);
    expect(feed.entries.some(row => row.gameId === 'wuwa')).toBe(true);
    expect(feed.entries.some(row => ['starrail', 'petit-planet'].includes(row.gameId))).toBe(false);
    expect(feed.unavailable).toEqual(expect.arrayContaining(['starrail', 'petit-planet']));
  });
});
