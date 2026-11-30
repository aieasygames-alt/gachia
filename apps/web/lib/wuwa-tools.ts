import type { WuWaCharacter } from '@gachia/data/games/wuwa/types';
import type { SupportedLocale } from '@gachia/core';

export type WuWaTeam = [WuWaCharacter | null, WuWaCharacter | null, WuWaCharacter | null];

// Raw WuWa CRIT stats use percentage points (5 and 150), not fractions.
export function formatWuWaPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function wuwaPendingLabel(locale: SupportedLocale): string {
  return locale === 'zh' ? '资料待补' : locale === 'ja' ? 'データ確認中' : 'Data pending';
}

export function formatWuWaStat(value: number | undefined, locale: SupportedLocale, percent = false): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return wuwaPendingLabel(locale);
  return percent ? formatWuWaPercent(value) : String(value);
}

function teamIdentity(character: WuWaCharacter): string {
  // Elemental Rover records represent a single Resonator in a party.
  return character.id.startsWith('rover-') ? 'rover' : character.id;
}

export function canSelectWuWaCharacter(team: WuWaTeam, slot: number, character: WuWaCharacter): boolean {
  return Number.isInteger(slot) && slot >= 0 && slot < team.length
    && !team.some((member, index) => index !== slot && member !== null && teamIdentity(member) === teamIdentity(character));
}

export function selectWuWaCharacter(team: WuWaTeam, slot: number, character: WuWaCharacter): WuWaTeam {
  if (!canSelectWuWaCharacter(team, slot, character)) return team;
  const next: WuWaTeam = [...team];
  next[slot] = character;
  return next;
}
