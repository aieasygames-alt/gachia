import { describe, expect, it } from 'vitest';
import {
  VERSION_SNAPSHOTS,
  VERSION_SNAPSHOT_UPDATED_AT,
  getVersionSnapshot,
  localizeVersionText,
} from '@/lib/version-snapshots';
import { getZzzGuideById, getZzzGuideContent } from '@gachia/data/games/zzz/guides';
import { getEndfieldGuideById, getEndfieldGuideContent } from '@gachia/data/games/endfield/guides';

const locales = ['zh', 'en', 'ja'] as const;
const priorityGames = ['zzz', 'wuwa', 'starrail', 'endfield', 'aniimo', 'sea', 'roco', 'roco-cn', 'ananta', 'skjh'] as const;

describe('version snapshots', () => {
  it('renders the English body when the ZZZ Japanese translation is empty', () => {
    const guide = getZzzGuideById('v3-4-version-guide')!;
    expect(guide.contentEn).toContain('top-up');
    expect(getZzzGuideContent(guide, 'ja')).toBe(guide.contentEn);
    expect(getZzzGuideContent({ ...guide, contentJa: '  ' }, 'ja')).toBe(guide.contentEn);
    expect(getZzzGuideContent({ ...guide, contentJa: '日本語の本文' }, 'ja')).toBe('日本語の本文');
    expect(getZzzGuideContent(guide, 'zh')).toBe(guide.content);
  });
  it('covers priority version hubs', () => {
    for (const gameId of priorityGames) {
      expect(getVersionSnapshot(gameId)).toBeDefined();
    }
  });

  it('uses the live CN v3.4 release instead of the archived v3.3 source', () => {
    expect(getVersionSnapshot('zzz')).toMatchObject({
      currentVersion: 'CN 3.4.0',
      status: 'live',
      releaseDate: '2026-12-02',
      lastUpdatedAt: '2026-12-03',
    });
  });

  it('uses the 2026-10-09 snapshot batch', () => {
    expect(VERSION_SNAPSHOT_UPDATED_AT).toBe('2026-10-09');
    expect(getVersionSnapshot('genshin')).toBeUndefined();
    expect(getVersionSnapshot('starrail')).toMatchObject({ currentVersion: '4.7 此刻，将群星付之一笑', releaseDate: '2026-11-11', lastUpdatedAt: '2026-11-24' });
    expect(getVersionSnapshot('endfield')?.currentVersion).toBe('CN 穿越甚大蘑境与你相逢');
    expect(getVersionSnapshot('aniimo')?.currentVersion).toBe('S1 逐风启程');
    expect(getVersionSnapshot('roco')?.currentVersion).toBe('Quack Quack Test ended / release date TBA');
    expect(getVersionSnapshot('roco')?.sourceTier).toBe('official');
    expect(getVersionSnapshot('roco-cn')?.currentVersion).toBe('post-launch codes / encyclopedia');
    expect(getVersionSnapshot('sea')?.currentVersion).toBe('early 2027 / December beta watch');
  });

  it('keeps the new ZZZ hub current while retaining the v3.3 historical URL', () => {
    const previewGuide = getZzzGuideById('v3-3-special-program-prep-guide');
    const bannerGuide = getZzzGuideById('banner-schedule-guide');
    const steamGuide = getZzzGuideById('steam-3-0-start-guide');

    expect(previewGuide?.currentVersion).toContain('archive');
    expect(previewGuide?.content).toContain('/zh/zzz/guides/v3-4-version-guide');
    expect(getZzzGuideById('v3-4-version-guide')?.content).toContain('2027年2月24日05:59');
    expect(getVersionSnapshot('zzz')?.links[0]?.href).toBe('/zzz/guides/v3-4-version-guide');
    expect(bannerGuide?.updatedAt).toBe('2026-12-03');
    expect(steamGuide?.updatedAt).toBe('2026-12-03');
  });

  it('keeps the Endfield post-test route official-only for future access', () => {
    const postTestGuide = getEndfieldGuideById('pioneer-test-post-test-route');

    expect(postTestGuide?.updatedAt).toBe('2026-10-18');
    expect(postTestGuide?.currentVersion).toContain('Pioneer Test archive');
    expect(postTestGuide?.content).toContain('/endfield/guides/danqingdu-cn-update-guide');
    expect(postTestGuide?.summary).toContain('Pioneer Test 招募结束后');
  });

  it('separates the Endfield ended challenge from its remaining exchange period', () => {
    for (const id of ['crisis-contract-guide']) {
      const guide = getEndfieldGuideById(id);

      expect(guide?.updatedAt).toBe('2026-11-28');
      expect(guide?.currentVersion).toBe('国服浸蓝作战结束与兑换期');
      expect(getEndfieldGuideContent(guide!, 'zh')).toContain('兑换期不等于挑战仍开放');
      expect(getEndfieldGuideContent(guide!, 'en')).toContain('2026/12/02 04:00');
    }
  });

  it('keeps the highest-priority launch times explicit', () => {
    expect(getVersionSnapshot('aniimo')?.summary.zh).toContain('S1');
    expect(getVersionSnapshot('aniimo')?.summary.zh).toContain('全平台上线');
    expect(getVersionSnapshot('aniimo')?.platformReleaseDates).toEqual([
      { platform: 'PC / console / cloud', date: '2026-09-16' },
      { platform: 'iOS / Android', date: '2026-09-23' },
    ]);
  });

  it('has localized copy, dates, and actionable links', () => {
    for (const snapshot of Object.values(VERSION_SNAPSHOTS)) {
      expect(snapshot).toBeDefined();
      if (!snapshot) continue;

      if (snapshot.releaseDate) expect(Date.parse(`${snapshot.releaseDate}T00:00:00Z`)).not.toBeNaN();
      else expect(snapshot.gameId).toBe('roco');
      expect(Date.parse(`${snapshot.lastUpdatedAt}T00:00:00Z`)).not.toBeNaN();
      expect(['official', 'mixed', 'third_party_watch', 'needs_verification']).toContain(snapshot.sourceTier);
      expect(snapshot.whatChanged.length).toBeGreaterThan(0);
      expect(snapshot.firstSteps.length).toBeGreaterThan(0);
      expect(snapshot.links.length).toBeGreaterThanOrEqual(3);

      if (snapshot.platformReleaseDates) {
        const platforms = new Set<string>();
        let previousDate = '';

        for (const platformRelease of snapshot.platformReleaseDates) {
          expect(platformRelease.platform.trim()).not.toBe('');
          expect(platforms.has(platformRelease.platform)).toBe(false);
          platforms.add(platformRelease.platform);
          expect(Date.parse(`${platformRelease.date}T00:00:00Z`)).not.toBeNaN();
          expect(platformRelease.time ?? '').not.toMatch(/[未待]/);
          expect(platformRelease.date >= previousDate).toBe(true);
          previousDate = platformRelease.date;
        }
      }

      const linkTypes = new Set(snapshot.links.map((link) => link.type));
      expect(linkTypes.has('codes')).toBe(true);
      expect(linkTypes.has('characters')).toBe(true);

      for (const locale of locales) {
        expect(localizeVersionText(snapshot.summary, locale).trim()).not.toBe('');
        for (const text of [...snapshot.whatChanged, ...snapshot.firstSteps]) {
          expect(localizeVersionText(text, locale).trim()).not.toBe('');
        }
        for (const link of snapshot.links) {
          expect(link.href).toMatch(/^\//);
          expect(localizeVersionText(link.label, locale).trim()).not.toBe('');
        }
      }
    }
  });
});
