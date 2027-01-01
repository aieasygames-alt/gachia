import type { SupportedLocale } from '@gachia/core';
import snapshot from './roco-profiles.snapshot.json';
import { isRocoUTCInstant } from './roco-events';

export type RocoJinieProfile = {
  id: 'sparka' | 'cerulla' | 'dimo' | 'meevy' | 'vargyr' | 'duckiji'; region: 'global'; nameEn: string; nameJa: string; elementEn: string; elementJa: string;
  height: string; weight: string; description: Record<SupportedLocale, string>;
  sourceEn: string; sourceJa: string; imageSource: string; checkedAt: string;
};
export type RocoProfilePublication = {
  schemaVersion: 1; gameId: 'roco'; checkedAt: string;
  records: { id: number; _status: 'published'; hold: false; structuredValue: RocoJinieProfile }[];
};
const object = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const keys = (v: Record<string, unknown>, names: string[]) => Object.keys(v).sort().join(',') === [...names].sort().join(',');
const text = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0 && v.length <= 2000;
const date = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && isRocoUTCInstant(v + 'T00:00:00Z');
const imageIndex = { sparka: 2, cerulla: 3, dimo: 0, meevy: 1, vargyr: 4, duckiji: 5 } as const;
export function parseRocoProfilePublication(value: unknown): RocoProfilePublication | null {
  if (!object(value) || !keys(value, ['schemaVersion', 'gameId', 'checkedAt', 'records']) || value.schemaVersion !== 1 || value.gameId !== 'roco'
    || !date(value.checkedAt) || !Array.isArray(value.records) || value.records.length > 6) return null;
  const ids = new Set<string>(), cmsIDs = new Set<number>();
  for (const record of value.records) {
    if (!object(record) || !keys(record, ['id', '_status', 'hold', 'structuredValue']) || !Number.isSafeInteger(record.id) || Number(record.id) <= 0
      || cmsIDs.has(Number(record.id)) || record._status !== 'published' || record.hold !== false || !object(record.structuredValue)) return null;
    const p = record.structuredValue;
    if (!keys(p, ['id', 'region', 'nameEn', 'nameJa', 'elementEn', 'elementJa', 'height', 'weight', 'description', 'sourceEn', 'sourceJa', 'imageSource', 'checkedAt'])
      || (p.id !== 'sparka' && p.id !== 'cerulla' && p.id !== 'dimo' && p.id !== 'meevy' && p.id !== 'vargyr' && p.id !== 'duckiji') || ids.has(p.id) || p.region !== 'global'
      || ![p.nameEn, p.nameJa, p.elementEn, p.elementJa, p.height, p.weight].every(text)
      || !object(p.description) || !keys(p.description, ['zh', 'en', 'ja']) || !Object.values(p.description).every(text)
      || p.sourceEn !== 'https://rocokingdom.com/#page3' || p.sourceJa !== 'https://rocokingdom.com/ja/#page3'
      || p.imageSource !== `https://rocokingdom.com/web/assets/images/home/page3/sprite-${imageIndex[p.id]}.png`
      || !date(p.checkedAt) || p.checkedAt > value.checkedAt) return null;
    ids.add(p.id);cmsIDs.add(Number(record.id));
  }
  return value as RocoProfilePublication;
}
export const ROCO_PROFILE_PUBLICATION = parseRocoProfilePublication(snapshot);
export function getRocoJinieProfile(id: string) {
  return ROCO_PROFILE_PUBLICATION?.records.find(record => record.structuredValue.id === id)?.structuredValue ?? null;
}
