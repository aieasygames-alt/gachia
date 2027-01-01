import { describe, expect, it } from 'vitest';
import { ZZZ_EVENTS, ZZZ_EVENT_UPDATED_AT } from '@/lib/game-data/zzz-events';

describe('ZZZ event board', () => {
  it('routes current CN version status to the reviewed guide', () => {
    const programWatch = ZZZ_EVENTS.find((event) => event.id === 'version-watch');

    expect(ZZZ_EVENT_UPDATED_AT).toBe('2026-12-03');
    expect(programWatch).toMatchObject({
      status: 'action',
      href: '/zzz/guides/v3-4-version-guide',
    });
    expect(programWatch?.title.zh).toContain('3.4长日终尽');
    expect(programWatch?.summary.en).toContain('CN v3.4 is live');
  });

  it('does not present expired v3.4 livestream codes as claimable', () => {
    const codeCheck = ZZZ_EVENTS.find((event) => event.id === 'code-check');

    expect(codeCheck?.summary.zh).toContain('不输入未核验字符串');
    expect(codeCheck?.summary.zh).toContain('11月22日23:59:59');
    expect(codeCheck?.summary.en).toContain('expired');
    expect(codeCheck?.summary.en).toContain('do not enter unverified strings');
  });
});
