import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { publicGames } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';
import { HomeFeedCards } from '@/components/home-feed-cards';
import { getHomeFeed } from '@/lib/home-feed';
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  if ((await params).lang !== 'zh') return {};
  return { title: '游戏更新雷达 | Gachia', description: '按云端正式发布记录查看各游戏的近期资料、来源核验、当前版本与日程。', alternates: { canonical: 'https://gachia.com/zh/update-radar' } };
}
export default async function UpdateRadarPage({ params }: { params: Promise<{ lang: string }> }) {
  if ((await params).lang !== 'zh') notFound();
  const feed = await getHomeFeed('zh');
  return <div className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
    <h1 className="mb-4 text-3xl font-bold text-game-text">游戏更新雷达</h1>
    <p className="mb-8 max-w-3xl text-sm leading-7 text-game-text-muted">跟随正文的正式发布记录显示摘要。来源核验日期与本站发布日期分别标注；测试公告、后续计划和已实装内容以各条正文范围为准。</p>
    {feed.unavailable.length > 0 && <p role="status" className="mb-6 text-sm text-game-text-muted">部分摘要暂不可用，请从对应游戏入口查看正文。</p>}
    <HomeFeedCards entries={feed.entries} locale="zh" title="近期发布与核验记录" empty />
    <nav className="flex flex-wrap gap-4 text-sm text-game-primary">{publicGames('zh').map(game => <Link key={game.id} href={`/${game.id}` as '/'}>{game.name.zh}</Link>)}</nav>
    <Link href="/content-verification" className="mt-8 inline-block text-sm text-game-primary">内容核验规则 →</Link>
  </div>;
}
