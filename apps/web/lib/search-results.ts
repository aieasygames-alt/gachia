import { publicGame, type PublicGameId } from '@gachia/core';
import type { SearchDataset } from './search-dataset';
import { isBlockedNoiseQuery } from './keyword-governance';

export type SearchItem = {
  id: string;
  gameId: PublicGameId;
  name: string;
  nameAlt: string;
  type: 'character' | 'weapon' | 'item' | 'artifact' | 'guide' | 'game';
  url: string;
};

const typeOrder = { game: 0, character: 1, weapon: 2, artifact: 3, item: 4, guide: 5 };
export const SEARCH_QUERY_LIMIT = 160;

export function buildSearchItems(datasets: Record<string, SearchDataset>): SearchItem[] {
  return Object.entries(datasets).flatMap(([game, dataset]) => {
    if (!publicGame(game)) return [];
    const gameId = game as PublicGameId;
    const artifactRoute = gameId === 'starrail' ? 'relics' : gameId === 'wuwa' ? 'echoes' : gameId === 'nte' ? 'disk-sets' : 'artifacts';
    const categories = [
      ['characters', 'character', 'characters'], ['weapons', 'weapon', 'weapons'],
      ['items', 'item', 'items'], ['artifacts', 'artifact', artifactRoute],
    ] as const;
    return [...categories.flatMap(([key, type, route]) => (dataset[key] ?? []).map((entry) => ({
      ...entry, id: `${gameId}-${type}-${entry.id}`, gameId, type,
      url: `/${gameId}/${route}/${encodeURIComponent(entry.id)}`,
    }))), ...(dataset.discovery ?? []).map(entry => ({ ...entry, id: `${gameId}-${entry.type}-${entry.id}`, gameId }))];
  });
}

export function searchItems(index: SearchItem[], query: string): SearchItem[] {
  if (query.length > SEARCH_QUERY_LIMIT || isBlockedNoiseQuery(query)) return [];
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return index.filter((item) => item.name.toLowerCase().includes(q) || item.nameAlt.toLowerCase().includes(q) || item.id.includes(q))
    .sort((a, b) => typeOrder[a.type] - typeOrder[b.type]).slice(0, 30);
}
