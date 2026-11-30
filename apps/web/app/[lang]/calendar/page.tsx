import type { Metadata } from 'next';
import { LOCALES } from '@gachia/core';
import type { SupportedLocale } from '@gachia/core';
import { buildLocalizedAlternates } from '@/lib/seo-metadata';
import { getHomeFeed } from '@/lib/home-feed';
import { HomeFeedCards } from '@/components/home-feed-cards';
import { publicGames } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';
export const dynamic = 'force-dynamic';

const TITLE = {
  zh: '跨游戏卡池与版本日历',
  en: 'Gacha Banner Calendar',
  ja: 'ガチャ日程カレンダー',
};

const DESCRIPTION = {
  zh: '查看原神、崩铁、鸣潮、绝区零、异环等游戏的当前卡池、下期卡池、版本日期、兑换码期限和活动节点。',
  en: 'Track current banners, next banners, version dates, redeem-code deadlines, and events across Genshin, HSR, WuWa, ZZZ, NTE, and more.',
  ja: '原神、スターレイル、鳴潮、ZZZ、NTE などの現在バナー、次回バナー、版本日、コード期限、イベントを確認できます。',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as SupportedLocale;

  return {
    title: `${TITLE[locale]} | Gachia`,
    description: DESCRIPTION[locale],
    alternates: buildLocalizedAlternates(locale, (lang) => `/${lang}/calendar`, LOCALES),
  };
}

export default async function CalendarPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as SupportedLocale;

  const feed = await getHomeFeed(locale);
  const scheduled = feed.entries.filter(row => row.startsAt || row.endsAt);
  return <div className="container mx-auto max-w-6xl px-4 py-10">
    <h1 className="mb-4 text-3xl font-bold">{TITLE[locale]}</h1>
    <p className="mb-6 text-sm leading-6 text-game-text-muted">{{ zh: '仅把已发布且带明确时区的时间列入日程。公告只写服务器时间或版本结束时，保留正文说明，不推算统一截止时刻。', en: 'Schedules require a published timestamp with an explicit timezone. Server-clock and version-end notices remain in the source page without an inferred deadline.', ja: '公開済みでタイムゾーンが明記された日時のみを掲載。サーバー時刻・バージョン終了の告知は本文を参照し、締切を推測しません。' }[locale]}</p>
    <HomeFeedCards entries={scheduled} locale={locale} title={{ zh: '已核验日程', en: 'Verified schedule', ja: '確認済み日程' }[locale]} empty />
    <HomeFeedCards entries={feed.versions} locale={locale} title={{ zh: '当前版本与公告', en: 'Current versions and notices', ja: '現在のバージョンと告知' }[locale]} />
    <nav className="flex flex-wrap gap-4 text-sm text-game-primary">{publicGames(locale).map(game => <Link key={game.id} href={`/${game.id}` as '/'}>{game.name[locale]}</Link>)}</nav>
  </div>;
}
