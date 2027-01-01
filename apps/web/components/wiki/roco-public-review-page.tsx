import type { SupportedLocale } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';
import { ROCO_PUBLIC_REVIEW, ROCO_PUBLIC_REVIEW_DATE, ROCO_REVIEW_NAVIGATION, type RocoReviewRoute } from '@/lib/roco-public-review';
import { ContentReviewNotice } from './content-review-notice';

export function RocoPublicReviewPage({ route, locale, legacyId }: { route: RocoReviewRoute; locale: SupportedLocale; legacyId?: string }) {
  const copy = ROCO_PUBLIC_REVIEW[route][locale];
  const sourceChecked = route === '' || route === 'download';
  return <article data-roco-public-review={route || 'home'} className="space-y-6">
    <h1 className="text-2xl font-bold text-game-primary">{copy.title}</h1>
    <p className="text-sm leading-relaxed text-game-text-muted">{copy.description}</p>
    {legacyId && <p data-legacy-weapon-id={legacyId} className="break-words text-sm text-game-text-muted">{ROCO_REVIEW_NAVIGATION[locale].legacyId}: {legacyId}</p>}
    <ContentReviewNotice reviewedAt={sourceChecked ? (route === '' ? '2026-12-02' : '2026-12-01') : ROCO_PUBLIC_REVIEW_DATE} locale={locale} sourceChecked={sourceChecked} />
    <section className="rounded-lg border border-game-border bg-game-surface p-6">
      <h2 className="mb-4 text-lg font-semibold text-game-primary">{sourceChecked ? { zh: '当前状态与适用范围', en: 'Current status and scope', ja: '現在の状況と適用範囲' }[locale] : { zh: '恢复资料前的核验条件', en: 'Checks before restoring information', ja: '資料を戻す前の確認条件' }[locale]}</h2>
      <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-game-text-muted">
        {copy.checks.map(check => <li key={check}>{check}</li>)}
      </ul>
    </section>
    <nav data-review-navigation className="flex flex-wrap gap-4 text-sm text-game-primary" aria-label={{ zh: '资料审核导航', en: 'Information review navigation', ja: '資料確認ナビ' }[locale]}>
      {sourceChecked && <Link href="/roco/guides/platforms-and-download-guide">{{ zh: '平台与商店入口', en: 'Platforms and stores', ja: '機種とストア' }[locale]}</Link>}
      {sourceChecked && <Link href="/roco/guides/cbt-registration-guide">{{ zh: '预约与测试资格', en: 'Pre-registration and access', ja: '事前登録と参加資格' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/what-is-roco-kingdom">{{ zh: '游戏介绍', en: 'Game overview', ja: 'ゲーム紹介' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/pre-registration-rewards-faq">{{ zh: '预约名片与测试奖励', en: 'Namecard and test rewards', ja: '事前登録名刺とテスト特典' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/roco-kingdom-crossplay-guide">{{ zh: '跨平台与账号', en: 'Crossplay and accounts', ja: 'クロスプレイとアカウント' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/is-roco-kingdom-free-to-play">{{ zh: '基本免费与测试季票', en: 'Free-to-play and test pass', ja: '基本無料とテストパス' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/co-op-and-social-guide">{{ zh: '和朋友一起玩', en: 'Playing with friends', ja: '友達との遊び' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/jinies-guide">{{ zh: '六只精灵进化与培养对照', en: 'Six-Jini evolution and training comparison', ja: '展示6体の進化・育成比較' }[locale]}</Link>}
      {route === '' && <><Link href="/roco/characters/sparka">{{ zh: 'Sparka自学清单与14项技能石路径', en: 'Sparka self-learned list and 14 skill-stone routes', ja: 'Sparkaの自習技一覧と技能石14件の経路' }[locale]}</Link><Link href="/roco/characters/cerulla">{{ zh: 'Cerulla自学清单与14项技能石路径', en: 'Cerulla self-learned list and 14 skill-stone routes', ja: 'Cerullaの自習技一覧と技能石14件の経路' }[locale]}</Link></>}
      {route === '' && <><Link href="/roco/characters/meevy">{{ zh: 'Meevy自学清单与18项技能石路径', en: 'Meevy self-learned list and 18 skill-stone routes', ja: 'Meevyの自習技一覧と技能石18件の経路' }[locale]}</Link><Link href="/roco/characters/dimo">{{ zh: 'Dimo自学清单与16项技能石路径', en: 'Dimo self-learned list and 16 skill-stone routes', ja: 'Dimoの自習技一覧と技能石16件の経路' }[locale]}</Link></>}
      {route === '' && <><Link href="/roco/characters/vargyr">{{ zh: 'Vargyr自学技能与选招实例', en: 'Vargyr self-learned moves and examples', ja: 'Vargyrの自習技と選択例' }[locale]}</Link><Link href="/roco/characters/duckiji">{{ zh: 'Duckiji蓬松形态自学技能与选招实例', en: 'Duckiji Fluffy Form self-learned moves and examples', ja: 'Duckiji蓬松形態の自習技と選択例' }[locale]}</Link></>}
      {route === '' && <Link href="/roco/events">{{ zh: '测试日历与历史档案', en: 'Test calendar and archive', ja: 'テスト日程と過去の記録' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/roco-kingdom-vs-pokemon">{{ zh: '与宝可梦朱紫对比', en: 'Compare with Scarlet/Violet', ja: 'ポケモンSVとの比較' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/global-cn-content-roadmap">{{ zh: '国服与国际服对照', en: 'CN and global scope', ja: '中国版と国際版' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/starter-guide">{{ zh: '新手开服前准备', en: 'Beginner preparation', ja: '初心者の準備' }[locale]}</Link>}
      {route === '' && <Link href="/roco/guides/battle-system-guide">{{ zh: '战斗系统介绍', en: 'Combat concepts', ja: 'バトル紹介' }[locale]}</Link>}
      <Link href="/roco/version">{{ zh: '版本信息核验状态', en: 'Version information review', ja: '版本情報の確認状況' }[locale]}</Link>
      <Link href="/roco/characters">{{ zh: '官网精灵资料与历史条目', en: 'Official Jini profiles and legacy entries', ja: '公式ジニ資料と過去項目' }[locale]}</Link>
      <Link href="/roco/guides">{{ zh: '攻略与核验清单（非全部核实）', en: 'Guides and checklists (not fully verified)', ja: 'ガイドと確認リスト（全件検証済みではありません）' }[locale]}</Link>
    </nav>
  </article>;
}
