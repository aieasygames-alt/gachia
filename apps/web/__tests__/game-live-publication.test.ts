import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import {
  parseLivePublication,
  type LivePublication,
  type LiveUpdate,
} from '@gachia/data/cms/live-updates';

const { prepare, bind, first, run } = vi.hoisted(() => ({
  prepare: vi.fn(),
  bind: vi.fn(),
  first: vi.fn(),
  run: vi.fn(),
}));
vi.mock('@/lib/db', () => ({ getD1: () => ({ prepare }) }));

import { GET, PUT } from '@/app/api/cms/live/[gameId]/route';
import { loadGameLiveUpdates } from '@/lib/game-live-publication';
import middleware from '@/middleware';

const sampleZzzVersion: LiveUpdate = {
  gameId: 'zzz',
  locale: 'zh',
  slug: 'cn-3-4-version',
  kind: 'version',
  title: '绝区零 3.4 版本状态',
  summary: '3.4 版本已上线，包含测试用核验边界。',
  region: '国服；其他区服请独立核验',
  checkedAt: '2026-12-03',
  currentVersion: 'CN 3.4.0',
  releaseDate: '2026-12-02',
  facts: [{ text: '测试事实条目。' }],
  boundary: '测试用边界说明。',
  sources: [{ url: 'https://zzz.mihoyo.com/news/167568' }],
};

const sampleZzzCode: LiveUpdate = {
  gameId: 'zzz',
  locale: 'en',
  slug: 'sample-code',
  kind: 'redeem-code',
  title: 'Sample ZZZ Redeem Code',
  summary: 'Sample code summary for unit testing.',
  region: 'Global',
  checkedAt: '2026-12-03',
  codeData: {
    code: 'ZZZTEST123',
    status: 'unverified',
    rewards: '60 Polychrome',
    expiresAt: '2027-01-10',
  },
  facts: [{ text: 'Unit test fixture fact.' }],
  boundary: 'Test only.',
  sources: [{ url: 'https://zenless.hoyoverse.com/en-us/news' }],
};

const samplePub: LivePublication = {
  schemaVersion: 1,
  gameId: 'zzz',
  revision: 100,
  docs: [sampleZzzVersion, sampleZzzCode],
};

