import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import type { GameId, SupportedLocale } from '@gachia/core';
import { GAMES } from '@gachia/core';

const TeamsClient = dynamic(() => import('./teams-client').then((m) => m.TeamsClient));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; game: string }>;
}): Promise<Metadata> {
  const { lang, game } = await params;
  const locale = lang as SupportedLocale;
  const gameId = game as GameId;
  const gameConfig = GAMES[gameId];
  const gameName = locale === 'zh' ? gameConfig.name.zh : locale === 'ja' ? (gameConfig.name.ja ?? gameConfig.name.en) : gameConfig.name.en;
  const title = gameId === 'zzz'
    ? locale === 'zh' ? '绝区零角色池与旧阵容参考 — 配队条件核对' : locale === 'ja' ? 'ZZZ 手持ちと旧編成 — 編成条件の確認' : 'ZZZ Roster and Legacy Teams — Check Team Conditions'
    : gameId === 'skjh'
    ? locale === 'zh' ? `${gameName} 小队分工模拟器` : locale === 'ja' ? `${gameName} チーム役割シミュレーター` : `${gameName} Squad Role Simulator`
    : locale === 'zh' ? `${gameName} 配队模拟器` : locale === 'ja' ? `${gameName} パーティ編成` : `${gameName} Team Builder`;
  if (gameId === 'ananta' || gameId === 'sea') {
    return { title, robots: { index: false, follow: false } };
  }
  return {
    title,
    description: gameId === 'zzz'
      ? locale === 'zh'
        ? '记录已拥有的绝区零代理人，对照待复核旧阵容成员，检查角色定位与配队条件。缺位不自动成为抽取建议。'
        : locale === 'ja'
          ? 'ZZZの所持エージェントと未再検証の旧編成を照合し、役割と編成条件を確認。不足枠を調律推奨には変換しません。'
          : 'Track owned ZZZ agents and compare legacy team members awaiting review. Check roles and team conditions; missing members do not automatically become pull advice.'
      : gameId === 'wuwa'
      ? locale === 'zh' ? '鸣潮三人队名单规划：选择、更换和移除共鸣者，核对属性与角色资料。' : locale === 'ja' ? '鳴潮の3人編成メモ。共鳴者の選択・変更・削除と属性を確認。' : 'Plan a three-Resonator WuWa roster. Select, replace and remove characters; review attributes and profiles.'
      : gameId === 'skjh'
      ? locale === 'zh'
        ? `${gameName}小队分工模拟器，按独狼、双人队、三人队、四人以上队伍规划建筑位、资源位、侦查位、战斗位和后勤位。`
        : locale === 'ja'
          ? `${gameName}チーム役割シミュレーター。ソロ、デュオ、トリオ、4人以上の役割分担を計画。`
          : `${gameName} squad role simulator for solo, duo, trio, and 4+ player groups across builder, runner, scout, fighter, and logistics roles.`
      : locale === 'zh' ? `${gameName} 角色配队模拟器，查看最佳阵容搭配` : locale === 'ja' ? `${gameName} パーティ編成シミュレーター、おすすめ編成` : `${gameName} team builder - best team compositions and synergies`,
    alternates: {
      canonical: `https://gachia.com/${locale}/${gameId}/teams`,
      languages: { 'zh-Hans': `https://gachia.com/zh/${gameId}/teams`, en: `https://gachia.com/en/${gameId}/teams`, ja: `https://gachia.com/ja/${gameId}/teams`, 'x-default': `https://gachia.com/zh/${gameId}/teams` },
    },
  };
}

export default async function TeamsPage({
  params,
}: {
  params: Promise<{ lang: string; game: string }>;
}) {
  const { lang, game } = await params;
  if (game === 'genshin') notFound();
  const locale = lang as SupportedLocale;
  const gameId = game as GameId;

  return <TeamsClient gameId={gameId} locale={locale} />;
}
