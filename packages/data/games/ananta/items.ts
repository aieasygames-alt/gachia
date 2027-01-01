import type { Item } from '@gachia/core';
import type { AnantaMaterial } from './types';
import rawMaterials from './raw-materials.json';
import { localeStr } from './types';
import type { SupportedLocale } from '@gachia/core';
import { IMAGE_BASE } from '../../image-base';

export const anantaMaterials: AnantaMaterial[] = rawMaterials as unknown as AnantaMaterial[];

export function isReviewedAnantaMaterial(material: AnantaMaterial): boolean {
  return material.type === 'identity-unconfirmed';
}

export function getAnantaMaterialReviewSource(material: AnantaMaterial, locale: SupportedLocale): string {
  return locale === 'zh'
    ? `旧“${material.source}”获取说法已撤下，仅保留为历史记录，不作为当前获取指南。该历史标签的官方对应、分类、星级与用途待核验，暂无可靠经验收益、合成配方或角色需求依据。保留原标签不代表官方已删除或从未公布该材料。`
    : `The old “${material.sourceEn}” acquisition claim has been withdrawn and is retained only as a historical record, not a current acquisition guide. The official identity, category, rarity and uses of this legacy label remain unconfirmed; EXP yields, crafting recipes and character requirements lack reliable evidence. Retaining the label does not prove that the material was removed or never announced.`;
}

export function getAnantaMaterialName(mat: AnantaMaterial, locale: SupportedLocale): string {
  return localeStr(mat.name, mat.nameEn, locale);
}

export function getAnantaMaterialById(id: string): AnantaMaterial | undefined {
  return anantaMaterials.find((m) => m.id === id);
}

export const items: Item[] = anantaMaterials.filter(m => !isReviewedAnantaMaterial(m)).map((m) => ({
  id: m.id,
  gameId: 'ananta' as const,
  name: { zh: m.name, en: m.nameEn, ja: m.nameEn },
  type: m.type,
  rarity: m.rarity,
  description: { zh: '', en: '', ja: '' },
  icon: `${IMAGE_BASE}/images/ananta/materials/${m.id}.webp`,
  sources: [{ zh: m.source, en: m.sourceEn, ja: m.sourceEn }],
}));
