import type { StarRailUpdate } from '@gachia/data/cms/starrail-updates';
import { isRocoPublicPageUnderReview } from '@/lib/roco-public-review';
import { publicGames } from '@gachia/core';
import { STARRAIL_CMS_MATERIALS } from '@gachia/data/cms/starrail-materials';
import { STARRAIL_CMS_EQUIPMENT } from '@gachia/data/cms/starrail-equipment';
import { STARRAIL_CMS_CHARACTERS } from '@gachia/data/cms/starrail-character';
import { STARRAIL_CMS_GUIDES } from '@gachia/data/cms/starrail-guides';
import { wuwaCharacters } from '@gachia/data/games/wuwa/characters';
import { loadStarRailUpdates } from '@/lib/starrail-publication';
import { findPublishedStarRailEntry, isLocalizedWuwaFoundation } from '@/lib/content-indexability';
import { feedLocale } from '@/lib/home-feed-adapters';
import { getHomeFeed } from '@/lib/home-feed';

export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
  const lang = feedLocale(new URL(request.url).searchParams.get('locale') ?? 'zh');
  const headers = { 'cache-control': 'no-store' };
  if (!lang) return Response.json({ error: 'Invalid locale' }, { status: 400, headers });
  const feed = await getHomeFeed(lang);
  const excluded: string[] = [];
  let docs: StarRailUpdate[];
  try { docs = (await loadStarRailUpdates(lang)).updates; }
  catch { docs = []; }
  for (const slug of Object.keys(STARRAIL_CMS_MATERIALS)) {
    if (!findPublishedStarRailEntry(docs, lang, 'material', slug)) excluded.push(`/starrail/items/${slug}`);
  }
  for (const [id, slug] of Object.entries(STARRAIL_CMS_CHARACTERS)) {
    const doc = findPublishedStarRailEntry(docs, lang, 'character', slug);
    if (doc?.characterData?.id !== id) excluded.push(`/starrail/characters/${id}`);
  }
  for (const slug of Object.keys(STARRAIL_CMS_GUIDES)) {
    if (!findPublishedStarRailEntry(docs, lang, 'guide', slug)) excluded.push(`/starrail/guides/${slug}`);
  }
  for (const [category, ids] of Object.entries(STARRAIL_CMS_EQUIPMENT)) {
    for (const slug of Object.keys(ids)) if (!findPublishedStarRailEntry(docs, lang, 'equipment', slug)) excluded.push(`/starrail/${category}/${slug}`);
  }
  for (const row of wuwaCharacters) {
    if (row.foundationSource && !isLocalizedWuwaFoundation(row, lang)) excluded.push(`/wuwa/characters/${row.id}`);
  }
  const games = publicGames(lang).filter(game => !isRocoPublicPageUnderReview(game.id)).map(game => ({ gameId: game.id, id: 'home', name: game.name[lang], nameAlt: game.id, url: `/${game.id}`, type: 'game' }));
  const guides = feed.entries.filter(row => row.kind === 'guide' && !excluded.includes(row.canonicalPath.replace(/^\/(zh|en|ja)/, '')))
    .map(row => ({ gameId: row.gameId, id: row.contentId, name: row.title, nameAlt: row.summary,
      url: row.canonicalPath.replace(/^\/(zh|en|ja)/, ''), type: 'guide' }));
  return Response.json({ games, guides, excluded, revisions: feed.revisions, unavailable: feed.unavailable }, { headers });
}
