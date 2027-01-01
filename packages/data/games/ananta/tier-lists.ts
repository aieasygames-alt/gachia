import type { TierList } from '@gachia/core';

const tierEntries: TierList['entries'] = [
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "captain"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "aileen"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "ringo"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "seymour"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "taffy"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "bansy"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "lykaia"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "dila"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "mechanika"
  },
  {
    "role": "unconfirmed",
    "tier": "unrated",
    "characterId": "alan"
  }
];

export const tierLists: TierList[] = [
  {
    gameId: 'ananta',
    category: 'overall',
    locale: 'zh',
    entries: tierEntries,
    updatedAt: '2026-11-30',
  },
  {
    gameId: 'ananta',
    category: 'overall',
    locale: 'en',
    entries: tierEntries,
    updatedAt: '2026-11-30',
  },
  {
    gameId: 'ananta',
    category: 'overall',
    locale: 'ja',
    entries: tierEntries,
    updatedAt: '2026-11-30',
  },
];
