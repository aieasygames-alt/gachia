import test from 'node:test';
import assert from 'node:assert/strict';
import { draftInput, fromCMS, parseArticle, parseDocs, parseSync, isSourceURL } from '../src/content.ts';
import { renderPage } from '../src/render.ts';

const sample = () => ({ slug: 'launch-status', title: '上线信息', summary: '官网预约入口。', body: '第一段。\n\n第二段。', checkedAt: '2026-11-29', region: '中文官网', boundary: '开服钟点待核。', sources: [{ title: '官网', url: 'https://planet.hoyoverse.com/zh-cn/' }], _status: 'published', hold: false });
test('publication rejects drafts, holds, duplicate identity and other games', () => {
  assert.throws(() => parseArticle({ ...sample(), _status: 'draft' }));
  assert.throws(() => parseArticle({ ...sample(), hold: true }));
  assert.throws(() => parseDocs([sample(), sample()]));
  assert.throws(() => parseSync({ game: 'starrail', locale: 'zh', schemaVersion: 1, baseRevision: 0, docs: [] }));
  assert.throws(() => parseSync({ game: 'petit-planet', locale: 'en', schemaVersion: 1, baseRevision: 0, docs: [] }));
});
test('source URLs cannot smuggle a different origin or protocol', () => {
  for (const url of ['javascript:alert(1)', 'https://planet.hoyoverse.com.evil.com/zh-cn/', 'https://evil.com@planet.hoyoverse.com/zh-cn/', 'https://planet.hoyoverse.com/zh-cn/?next=evil', 'https://planet.hoyoverse.com:123/zh-cn/']) assert.equal(isSourceURL(url), false);
  assert.equal(isSourceURL(sample().sources[0].url), true);
});
test('reviewed announcement accepts only its exact official identity', () => {
  const url = 'https://planet.hoyoverse.com/zh-cn/news?detail=167105';
  assert.equal(isSourceURL(url), true);
  assert.equal(parseArticle({ ...sample(), sources: [{ title: '星球发射公告', url }] }).sources[0].url, url);
  for (const value of [url + '&next=evil', url + '&detail=167135', url + '#other',
    url.replace('167105', '167135'), url.replace('/news?', '/home?'), url.replace('hoyoverse.com', 'hoyoverse.com.evil.com')]) {
    assert.equal(isSourceURL(value), false);
  }
});
test('native CMS editorial records require their own game and provenance', () => {
  const i = draftInput(sample());
  const r = { game: 17, kind: 'guides', stableKey: 'petit-planet:zh:launch-status', legacyId: i.slug, legacyPath: '/zh/petit-planet/guides/launch-status', bodyFormat: 'plain', sourceRecord: { petitPlanetEditorial: 1, game: 'petit-planet', locale: 'zh', slug: i.slug }, title: { zh: i.title }, body: { zh: i.body }, reviewEvidence: i.meta, _status: 'published', hold: false };
  assert.deepEqual(fromCMS(r, 17), sample());
  assert.throws(() => fromCMS({ ...r, game: 15 }, 17));
  assert.throws(() => fromCMS({ ...r, stableKey: 'unified:old-identity' }, 17));
  assert.throws(() => fromCMS({ ...r, hold: true }, 17));
});
test('published text is escaped; withdrawal removes details and sitemap entries', async () => {
  const d = { ...sample(), title: '<script>alert(1)</script>', body: '<img src=x onerror=alert(1)>' };
  const p = { revision: 1, docs: [d], syncedAt: '2026-11-29T00:00:00Z' };
  const detail = await renderPage('/zh/petit-planet/guides/launch-status', p, 'https://gachia.com').text();
  assert.ok(detail.includes('&lt;script&gt;')); assert.ok(!detail.includes('<script>')); assert.ok(!detail.includes('<img src=x'));
  const withdrawn = { ...p, docs: [] };
  assert.equal(renderPage('/zh/petit-planet/guides/launch-status', withdrawn, 'https://gachia.com').status, 404);
  assert.ok(!(await renderPage('/sitemaps/petit-planet/index.xml', withdrawn, 'https://gachia.com').text()).includes('<url>'));
  assert.equal(renderPage('/en/petit-planet', p, 'https://gachia.com').status, 404);
});
