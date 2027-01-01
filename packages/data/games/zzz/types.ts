import type { SupportedLocale } from '@gachia/core';

// --- Skill Types ---

export interface ZzzSkillBase {
  name: string;
  nameEn: string;
  nameJa?: string;
  description: string;
  descriptionEn: string;
  descriptionJa?: string;
}

export interface ZzzActiveSkill extends ZzzSkillBase {
  cooldown?: string;
  cost?: string;
}

export interface ZzzSkillSet {
  normalAttack: ZzzSkillBase;
  dodge: ZzzSkillBase;
  assist: ZzzSkillBase;
  special: ZzzActiveSkill;
  ultimate: ZzzActiveSkill;
  chain: ZzzSkillBase;
  corePassive: ZzzSkillBase;
  additionalPassives?: ZzzSkillBase[];
}

// --- Character Types ---

export interface ZzzFaq {
  question: string;
  questionZh: string;
  questionJa?: string;
  answer: string;
  answerZh: string;
  answerJa?: string;
}

export interface ZzzTeamComp {
  name: string;
  nameEn: string;
  nameJa?: string;
  members: string[];
  description: string;
  descriptionEn: string;
  descriptionJa?: string;
}

export interface ZzzRecommendedBuild {
  bestWeapon: string;
  bestWeaponEn: string;
  alternativeWeapons: string[];
  bestDriveDisc: string;
  bestDriveDiscEn: string;
  mainStats: Record<string, string>;
  mainStatsEn: Record<string, string>;
  subStatPriority: string[];
  subStatPriorityEn: string[];
}

export interface ZzzCharacter {
  id: string;
  name: string;
  nameEn: string;
  nameJa?: string;
  attribute: string;
  attributeJa?: string;
  specialty: string;
  specialtyEn: string;
  specialtyJa?: string;
  rank: 'S' | 'A' | '独立';
  faction: string;
  factionEn: string;
  factionJa?: string;
  attackType: string;
  attackTypeEn: string;
  attackTypeJa?: string;
  description: string;
  descriptionEn: string;
  descriptionJa?: string;
  faq: ZzzFaq[];
  relatedCharacters: string[];
  tierRank: string;
  tierReason: string;
  tierReasonZh: string;
  tierReasonJa?: string;
  skills: ZzzSkillSet;
  recommendedBuild: ZzzRecommendedBuild;
  teamComps: ZzzTeamComp[];
  image: string;
  availableAtLaunch: boolean;
  acquisitionMethod: string;
  acquisitionMethodEn?: string;
  acquisitionMethodJa?: string;
  status: string;
  cvZh?: string;
  cvJp?: string;
  cvEn?: string;
  mindscapeCinema?: ZzzMindscapeCinema[];
}

export interface ZzzMindscapeCinema {
  level: number;
  name: string;
  nameEn: string;
  nameJa?: string;
  description: string;
  descriptionEn: string;
  descriptionJa?: string;
}

// --- Weapon Types (W-Engines) ---

export interface ZzzWeapon {
  id: string;
  name: string;
  nameEn: string;
  nameJa?: string;
  rank: 'S' | 'A' | 'B';
  specialty: string;
  specialtyEn: string;
  baseAtk?: number;
  baseDef?: number;
  substat: string;
  substatEn: string;
  substatJa?: string;
  substatValue: string;
  effectName: string;
  effectNameEn: string;
  effectNameJa?: string;
  effectDescription: string;
  effectDescriptionEn: string;
  effectDescriptionJa?: string;
  howToObtain: string;
  howToObtainZh: string;
  howToObtainEn: string;
  howToObtainJa?: string;
  signatureCharacter?: string;
  status: string;
}

// --- Material Types ---

export interface ZzzMaterial {
  id: string;
  name: string;
  nameEn: string;
  type: string;
  rarity: number;
  source: string;
  nameJa?: string;
  sourceEn?: string;
  sourceJa?: string;
  usage?: string;
  usageEn?: string;
  usageJa?: string;
  unlock?: string;
  unlockEn?: string;
  unlockJa?: string;
  reviewNote?: string;
  reviewNoteEn?: string;
  reviewNoteJa?: string;
  reviewScope?: 'name-acquisition-and-use';
  checkedAt?: string;
  currentVersion?: string;
  calculatorReview?: 'pending';
  communityCharacters?: string[];
  communitySource?: string;
  officialSources?: Record<SupportedLocale, string>;
  image?: string;
}

// --- Drive Disc Types ---

export interface ZzzDriveDisc {
  id: string;
  name: string;
  nameEn: string;
  nameJa?: string;
  category: string;
  element: string | null;
  pieces: number;
  setDescription2pc: string;
  setDescription2pcEn: string;
  setDescription2pcJa?: string;
  setDescription4pc: string;
  setDescription4pcEn: string;
  setDescription4pcJa?: string;
  howToObtain?: string;
  howToObtainEn?: string;
  howToObtainJa?: string;
  buildReview?: 'pending';
  bestFor: string[];
  characters: string[];
  image: string;
}

// --- Accessor Helpers ---

export function localeStr(zh: string, en: string, locale: SupportedLocale, ja?: string): string {
  if (locale === 'en') return en;
  if (locale === 'ja') return ja ?? en;
  return zh;
}
