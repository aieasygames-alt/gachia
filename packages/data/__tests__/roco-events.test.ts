import { expect, it } from 'vitest';
import snapshot from '../cms/roco-events.snapshot.json';
import { parseRocoEventPublication, isRocoUTCInstant, getRocoGlobalEventStatus, formatRocoGlobalTime } from '../cms/roco-events';

it('reads only the published global event snapshot with official source pairs', () => {
  const parsed = parseRocoEventPublication(snapshot)!;
  expect(parsed.records).toHaveLength(1);
  expect(parsed.records[0]!.structuredValue.id).toBe('quack-quack-test-2026');
  expect(parsed.records[0]!.structuredValue.sources).toHaveLength(2);
  expect(parsed.checkedAt).toBe('2026-12-02');
});

it('rejects held/draft content, wrong scope, duplicate identities and unapproved source forms', () => {
  const edits = [
    (v: any) => { v.records[0]._status = 'draft'; },
    (v: any) => { v.records[0].hold = true; },
    (v: any) => { v.gameId = 'roco-cn'; },
    (v: any) => { v.records[0].structuredValue.region = 'cn'; },
    (v: any) => { v.records.push(structuredClone(v.records[0])); },
    (v: any) => { v.records[0].structuredValue.sources[0].url = 'https://rocokingdom.com.evil.test/news/detail/?id=snl4lsbqxsohduk3n4z8t170'; },
    (v: any) => { v.records[0].structuredValue.sources[0].urlJa = v.records[0].structuredValue.sources[0].url; },
    (v: any) => { v.records[0].structuredValue.title.en = ''; },
    (v: any) => { v.records[0].structuredValue.startAt = '2026-10-27'; },
    (v: any) => { v.records[0].structuredValue.endAt = v.records[0].structuredValue.startAt; },
    (v: any) => { v.records[0].structuredValue.checkedAt = '2026-12-03'; },
  ];
  for (const edit of edits) { const value = structuredClone(snapshot);edit(value);expect(parseRocoEventPublication(value)).toBeNull(); }
  expect(parseRocoEventPublication({ ...snapshot, records: [] })?.records).toEqual([]);
});

it('requires real exact UTC instants rather than local dates or normalized invalid days', () => {
  for (const value of ['2026-02-30T04:30:00Z', '2026-10-27T04:30:00+08:00', '2026-10-27', '2026-10-27T24:00:00Z', 'garbage']) expect(isRocoUTCInstant(value)).toBe(false);
  expect(isRocoUTCInstant('2026-10-27T04:30:00Z')).toBe(true);
});

it('starts at the announced instant and ends exactly at server closure', () => {
  const e = parseRocoEventPublication(snapshot)!.records[0]!.structuredValue;
  for (const [at, status] of [
    ['2026-10-27T04:29:59Z', 'upcoming'], ['2026-10-27T04:30:00Z', 'live'],
    ['2026-11-16T02:29:59Z', 'live'], ['2026-11-16T02:30:00Z', 'ended'],
    ['2026-12-02T00:00:00Z', 'ended'],
  ] as const) expect(getRocoGlobalEventStatus(e, new Date(at))).toBe(status);
  expect(() => getRocoGlobalEventStatus(e, new Date('invalid'))).toThrow();
});

it('formats Beijing, UTC and Tokyo clocks independently of the machine timezone', () => {
  const start = '2026-10-27T04:30:00Z', end = '2026-11-16T02:30:00Z';
  expect(formatRocoGlobalTime(start, 'zh')).toContain('12:30');
  expect(formatRocoGlobalTime(end, 'zh')).toContain('10:30');
  expect(formatRocoGlobalTime(start, 'ja')).toContain('13:30');
  expect(formatRocoGlobalTime(end, 'ja')).toContain('11:30');
  expect(formatRocoGlobalTime(start, 'en')).toContain('04:30');
  expect(() => formatRocoGlobalTime('2026-10-27', 'zh')).toThrow();
});
