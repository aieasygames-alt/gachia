import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { OFFICIAL_CONTENT_UPDATES, getOfficialContentUpdates } from '@gachia/data/official-content-updates';
import { getVersionSnapshot } from '@/lib/version-snapshots';
import { getEndfieldGuideById } from '@gachia/data/games/endfield/guides';

describe('October 18 source-backed content update', () => {
  it('keeps source check, publication, region and content boundaries explicit in every language', () => {
    expect(new Set(OFFICIAL_CONTENT_UPDATES.map((entry) => entry.id)).size).toBe(OFFICIAL_CONTENT_UPDATES.length);
    for (const entry of OFFICIAL_CONTENT_UPDATES) {
      expect(entry.checkedAt).toBe(entry.gameId === 'zzz' ? '2026-12-03' : entry.gameId === 'hi3' ? '2026-11-29' : entry.gameId === 'endfield' ? '2026-11-28' : entry.id === 'wuwa-cn-38-nov27' ? '2026-11-27' : '2026-10-18');
      if (entry.publishedAt) expect(entry.publishedAt <= entry.checkedAt).toBe(true);
      expect(entry.sources.length).toBeGreaterThan(0);
      for (const url of entry.sources) expect(new URL(url).protocol).toBe('https:');
      for (const locale of ['zh', 'en', 'ja'] as const) {
        for (const copy of [entry.region, entry.title, entry.boundary, ...entry.facts]) expect(copy[locale].trim()).not.toBe('');
      }
    }
  });

  it('separates the CN v9.2 full notices, Global v9.1 notice and historical archive', () => {
    const update = getOfficialContentUpdates('hi3')[0]!;
    expect(update.publishedAt).toBe('2026-11-26');
    expect(getVersionSnapshot('hi3')).toMatchObject({ dateKind: 'verified', releaseDate: '2026-11-29' });
    expect(getVersionSnapshot('hi3')?.currentVersion).toBe('CN 9.2 天外孑行 / Global 9.1');
    expect(update.boundary.zh).toContain('已核完整更新及活动正文');
    expect(update.facts[3]?.zh).toContain('12月10日');
    expect(update.sources).toContain('https://bh3.mihoyo.com/news/694/167433');
    expect(update.boundary.en).toContain('without inferring a UTC offset');
    expect(update.facts[1]?.en).toContain('December 4 at 12:00');
    expect(update.facts[1]?.en).toContain('December 24 at 04:00');
    expect(update.facts[1]?.en).toContain('ended November 19');
    expect(update.facts[2]?.en).toContain('remain a historical slice');
    expect(update.sources).toContain('https://honkaiimpact3.hoyoverse.com/global/en-us/news/166943');
  });

  it('preserves Endfield phased searches, server time and restricted compensation', () => {
    const entry = getOfficialContentUpdates('endfield')[0]!;
    expect(entry.facts[1]?.zh).toContain('12月16日12:00起');
    expect(entry.facts[1]?.zh).toContain('服务器时间');
    expect(entry.facts[2]?.zh).toContain('11月25日更新前建角');
    expect(entry.facts[2]?.zh).toContain('邮件下次版本维护失效');
    expect(getEndfieldGuideById('danqingdu-cn-update-guide')?.content).toContain('旧邮件期限已过，不承诺今天可领');
    expect(getVersionSnapshot('endfield')?.status).toBe('live');
  });

  it('does not turn previews, reference posts, missing timezones or planned fixes into live claims', () => {
    expect(getOfficialContentUpdates('aniimo')[0]?.facts[1]?.zh).toContain('未注明时区');
    expect(getOfficialContentUpdates('aniimo')[0]?.boundary.zh).toContain('不把');
    expect(getOfficialContentUpdates('zzz')[0]?.boundary.zh).toContain('国服3.4已开启');
    expect(getOfficialContentUpdates('nte')[0]?.boundary.zh).toContain('不能改写为已经修好');
    expect(getOfficialContentUpdates('wuwa')[0]?.boundary.zh).toContain('服务器时间');
    expect(getOfficialContentUpdates('wuwa')[0]?.facts[0]?.zh).toContain('12月3日09:59');
  });

  it('does not render an empty update panel for unaffected games', () => {
    expect(getOfficialContentUpdates('genshin')).toEqual([]);
    const component = readFileSync('components/wiki/official-updates.tsx', 'utf8');
    expect(component).toContain('if (!entries.length) return null');
    expect(component).toContain('dateTime={entry.checkedAt}');
    expect(component).toContain('dateTime={entry.publishedAt}');
    expect(component).toContain('href={url}');
  });

  it('keeps public JSON copies in parity with canonical guide data', () => {
    for (const game of ['hi3', 'endfield', 'aniimo', 'zzz', 'wuwa']) {
      const canonical = JSON.parse(readFileSync(`../../packages/data/games/${game}/raw-guides.json`, 'utf8'));
      const published = JSON.parse(readFileSync(`public/data/${game}/raw-guides.json`, 'utf8'));
      expect(published).toEqual(canonical);
    }
  });
});
