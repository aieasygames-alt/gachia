import type { SupportedLocale } from '@gachia/core';

export const ZZZ_ELEMENT_COLORS: Record<string, string> = {
  physical: '#9ca3af', fire: '#ef4444', ice: '#67e8f9',
  electric: '#8b5cf6', ether: '#a855f7',
  'auric-ink': '#d4a017', 'honed-edge': '#c0c0c0', wind: '#6ee7b7', lumen: '#ff92bc', 'genesis-flare': '#ff784b',
};

export const ZZZ_ELEMENT_NAMES: Record<string, Record<string, string>> = {
  physical: { zh: '物理', en: 'Physical', ja: '物理' },
  fire: { zh: '火', en: 'Fire', ja: '炎' },
  ice: { zh: '冰', en: 'Ice', ja: '氷' },
  electric: { zh: '电', en: 'Electric', ja: '電気' },
  ether: { zh: '以太', en: 'Ether', ja: 'エーテル' },
  'auric-ink': { zh: '玄墨', en: 'Auric Ink', ja: '墨韻' },
  'honed-edge': { zh: '凛刃', en: '凛刃 (CN)', ja: '凛刃（中国版）' },
  wind: { zh: '风', en: 'Wind', ja: '風' },
  'genesis-flare': { zh: '燎源', en: 'Genesis Flare', ja: '燎源' },
  lumen: { zh: '流明', en: '流明 (CN)', ja: '流明（中国版）' },
};

export const ZZZ_SPECIALTY_LABELS: Record<string, Record<string, string>> = {
  attack: { zh: '强攻', en: 'Attack', ja: '強攻' },
  stun: { zh: '击破', en: 'Stun', ja: '撃破' },
  anomaly: { zh: '异常', en: 'Anomaly', ja: '異常' },
  support: { zh: '支援', en: 'Support', ja: '支援' },
  defense: { zh: '防护', en: 'Defense', ja: '防護' },
  rupture: { zh: '命破', en: 'Rupture', ja: '突撃' },
  armorer: { zh: '锋御', en: 'Armorer', ja: '鋭御' },
  '锋御 (cn)': { zh: '锋御', en: 'Armorer', ja: '鋭御' },
};

export const ZZZ_ELEMENTS = Object.keys(ZZZ_ELEMENT_NAMES);

export function getZzzElementLabel(attribute: string, locale: SupportedLocale): string {
  return ZZZ_ELEMENT_NAMES[attribute]?.[locale] ?? attribute;
}

export function getZzzSpecialtyKey(specialty: string): string {
  const key = specialty.toLowerCase();
  return key === '锋御 (cn)' ? 'armorer' : key;
}

export function getZzzSpecialtyLabel(specialty: string, locale: SupportedLocale): string {
  return ZZZ_SPECIALTY_LABELS[getZzzSpecialtyKey(specialty)]?.[locale] ?? specialty;
}