describe('game-live-updates shared contract & API', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetAllMocks();
  });

  it('validates publications, empty withdrawals, and rejects invalid/draft/mismatched records', () => {
    expect(parseLivePublication('zzz', { schemaVersion: 1, gameId: 'zzz', revision: 1, docs: [] })).toEqual({
      schemaVersion: 1,
      gameId: 'zzz',
      revision: 1,
      docs: [],
    });
    expect(parseLivePublication('zzz', samplePub)?.docs).toHaveLength(2);
    expect(parseLivePublication('wuwa', samplePub)).toBeNull();
    expect(parseLivePublication('zzz', { ...samplePub, docs: [{ ...sampleZzzVersion, _status: 'draft' }] })).toBeNull();
    expect(parseLivePublication('zzz', { ...samplePub, docs: [sampleZzzVersion, sampleZzzVersion] })).toBeNull();
    expect(
      parseLivePublication('zzz', {
        ...samplePub,
        docs: [{ ...sampleZzzVersion, sources: [{ url: 'https://evil.example/news' }] }],
      }),
    ).toBeNull();
    expect(
      parseLivePublication('zzz', {
        ...samplePub,
        docs: [{ ...sampleZzzCode, codeData: undefined }],
      }),
    ).toBeNull();
    expect(
      parseLivePublication('zzz', {
        ...samplePub,
        docs: [{ ...sampleZzzVersion, checkedAt: '2026-02-30' }],
      }),
    ).toBeNull();
    expect(
      parseLivePublication('zzz', {
        ...samplePub,
        docs: [{ ...sampleZzzVersion, sources: [{ url: 'https://www.miyoushe.com/sr/article/12345' }] }],
      }),
    ).toBeNull();
    expect(
      parseLivePublication('zzz', {
        ...samplePub,
        docs: [{ ...sampleZzzVersion, sources: [{ url: 'https://www.miyoushe.com/zzz/article/12345' }] }],
      }),
    ).not.toBeNull();
  });

  it('returns 404 for unsupported games and 400 for invalid locales on GET', async () => {
    const badGame = await GET(new Request('https://gachia.com/api/cms/live/starrail'), {
      params: Promise.resolve({ gameId: 'starrail' }),
    });
    expect(badGame.status).toBe(404);
    expect(badGame.headers.get('cache-control')).toBe('no-store');

    const badLocale = await GET(new Request('https://gachia.com/api/cms/live/zzz?locale=fr'), {
      params: Promise.resolve({ gameId: 'zzz' }),
    });
    expect(badLocale.status).toBe(400);
    expect(prepare).not.toHaveBeenCalled();
  });

  it('returns uninitialized 200 when no row exists and filters by locale when published', async () => {
    first.mockResolvedValueOnce(null);
    bind.mockReturnValue({ first });
    prepare.mockReturnValue({ bind });

    const emptyRes = await GET(new Request('https://gachia.com/api/cms/live/wuwa?locale=zh'), {
      params: Promise.resolve({ gameId: 'wuwa' }),
    });
    expect(emptyRes.status).toBe(200);
    expect(await emptyRes.json()).toEqual({
      gameId: 'wuwa',
      revision: 0,
      initialized: false,
      docs: [],
      hasNextPage: false,
    });

    first.mockResolvedValueOnce({ payload: JSON.stringify(samplePub) });
    const pubRes = await GET(new Request('https://gachia.com/api/cms/live/zzz?locale=en'), {
      params: Promise.resolve({ gameId: 'zzz' }),
    });
    expect(pubRes.status).toBe(200);
    expect(pubRes.headers.get('cache-control')).toBe('no-store');
    expect(await pubRes.json()).toMatchObject({
      gameId: 'zzz',
      revision: 100,
      initialized: true,
      docs: [sampleZzzCode],
      hasNextPage: false,
    });
  });

  it('enforces auth, content-type, payload validation, byte limit, and revision conflict on PUT', async () => {
    const anon = await PUT(
      new Request('https://gachia.com/api/cms/live/zzz', { method: 'PUT', body: '{}' }),
      { params: Promise.resolve({ gameId: 'zzz' }) },
    );
    expect(anon.status).toBe(401);

    vi.stubEnv('ZZZ_PUBLISH_TOKEN', 'secret-token');
    const wrongType = await PUT(
      new Request('https://gachia.com/api/cms/live/zzz', {
        method: 'PUT',
        headers: { authorization: 'Bearer secret-token', 'content-type': 'text/plain' },
        body: '{}',
      }),
      { params: Promise.resolve({ gameId: 'zzz' }) },
    );
    expect(wrongType.status).toBe(415);

    const invalidDoc = await PUT(
      new Request('https://gachia.com/api/cms/live/zzz', {
        method: 'PUT',
        headers: { authorization: 'Bearer secret-token', 'content-type': 'application/json' },
        body: JSON.stringify({ ...samplePub, docs: [{ ...sampleZzzVersion, _status: 'draft' }] }),
      }),
      { params: Promise.resolve({ gameId: 'zzz' }) },
    );
    expect(invalidDoc.status).toBe(400);

    const tooLarge = await PUT(
      new Request('https://gachia.com/api/cms/live/zzz', {
        method: 'PUT',
        headers: { authorization: 'Bearer secret-token', 'content-type': 'application/json' },
        body: ' '.repeat(512 * 1024 + 1),
      }),
      { params: Promise.resolve({ gameId: 'zzz' }) },
    );
    expect(tooLarge.status).toBe(413);
    expect(prepare).not.toHaveBeenCalled();

    // 409 conflict when stored revision is newer
    bind.mockReturnValue({ run, first });
    run.mockResolvedValue({});
    first.mockResolvedValueOnce({ revision: 150, payload: '{}' });
    prepare.mockReturnValue({ bind });
    const conflict = await PUT(
      new Request('https://gachia.com/api/cms/live/zzz', {
        method: 'PUT',
        headers: { authorization: 'Bearer secret-token', 'content-type': 'application/json' },
        body: JSON.stringify(samplePub),
      }),
      { params: Promise.resolve({ gameId: 'zzz' }) },
    );
    expect(conflict.status).toBe(409);

    // 200 success when readback matches
    const normalizedPayload = JSON.stringify(parseLivePublication('zzz', samplePub));
    first.mockResolvedValueOnce({ revision: 100, payload: normalizedPayload });
    const ok = await PUT(
      new Request('https://gachia.com/api/cms/live/zzz', {
        method: 'PUT',
        headers: { authorization: 'Bearer secret-token', 'content-type': 'application/json' },
        body: JSON.stringify(samplePub),
      }),
      { params: Promise.resolve({ gameId: 'zzz' }) },
    );
    expect(ok.status).toBe(200);
    expect(await ok.json()).toEqual({ ok: true, gameId: 'zzz', revision: 100, count: 2 });
  });

  it('degrades gracefully when D1 throws or returns empty row', async () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    bind.mockReturnValue({ first });
    first.mockRejectedValueOnce(new Error('D1 table missing'));
    prepare.mockReturnValue({ bind });
    expect(await loadGameLiveUpdates('wuwa', 'zh')).toEqual({ source: 'none', updates: [] });

    first.mockResolvedValueOnce(null);
    expect(await loadGameLiveUpdates('zzz', 'zh')).toEqual({ source: 'none', updates: [] });
    errSpy.mockRestore();
  });

  it('disables caching on live game routes including wuwa redeem-codes', () => {
    expect(middleware(new NextRequest('https://gachia.com/zh/wuwa/redeem-codes')).headers.get('cache-control')).toBe('no-store');
    expect(middleware(new NextRequest('https://gachia.com/zh/zzz/version')).headers.get('cache-control')).toBe('no-store');
  });
});
