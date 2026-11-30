import type { TierListClientCharacter } from './game-data/tier-list-client-data';

export const WUWA_TIER_ORDER = ['SS', 'S+', 'S', 'A+', 'A', 'B', 'C', 'unranked'] as const;

export function filterWuWaTierCharacters(characters: TierListClientCharacter[], element: string, search: string) {
  const query = search.trim().toLowerCase();
  return characters.filter(char => (element === 'all' || char.element === element)
    && (!query || [char.id, char.name, char.nameEn, char.nameJa].some(value => value?.toLowerCase().includes(query))));
}

export function groupWuWaTierCharacters(characters: TierListClientCharacter[]) {
  const groups: Record<string, TierListClientCharacter[]> = {};
  for (const char of characters) {
    const tier = char.tierRank && WUWA_TIER_ORDER.includes(char.tierRank as typeof WUWA_TIER_ORDER[number]) ? char.tierRank : 'unranked';
    (groups[tier] ??= []).push(char);
  }
  return groups;
}
