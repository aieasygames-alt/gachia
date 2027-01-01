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
test('launch sources keep regional identities and exact query contracts', () => {
  for (const url of [
    'https://planet.hoyoverse.com/zh-cn/news?detail=167464',
    'https://planet.hoyoverse.com/zh-cn/news?detail=167465',
    'https://planet.mihoyo.com/news?tab=0&detail=167456',
  ]) {
    assert.equal(isSourceURL(url), true);
    for (const value of [url + '&next=evil', url + '&detail=167456', url + '#other', url.replace('https:', 'http:')]) {
      assert.equal(isSourceURL(value), false);
    }
  }
  for (const url of [
    'https://planet.mihoyo.com/news?detail=167456',
    'https://planet.mihoyo.com/news?detail=167456&tab=0',
    'https://planet.mihoyo.com/news?tab=0&detail=167464',
    'https://planet.hoyoverse.com/zh-cn/news?detail=167456',
    'https://planet.hoyoverse.com/zh-cn/news?detail=167466',
  ]) assert.equal(isSourceURL(url), false);
});
test('launch reward sources accept six reviewed announcements and reject query or region variants', () => {
  for (const url of [
    'https://planet.mihoyo.com/news?tab=0&detail=167631',
    'https://planet.hoyoverse.com/zh-cn/news?detail=167634',
    'https://planet.mihoyo.com/news?tab=0&detail=167605',
    'https://planet.hoyoverse.com/zh-cn/news?detail=167612',
    'https://planet.mihoyo.com/news?tab=0&detail=167604',
    'https://planet.hoyoverse.com/zh-cn/news?detail=167611',
  ]) {
    assert.equal(isSourceURL(url), true);
    assert.equal(parseArticle({ ...sample(), sources: [{ title: '公测活动', url }] }).sources[0].url, url);
    for (const variant of [url + '&next=evil', url + '&detail=167631', url + '#other', url.replace('https:', 'http:'),
      url.includes('mihoyo.com') ? url.replace('?tab=0&detail=', '?detail=') + '&tab=0' : url.replace('/zh-cn/', '/en-us/'),
      url.includes('mihoyo.com') ? url.replace('https://planet.mihoyo.com/news?tab=0', 'https://planet.hoyoverse.com/zh-cn/news?tab=0') : url.replace('https://planet.hoyoverse.com/zh-cn/', 'https://planet.mihoyo.com/'),
    ]) assert.equal(isSourceURL(variant), false);
  }
});
test('outfit and dye sources preserve exact announcement and probability panel identities', () => {
  for (const url of [
    'https://planet.mihoyo.com/news?detail=167610',
    'https://planet.hoyoverse.com/zh-cn/news?detail=167618',
    'https://planet.mihoyo.com/news?gacha=1',
    'https://planet.mihoyo.com/news?detail=167437',
  ]) {
    assert.equal(isSourceURL(url), true);
    assert.equal(parseArticle({ ...sample(), sources: [{ title: '服饰与染色规则', url }] }).sources[0].url, url);
    for (const variant of [url + '&tab=0', url + '&detail=167610', url + '#other', url.replace('https:', 'http:')]) {
      assert.equal(isSourceURL(variant), false);
    }
  }
  for (const url of [
    'https://planet.mihoyo.com/news?gacha=2',
    'https://planet.mihoyo.com/news?gacha=01',
    'https://planet.mihoyo.com/news?gacha=1&gacha=1',
    'https://planet.hoyoverse.com/zh-cn/news?gacha=1',
    'https://planet.hoyoverse.com/zh-cn/news?detail=167437',
    'https://planet.mihoyo.com/news?tab=0&detail=167610',
    'https://planet.mihoyo.com/news?tab=0&detail=167437',
    'https://planet.hoyoverse.com/en-us/news?detail=167618',
  ]) assert.equal(isSourceURL(url), false);
});
test('native CMS editorial records require their own game and provenance', () => {
  const i = draftInput(sample());
  const r = { game: 17, kind: 'guides', stableKey: 'petit-planet:zh:launch-status', legacyId: i.slug, legacyPath: '/zh/petit-planet/guides/launch-status', bodyFormat: 'plain', sourceRecord: { petitPlanetEditorial: 1, game: 'petit-planet', locale: 'zh', slug: i.slug }, title: { zh: i.title }, body: { zh: i.body }, reviewEvidence: i.meta, _status: 'published', hold: false };
  assert.deepEqual(fromCMS(r, 17), sample());
  assert.throws(() => fromCMS({ ...r, game: 15 }, 17));
  assert.throws(() => fromCMS({ ...r, stableKey: 'unified:old-identity' }, 17));
  assert.throws(() => fromCMS({ ...r, hold: true }, 17));
});
test('reviewed player sources accept only the reviewed video and forum article', () => {
  for (const url of [
    'https://www.youtube.com/watch?v=Ep-YIyqcyuY',
    'https://forum.gamer.com.tw/C.php?bsn=83741&snA=108&tnum=1',
  ]) {
    assert.equal(isSourceURL(url), true);
    assert.equal(parseArticle({ ...sample(), sources: [{ title: '第三方玩家记录', url }] }).sources[0].url, url);
    for (const variant of [url + '&next=evil', url + '#other', url.replace('https:', 'http:'),
      url.replace('.com/', '.com.evil.com/'), url.replace('.tw/', '.tw.evil.com/'),
      url.replace('https://', 'https://user@')]) {
      if (variant !== url) assert.equal(isSourceURL(variant), false);
    }
  }
  for (const url of [
    'https://www.youtube.com/watch?v=Ep-YIyqcyuY&v=Ep-YIyqcyuY',
    'https://www.youtube.com/watch?v=Ep-YIyqcyuY&t=126s',
    'https://www.youtube.com/watch?v=_9kNWaNk3pA',
    'https://www.youtube.com/',
    'https://forum.gamer.com.tw/C.php?bsn=83741&snA=108&tnum=1&snA=109',
    'https://forum.gamer.com.tw/C.php?snA=108&bsn=83741&tnum=1',
    'https://forum.gamer.com.tw/C.php?bsn=83741&snA=109&tnum=1',
    'https://forum.gamer.com.tw/',
  ]) assert.equal(isSourceURL(url), false);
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
test('home shortcuts follow the published collection and disappear on withdrawal', async () => {
  const docs = [sample(), { ...sample(), slug: 'system-requirements' }, { ...sample(), slug: 'account-server-guide' }, { ...sample(), slug: 'launch-rewards' }];
  const p = { revision: 1, docs, syncedAt: '2026-12-03T00:00:00Z' };
  const home = await renderPage('/zh/petit-planet', p, 'https://gachia.com').text();
  assert.ok(home.includes('公测指南与新手攻略'));
  assert.ok(home.includes('href="/zh/petit-planet/guides/system-requirements"'));
  assert.ok(home.includes('href="/zh/petit-planet/guides/account-server-guide"'));
  assert.ok(home.includes('href="/zh/petit-planet/guides/launch-rewards"'));
  assert.ok(!home.includes('href="/zh/petit-planet/guides/beginner-first-day"'));
  const firstDay = { ...sample(), slug: 'beginner-first-day', title: '首日任务推进攻略' };
  const added = await renderPage('/zh/petit-planet', { ...p, docs: [...docs, firstDay] }, 'https://gachia.com').text();
  assert.ok(added.includes('href="/zh/petit-planet/guides/beginner-first-day"'));
  const withdrawn = { ...p, docs: [sample()] };
  const after = await renderPage('/zh/petit-planet', withdrawn, 'https://gachia.com').text();
  assert.ok(!after.includes('href="/zh/petit-planet/guides/system-requirements"'));
  assert.ok(!after.includes('href="/zh/petit-planet/guides/account-server-guide"'));
  assert.ok(!after.includes('href="/zh/petit-planet/guides/launch-rewards"'));
});
