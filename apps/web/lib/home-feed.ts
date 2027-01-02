import { getCloudflareContext } from '@opennextjs/cloudflare';
import type { SupportedLocale } from '@gachia/core';
import { selectHomeFeed, type HomeEntry, type HomeSettings } from '@gachia/core/home-feed';
import { LIVE_UPDATE_GAMES } from '@gachia/data/cms/live-updates';
import { getStarRailPublication } from './starrail-publication';
import { getGameLivePublication } from './game-live-publication';
import { readHomeFeedStore } from './home-feed-store';
import { gameLiveHomeEntries, mainReleaseHomeEntries, petitHomeEntries, starRailHomeEntries } from './home-feed-adapters';
import { ownerGuideHomeEntries } from './home-feed-adapters';
import { getGenshinPlatformContent } from './genshin-platform-content';
import { getNtePlatformContent } from './nte-platform-content';

async function readPetitHomeEntries() {
  const env = getCloudflareContext().env as { PETIT_PLANET_CONTENT?: Pick<Fetcher, 'fetch'> };
  if (!env.PETIT_PLANET_CONTENT) throw new Error('Petit Planet publication binding unavailable');
  const response = await env.PETIT_PLANET_CONTENT.fetch('https://gachia.com/api/cms/petit-planet', {
    signal: AbortSignal.timeout(3000), headers: { accept: 'application/json' },
  });
  if (!response.ok) throw new Error('Petit Planet publication unavailable');
  // Publication is capped by the owner; enforce a separate consumer bound too.
  const reader = response.body?.getReader();
  if (!reader) throw new Error('Missing publication body');
  const chunks: Uint8Array[] = []; let size = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    size += value.length; if (size > 256 * 1024) { await reader.cancel(); throw new Error('Publication exceeds budget'); }
    chunks.push(value);
  }
  const value = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if (!value.initialized || !Number.isSafeInteger(value.revision) || value.revision <= 0) throw new Error('Uninitialized publication');
  return { entries: petitHomeEntries(value), revision: value.revision as number };
}

export async function getHomeFeed(locale: SupportedLocale, additional?: HomeEntry[], now = new Date()) {
  let ownerEntries = additional;
  const ownerFailures: string[] = [];
  if (!ownerEntries) {
    const [genshin, nte] = await Promise.allSettled([getGenshinPlatformContent(), getNtePlatformContent()]);
    ownerEntries = [];
    if (genshin.status === 'fulfilled') ownerEntries.push(...ownerGuideHomeEntries('genshin', genshin.value));
    else ownerFailures.push('genshin');
    if (nte.status === 'fulfilled') ownerEntries.push(...ownerGuideHomeEntries('nte', nte.value));
    else ownerFailures.push('nte');
  }
  const [store, starrail, petit, ...liveResults] = await Promise.allSettled([
    readHomeFeedStore(),
    getStarRailPublication(),
    readPetitHomeEntries(),
    ...LIVE_UPDATE_GAMES.map(gameId => getGameLivePublication(gameId)),
  ]);
  const unavailable: string[] = [...ownerFailures];
  let entries = [...mainReleaseHomeEntries(), ...ownerEntries];
  let settings: HomeSettings = { featured: [] };
  const revisions: Record<string, number | string> = {};
  if (store.status === 'fulfilled') {
    settings = store.value.settings; revisions.settings = store.value.settingsRevision;
    for (const source of store.value.sources) {
      // Live owners are authoritative, including complete empty withdrawals.
      if (['starrail', 'petit-planet', 'genshin', 'nte'].includes(source.value.gameId)) continue;
      entries = entries.filter(row => row.gameId !== source.value.gameId);
      entries.push(...source.value.docs); revisions[source.value.gameId] = source.revision;
    }
  } else {
    // Never resurrect a previously withdrawn projection from a compiled fallback.
    entries = entries.filter(row => ['genshin', 'nte'].includes(row.gameId));
    unavailable.push('home-feed');
  }
  if (starrail.status === 'fulfilled' && starrail.value) {
    entries.push(...starRailHomeEntries(starrail.value)); revisions.starrail = starrail.value.revision;
  } else unavailable.push('starrail');
  if (petit.status === 'fulfilled') { entries.push(...petit.value.entries); revisions['petit-planet'] = petit.value.revision; }
  else unavailable.push('petit-planet');
  LIVE_UPDATE_GAMES.forEach((gameId, index) => {
    const result = liveResults[index];
    if (result?.status === 'fulfilled' && result.value) {
      revisions[gameId] = result.value.revision;
      if (result.value.docs.length > 0) {
        entries.push(...gameLiveHomeEntries(result.value));
      }
    }
  });
  return { ...selectHomeFeed(entries, settings, locale, now), title: settings.title?.[locale], revisions, unavailable };
}
