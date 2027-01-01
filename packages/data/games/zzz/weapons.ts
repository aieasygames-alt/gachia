import type { SupportedLocale, Weapon } from '@gachia/core';
import type { ZzzWeapon } from './types';
import rawWeapons from './raw-weapons.json';
import { localeStr } from './types';
import { IMAGE_BASE } from '../../image-base';
import { ZZZ_EQUIPMENT_REVIEWS } from '../../cms/zzz-equipment';

export const zzzWeapons: ZzzWeapon[] = rawWeapons as unknown as ZzzWeapon[];

export function getZzzWeaponName(weapon: ZzzWeapon, locale: SupportedLocale): string {
  return localeStr(weapon.name, weapon.nameEn, locale, weapon.nameJa);
}

export function getZzzWeaponById(id: string): ZzzWeapon | undefined {
  return zzzWeapons.find((w) => w.id === id);
}

export function getZzzWeaponEffect(weapon: ZzzWeapon, locale: SupportedLocale): { name: string; description: string } {
  return {
    name: localeStr(weapon.effectName, weapon.effectNameEn, locale, weapon.effectNameJa),
    description: localeStr(weapon.effectDescription, weapon.effectDescriptionEn, locale, weapon.effectDescriptionJa),
  };
}

export function getZzzWeaponSource(weapon: ZzzWeapon, locale: SupportedLocale): string {
  return localeStr(weapon.howToObtainZh, weapon.howToObtainEn, locale, weapon.howToObtainJa);
}

export function getZzzWeaponBaseStat(weapon: ZzzWeapon, locale: SupportedLocale) {
  if (weapon.baseDef !== undefined) return { label: localeStr('基础防御力', 'Base DEF', locale, '基礎防御力'), value: weapon.baseDef };
  if (weapon.baseAtk !== undefined) return { label: localeStr('基础攻击力', 'Base ATK', locale, '基礎攻撃力'), value: weapon.baseAtk };
  throw new Error(`Missing base stat for ZZZ W-Engine ${weapon.id}`);
}

export function getZzzWeaponSubstat(weapon: ZzzWeapon, locale: SupportedLocale): string {
  return localeStr(weapon.substat, weapon.substatEn, locale, weapon.substatJa);
}

export const weapons: Weapon[] = zzzWeapons.map((w) => ({
  id: w.id,
  gameId: 'zzz' as const,
  name: { zh: w.name, en: w.nameEn, ja: w.nameJa ?? w.nameEn },
  rarity: w.rank === 'S' ? 5 : w.rank === 'A' ? 4 : 3,
  weaponType: w.specialtyEn,
  description: { zh: w.effectDescription, en: w.effectDescriptionEn, ja: w.effectDescriptionJa ?? w.effectDescriptionEn },
  images: { icon: ZZZ_EQUIPMENT_REVIEWS[w.id]?.image ?? `${IMAGE_BASE}/images/zzz/weapons/${w.id}.webp` },
  stats: { baseAtk: w.baseAtk === undefined ? [] : [w.baseAtk], ...(w.baseDef === undefined ? {} : { baseDef: [w.baseDef] }) },
  passive: {
    name: { zh: w.effectName, en: w.effectNameEn, ja: w.effectNameJa ?? w.effectNameEn },
    description: { zh: w.effectDescription, en: w.effectDescriptionEn, ja: w.effectDescriptionJa ?? w.effectDescriptionEn },
  },
  ascensionMaterials: [],
}));
