import { describe, expect, it } from 'vitest';
import { wuwaCharacters } from '@gachia/data/games/wuwa/characters';
import { canSelectWuWaCharacter, formatWuWaPercent, selectWuWaCharacter, type WuWaTeam } from '@/lib/wuwa-tools';

const spectro = wuwaCharacters.find(c => c.id === 'rover-spectro')!;
const havoc = wuwaCharacters.find(c => c.id === 'rover-havoc')!;
const jianxin = wuwaCharacters.find(c => c.id === 'jianxin')!;
const jiyan = wuwaCharacters.find(c => c.id === 'jiyan')!;

describe('WuWa tool data units and party selection', () => {
  it.each([[5, '5.0%'], [150, '150.0%'], [0, '0.0%'], [24.36, '24.4%']] as const)('formats %s percentage points as %s', (value, expected) => {
    expect(formatWuWaPercent(value)).toBe(expected);
  });

  it.each([0, 1, 2])('keeps Rover forms exclusive while allowing replacement in slot %s', slot => {
    const team: WuWaTeam = [null, null, null];
    team[slot] = spectro;
    for (let other = 0; other < 3; other++) {
      expect(canSelectWuWaCharacter(team, other, havoc)).toBe(other === slot);
      expect(canSelectWuWaCharacter(team, other, spectro)).toBe(other === slot);
      const next = selectWuWaCharacter(team, other, havoc);
      if (other !== slot) expect(next).toBe(team);
      else expect(next[slot]).toBe(havoc);
    }
    expect(team[slot]).toBe(spectro);
  });

  it('fills all three slots with distinct Resonators without mutating previous state', () => {
    const team: WuWaTeam = [spectro, jianxin, null];
    const next = selectWuWaCharacter(team, 2, jiyan);
    expect(next).toEqual([spectro, jianxin, jiyan]);
    expect(team).toEqual([spectro, jianxin, null]);
  });

  it('rejects duplicate regular characters without moving the original member', () => {
    const team: WuWaTeam = [jianxin, havoc, null];
    expect(canSelectWuWaCharacter(team, 2, jianxin)).toBe(false);
    expect(selectWuWaCharacter(team, 2, jianxin)).toBe(team);
    expect(canSelectWuWaCharacter(team, 0, jianxin)).toBe(true);
  });

  it('replaces a member while preserving both other slots', () => {
    const team: WuWaTeam = [spectro, jianxin, jiyan];
    expect(selectWuWaCharacter(team, 0, havoc)).toEqual([havoc, jianxin, jiyan]);
  });

  it('allows Rover in another slot after removal, and in any cleared slot', () => {
    const removed: WuWaTeam = [null, jianxin, jiyan];
    expect(selectWuWaCharacter(removed, 0, havoc)).toEqual([havoc, jianxin, jiyan]);
    expect(selectWuWaCharacter([null, null, null], 2, spectro)).toEqual([null, null, spectro]);
  });

  it.each([-1, 3, 0.5])('rejects invalid slot %s without growing the party', slot => {
    const team: WuWaTeam = [null, null, null];
    expect(canSelectWuWaCharacter(team, slot, jiyan)).toBe(false);
    expect(selectWuWaCharacter(team, slot, jiyan)).toBe(team);
  });
});
