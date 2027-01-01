import type { SupportedLocale } from '@gachia/core';
import snapshot from './roco-community.snapshot.json';
import { isRocoUTCInstant } from './roco-events';

type Localized = Record<SupportedLocale, string>;
export type RocoCommunityProfile = {
  id: 'sparka' | 'cerulla' | 'meevy' | 'dimo' | 'vargyr' | 'duckiji'; scope: 'cn-reference'; version: string; checkedAt: string;
  source: string; sourceRevision: number; translatedSource: string; rankingSource: string;
  versionNote: Localized; trait: Localized; acquisition: Localized; evolution: Localized;
  assessment: Localized; ranking: Localized;
  skills: { level: number; nameEn: string; nameZh: string; power: number | null; energy: number; effect: Localized }[];
};
export type RocoCommunityPublication = {
  schemaVersion: 1; gameId: 'roco'; checkedAt: string;
  records: { id: number; _status: 'published'; hold: false; structuredValue: RocoCommunityProfile }[];
};
const object = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const keys = (v: Record<string, unknown>, names: string[]) => Object.keys(v).sort().join(',') === [...names].sort().join(',');
const text = (v: unknown): v is string => typeof v === 'string' && Boolean(v.trim()) && v.length <= 2000;
const date = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && isRocoUTCInstant(v + 'T00:00:00Z');
const localized = (v: unknown) => object(v) && keys(v, ['zh', 'en', 'ja']) && Object.values(v).every(text);
// Acquisition includes separately maintained learning notes. Keep the existing
// Payload leaf contract while bounding both the whole field and each note.
const acquisitionNotes = (v: unknown) => object(v) && keys(v, ['zh', 'en', 'ja']) && Object.values(v).every(value => {
  if (typeof value !== 'string' || value.length > 16000) return false;
  const paragraphs = value.split(/\n\s*\n/);
  return paragraphs.length <= 64 && paragraphs.every(text);
});
const integer = (v: unknown): v is number => typeof v === 'number' && Number.isSafeInteger(v) && v >= 0 && v <= 1000000000;
const sources = {
  vargyr: { source: 'https://wiki.biligame.com/nrc/恶魔狼', translatedSource: 'https://rocokingdomworld.org/pokedex/emolang/' },
  duckiji: { source: 'https://wiki.biligame.com/nrc/鸭吉吉（蓬松的样子）', translatedSource: 'https://rocokingdomworld.org/pokedex/yajiji-pengsongdeyangzi/' },
  sparka: { source: 'https://wiki.biligame.com/nrc/火花', translatedSource: 'https://rocokingdomworld.org/pokedex/huohua/' },
  cerulla: { source: 'https://wiki.biligame.com/nrc/水蓝蓝', translatedSource: 'https://rocokingdomworld.org/pokedex/shuilanlan/' },
  meevy: { source: 'https://wiki.biligame.com/nrc/喵喵', translatedSource: 'https://rocokingdomworld.org/pokedex/miaomiao/' },
  dimo: { source: 'https://wiki.biligame.com/nrc/迪莫', translatedSource: 'https://rocokingdomworld.org/pokedex/dimo/' },
};
export function parseRocoCommunityPublication(value: unknown): RocoCommunityPublication | null {
  if (!object(value) || !keys(value, ['schemaVersion', 'gameId', 'checkedAt', 'records']) || value.schemaVersion !== 1
    || value.gameId !== 'roco' || !date(value.checkedAt) || !Array.isArray(value.records) || value.records.length > 6) return null;
  const ids = new Set<string>(), cmsIds = new Set<number>();
  for (const row of value.records) {
    if (!object(row) || !keys(row, ['id', '_status', 'hold', 'structuredValue']) || !integer(row.id) || row.id === 0
      || cmsIds.has(Number(row.id)) || row._status !== 'published' || row.hold !== false || !object(row.structuredValue)) return null;
    const p = row.structuredValue;
    if (!keys(p, ['id', 'scope', 'version', 'checkedAt', 'source', 'sourceRevision', 'translatedSource', 'rankingSource', 'versionNote', 'trait', 'acquisition', 'evolution', 'assessment', 'ranking', 'skills'])
      || (p.id !== 'sparka' && p.id !== 'cerulla' && p.id !== 'meevy' && p.id !== 'dimo' && p.id !== 'vargyr' && p.id !== 'duckiji') || ids.has(p.id) || p.scope !== 'cn-reference' || !text(p.version)
      || !date(p.checkedAt) || p.checkedAt > value.checkedAt || p.source !== sources[p.id].source
      || p.translatedSource !== sources[p.id].translatedSource || p.rankingSource !== 'https://rocokingdomworld.org/tier-list'
      || !integer(p.sourceRevision) || p.sourceRevision === 0
      || ![p.versionNote, p.trait, p.evolution, p.assessment, p.ranking].every(localized) || !acquisitionNotes(p.acquisition)
      || !Array.isArray(p.skills) || !p.skills.length || p.skills.length > 10) return null;
    const names = new Set<string>();
    for (const skill of p.skills) {
      if (!object(skill) || !keys(skill, ['level', 'nameEn', 'nameZh', 'power', 'energy', 'effect'])
        || !integer(skill.level) || skill.level > 100 || !integer(skill.energy) || skill.energy > 100 || !(skill.power === null || (integer(skill.power) && skill.power <= 10000))
        || !text(skill.nameEn) || !text(skill.nameZh) || names.has(skill.nameEn) || !localized(skill.effect)) return null;
      names.add(skill.nameEn);
    }
    ids.add(p.id);cmsIds.add(Number(row.id));
  }
  return value as RocoCommunityPublication;
}
export const ROCO_COMMUNITY_PUBLICATION = parseRocoCommunityPublication(snapshot);
export function getRocoCommunityProfile(id: string) {
  return ROCO_COMMUNITY_PUBLICATION?.records.find(row => row.structuredValue.id === id)?.structuredValue ?? null;
}
