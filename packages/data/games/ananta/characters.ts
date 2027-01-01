import { IMAGE_BASE } from '../../image-base';
import type { SupportedLocale, Character } from '@gachia/core';
import type { AnantaCharacter } from './types';
import rawCharacters from './raw-characters.json';
import { localeStr } from './types';

const allCharacters: AnantaCharacter[] = rawCharacters as unknown as AnantaCharacter[];

export const anantaCharacters: AnantaCharacter[] = allCharacters.filter(
  (c) => isAnantaProfileReviewed(c) || (c.availableAtLaunch !== false && c.status !== 'upcoming')
);

// Reviewed profiles remain addressable without asserting identity or playable availability.
export function isAnantaProfileReviewed(char: AnantaCharacter): boolean {
  return isAnantaShowcased(char) || char.status === 'identity-unconfirmed';
}

export function isAnantaShowcased(char: AnantaCharacter): boolean {
  return char.status === 'showcased';
}

export function getAnantaCharacterName(char: AnantaCharacter, locale: SupportedLocale): string {
  if (char.status === 'identity-unconfirmed') return `${char.id} — ${locale === 'zh' ? '身份待核验' : locale === 'ja' ? '人物の対応は確認待ち' : 'Identity unconfirmed'}`;
  return localeStr(char.name, char.nameEn, locale, isAnantaShowcased(char) ? char.nameEn : char.nameJa);
}

export function getAnantaCharacterDescription(char: AnantaCharacter, locale: SupportedLocale): string {
  return localeStr(char.description, char.descriptionEn, locale);
}

export function getAnantaCharacterImage(char: AnantaCharacter): string {
  if (isAnantaProfileReviewed(char)) return '';
  return `${IMAGE_BASE}/images/ananta/characters/${char.id}.webp`;
}

export function getAnantaCharacterById(id: string): AnantaCharacter | undefined {
  return anantaCharacters.find((c) => c.id === id);
}

export function getAnantaCharacterTierReason(char: AnantaCharacter, locale: SupportedLocale): string {
  return localeStr(char.tierReasonZh, char.tierReason, locale);
}

export const characters: Character[] = anantaCharacters.filter(char => !isAnantaProfileReviewed(char)).map((char) => ({
  id: char.id,
  gameId: 'ananta' as const,
  name: { zh: char.name, en: char.nameEn, ja: char.nameJa ?? char.nameEn },
  rarity: char.rarity,
  element: char.element,
  weaponType: char.weaponType ?? char.roleEn,
  description: { zh: char.description, en: char.descriptionEn, ja: char.descriptionEn },
  images: {
    icon: `/images/ananta/characters/${char.id}.webp`,
    card: `/images/ananta/characters/${char.id}.webp`,
    gachaSplash: `/images/ananta/characters/${char.id}.webp`,
  },
  stats: { baseHp: [], baseAtk: [], baseDef: [] },
  materials: [],
  skills: mapSkills(char.skills),
  releaseVersion: '',
}));

function mapSkills(skills: AnantaCharacter['skills']): Character['skills'] {
  const result: Character['skills'] = [];
  if (skills.normalAttack) {
    result.push({
      id: 'normal-attack',
      name: { zh: skills.normalAttack.name, en: skills.normalAttack.nameEn, ja: skills.normalAttack.nameEn },
      description: { zh: skills.normalAttack.description, en: skills.normalAttack.descriptionEn, ja: skills.normalAttack.descriptionEn },
      type: 'normal',
    });
  }
  if (skills.skill) {
    result.push({
      id: 'skill',
      name: { zh: skills.skill.name, en: skills.skill.nameEn, ja: skills.skill.nameEn },
      description: { zh: skills.skill.description, en: skills.skill.descriptionEn, ja: skills.skill.descriptionEn },
      type: 'elemental',
    });
  }
  if (skills.ultimate) {
    result.push({
      id: 'ultimate',
      name: { zh: skills.ultimate.name, en: skills.ultimate.nameEn, ja: skills.ultimate.nameEn },
      description: { zh: skills.ultimate.description, en: skills.ultimate.descriptionEn, ja: skills.ultimate.descriptionEn },
      type: 'burst',
    });
  }
  if (skills.passive) {
    result.push({
      id: 'passive',
      name: { zh: skills.passive.name, en: skills.passive.nameEn, ja: skills.passive.nameEn },
      description: { zh: skills.passive.description, en: skills.passive.descriptionEn, ja: skills.passive.descriptionEn },
      type: 'passive',
    });
  }
  return result;
}
