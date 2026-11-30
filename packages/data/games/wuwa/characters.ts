import { IMAGE_BASE } from '../../image-base';
import type { SupportedLocale, Character } from '@gachia/core';
import type { WuWaCharacter } from './types';
import rawCharacters from './raw-characters.json';
import { localeStr } from './types';
import { wuwaCharacterMedia } from './character-media';
import { getWuWaProfile } from './profiles';

const allCharacters: WuWaCharacter[] = (rawCharacters as unknown as WuWaCharacter[]).map(character => {
  const profile = getWuWaProfile(character.id);
  return profile ? { ...character, ...profile.character, status: 'released', profileSource: profile.sourceReview } : character;
});

export const wuwaCharacters: WuWaCharacter[] = allCharacters.filter(
  (c) => c.status !== 'upcoming'
);

export function getWuWaCharacterName(char: WuWaCharacter, locale: SupportedLocale): string {
  if (locale === 'ja' && char.nameJa) return char.nameJa;
  return localeStr(char.name, char.nameEn || char.name, locale);
}

export function getWuWaCharacterDescription(char: WuWaCharacter, locale: SupportedLocale): string {
  return localeStr(char.description, char.descriptionEn || char.description, locale);
}

export function getWuWaCharacterImage(char: WuWaCharacter): string {
  if (char.foundationSource && wuwaCharacterMedia[char.id]) return wuwaCharacterMedia[char.id]!.path;
  // Additive foundations have no verified image until the media intake step.
  if (char.foundationSource && !char.image) return '';
  return `${IMAGE_BASE}/images/wuwa/characters/${char.id}.webp`;
}

export function getWuWaCharacterById(id: string): WuWaCharacter | undefined {
  return wuwaCharacters.find((c) => c.id === id);
}

export function getWuWaCharacterMaterials(char: WuWaCharacter) {
  return {
    ascension: char.ascensionMaterials ?? null,
    skill: char.skillMaterials ?? null,
  };
}

const statGrowth = (value: number | undefined): number[] =>
  typeof value === 'number' && Number.isFinite(value) ? [value] : [];

export function toWuWaCoreCharacter(char: WuWaCharacter): Character {
  const image = char.foundationSource ? getWuWaCharacterImage(char) : `/images/wuwa/characters/${char.id}.webp`;
  return {
  id: char.id,
  gameId: 'wuwa' as const,
  name: { zh: getWuWaCharacterName(char, 'zh'), en: getWuWaCharacterName(char, 'en'), ja: getWuWaCharacterName(char, 'ja') },
  rarity: char.rarity,
  element: char.element,
  weaponType: char.weaponType,
  description: { zh: getWuWaCharacterDescription(char, 'zh'), en: getWuWaCharacterDescription(char, 'en'), ja: getWuWaCharacterDescription(char, 'ja') },
  images: {
    icon: image,
    card: image,
    gachaSplash: image,
  },
  stats: {
    baseHp: statGrowth(char.stats?.hp),
    baseAtk: statGrowth(char.stats?.atk),
    baseDef: statGrowth(char.stats?.def),
  },
  materials: [],
  skills: [],
  releaseVersion: char.releaseVersion,
  };
}

export const characters: Character[] = wuwaCharacters.map(toWuWaCoreCharacter);
