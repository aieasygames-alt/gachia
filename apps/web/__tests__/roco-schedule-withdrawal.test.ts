import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { LIVE_BANNERS, LIVE_CALENDAR_EVENTS, LIVE_GUIDES, LIVE_VERSION_UPDATES } from '@/lib/live-content';
import { getVersionSnapshot } from '@/lib/version-snapshots';
import { ROCO_EVENTS } from '@/lib/game-data/roco-events';

it('does not infer confirmed schedules from the wrong game source or date-dependent status', () => {
  expect(LIVE_CALENDAR_EVENTS.filter(row => row.gameId === 'roco')).toEqual([]);
  expect(ROCO_EVENTS.roco).toEqual([]);
  expect(ROCO_EVENTS['roco-cn']).toHaveLength(3);
  for (const entry of [...LIVE_BANNERS, ...LIVE_VERSION_UPDATES].filter(row => row.gameId === 'roco')) {
    expect(entry.status).toBe('watch');
    expect(entry.updatedAt).toBe('2026-12-02');
  }
  const live = [...LIVE_BANNERS, ...LIVE_VERSION_UPDATES, ...LIVE_GUIDES].filter(row => row.gameId === 'roco');
  expect(live).toHaveLength(3);
  for (const entry of live) {
    expect(entry.href).toBe('/roco/version');
    expect(entry.summary.en).toContain('ended November 16');
    expect(entry.summary.en).toContain('Coming soon');
  }
  const snapshot = getVersionSnapshot('roco')!;
  expect(snapshot.releaseDate).toBeUndefined();
  expect(snapshot.platformReleaseDates).toBeUndefined();
  expect(snapshot.sourceTier).toBe('official');
  expect(snapshot.summary.en).toContain('ended November 16');
  expect(snapshot.summary.en).toContain('Coming soon');
  expect(snapshot.sourceUrls).toContain('https://rocokingdom.com/news/detail/?id=m0e191qz5ax1h3ipb12ahve1');
  expect(snapshot.links.some(row => row.href.includes('cbt-registration-guide'))).toBe(true);
});

it('retains withdrawn schedule blocks for review instead of erasing history', () => {
  const proof = JSON.parse(readFileSync(new URL('../../../reports/content-integrity/s2-6-source-decisions-2026-10-24.json', import.meta.url), 'utf8'));
  expect(proof.rocoWithdrawals).toHaveLength(4);
  for (const entry of proof.rocoWithdrawals) {
    expect(entry.originalBlocks.length).toBeGreaterThan(0);
    expect(JSON.stringify(entry.originalBlocks)).toContain('2026-10-27');
  }
});
