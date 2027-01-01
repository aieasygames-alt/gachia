import { Hi3LegacyStigmaSources } from '@/components/wiki/hi3-legacy-stigma-sources';
import { Hi3FenghuangSources } from '@/components/wiki/hi3-fenghuang-sources';
import { Hi3CN92GearSources } from '@/components/wiki/hi3-cn92-gear-sources';
import { Hi3CN92Source } from '@/components/wiki/hi3-cn92-source';
import { Hi3EntrySources } from '@/components/wiki/hi3-entry-sources';
import { GAMES } from '@gachia/core';
import type { SupportedLocale } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';
import {
  getHi3AstralOpDescription,
  getHi3AstralOpName,
  getHi3StigmaSetDescription,
  getHi3StigmaSetName,
  hi3AstralOps,
  hi3StigmaSets,
} from '@gachia/data/games/hi3';
import { getHi3MaterialName, hi3Materials } from '@gachia/data/games/hi3/items';
import { getHi3WeaponName, hi3Weapons } from '@gachia/data/games/hi3/weapons';
import { Hi3ClientChecklist } from './hi3-client-checklist';
import { OfficialUpdates } from '@/components/wiki/official-updates';
import type { LiveUpdate } from '@gachia/data/cms/live-updates';
import { GameLiveUpdates } from '@/components/wiki/game-live-updates';

const COPY = {
  zh: {
    eyebrow: '版本档案', title: '崩坏3国服9.2 / 国际服9.1与9.0档案',
    intro: '11月29日核验国服9.2全文：15级首日领圣痕箱，30级开始孑遗千星五选四任务，后续任务分期开启。Global 9.1消费活动12月4日、登录奖励12月24日截止；9.0条目保留历史范围。 下方补入国服9.2薇塔、覆羽终端本体与超限、威廉·赫歇尔圣痕；9.0/9.1历史资料分别标版本。',
    astralOps: '协同者', stigmas: '圣痕套装', weapons: '装备档案', materials: '锻造与活动资源', route: '先处理当前账号，再查历史资料', version: '收录版本', scope: '资料边界',
    routeCards: [
      { title: '1. 先看区服与回归路线', description: '区分国服9.2与Global 9.1，确认账号、活动和回归支援。', href: '/hi3/guides/new-returning-captain-route', action: '查看当前路线' },
      { title: '2. 再对照装备闭环', description: '查看覆羽终端本体、超限与威廉·赫歇尔圣痕，并区分9.0琉璃朱燧资料，再判断是否解决实际装备缺口。', href: '/hi3/weapons', action: '查看装备条目' },
      { title: '3. 最后核对资源与资格', description: '打开资源与回归清单，确认当前材料、锻造、补给和回归资格，而不是引用历史活动状态。', href: '/hi3/guides/v9-0-resource-returnee-checklist', action: '打开资源核对' },
    ],
    scopeText: '本页不是实时补给表，也不对未公布的卡池、强度或后续版本作预测。页面仅把已收录的官方信息转成便于浏览的版本档案。',
    guides: '查看资源与回归核对', characters: '查看女武神与协同者资料', materialIndex: '查看装备与锻造材料',
  },
  en: {
    eyebrow: 'Version archive', title: 'Honkai Impact 3rd: CN v9.2 / Global v9.1 and v9.0 Archive',
    intro: 'Checked November 29 against full CN v9.2 notices: level-15 day-1 stigma option and level-30 four-of-five character tasks with staged unlocks. Global v9.1 spending ends December 4 and logins December 24; v9.0 records remain historical. CN v9.2 Vita, 覆羽终端 / its PRI-ARM and 威廉·赫歇尔 stigma entries are added below; v9.0/v9.1 records keep their own version scope.',
    astralOps: 'AstralOps', stigmas: 'Stigma sets', weapons: 'Gear archive', materials: 'Crafting and event resources', route: 'Current account checks, then historical records', version: 'Recorded version', scope: 'Data scope',
    routeCards: [
      { title: '1. Check server and returnee route', description: 'Separate CN v9.2 from Global v9.1; check account, events and Returnee Support.', href: '/hi3/guides/new-returning-captain-route', action: 'Open current route' },
      { title: '2. Check the gear loop', description: 'Review 覆羽终端 / its PRI-ARM and 威廉·赫歇尔, keeping older Vermillion records separate before deciding whether they fill a real gear gap.', href: '/hi3/weapons', action: 'Browse gear entries' },
      { title: '3. Verify resources and eligibility', description: 'Open the resource and returnee checklist to verify live materials, crafting, supplies, and returnee eligibility instead of relying on historical event states.', href: '/hi3/guides/v9-0-resource-returnee-checklist', action: 'Open resource checks' },
    ],
    scopeText: 'This is not a live supply schedule and does not predict unannounced banners, power levels, or later versions. It turns the collected official information into a browsable archive.',
    guides: 'Check resources and returnee support', characters: 'Browse battlesuit and AstralOp entries', materialIndex: 'Browse gear and crafting materials',
  },
  ja: {
    eyebrow: 'バージョンアーカイブ', title: '崩壊3rd 中国版9.2・Global 9.1・9.0資料',
    intro: '11月29日に中国9.2全文確認。Lv.15初日聖痕箱、Lv.30から5任務中4つのキャラ配布は段階開放。Global 9.1消費特典は12月4日、ログインは24日まで。9.0資料は履歴。 中国9.2の薇塔・覆羽终端本体と超限・威廉·赫歇尔聖痕を追加。9.0/9.1資料は適用版を区別します。',
    astralOps: 'AstralOps', stigmas: '聖痕セット', weapons: '装備アーカイブ', materials: '鍛造・イベント資源', route: '現在の確認から履歴資料へ', version: '収録バージョン', scope: '情報の範囲',
    routeCards: [
      { title: '1. サーバーと復帰ルート', description: '中国版9.2とGlobal 9.1を区別し、アカウント・イベント・復帰支援を確認。', href: '/hi3/guides/new-returning-captain-route', action: '現在のルートを見る' },
      { title: '2. 装備の循環を確認', description: '覆羽终端本体・超限・威廉·赫歇尔を確認し、9.0琉璃朱燧資料と区別して、実際の装備不足を埋めるか判断します。', href: '/hi3/weapons', action: '装備条目を見る' },
      { title: '3. 資源・資格を確認', description: '資源・復帰チェックを開き、過去イベントの状態ではなく現在の素材、鍛造、補給、復帰資格を確認します。', href: '/hi3/guides/v9-0-resource-returnee-checklist', action: '資源チェックを開く' },
    ],
    scopeText: '本ページはリアルタイムの補給表ではなく、未発表バナー、強さ、後続バージョンを予測しません。収録済みの公式情報を閲覧しやすい形に整理します。',
    guides: '資源・復帰支援の確認', characters: '戦乙女・AstralOp資料を見る', materialIndex: '装備・鍛造素材を見る',
  },
} as const;

export function getHi3ArchiveMetadata(locale: SupportedLocale) {
  return { title: COPY[locale].title, description: COPY[locale].intro };
}

export function Hi3VersionArchive({
  locale,
  liveUpdates = [],
}: {
  locale: SupportedLocale;
  liveUpdates?: LiveUpdate[];
}) {
  const copy = COPY[locale];
  const astralOps = hi3AstralOps.map((entry) => ({
    id: entry.id,
    title: getHi3AstralOpName(entry, locale),
    subtitle: locale === 'zh' ? entry.role : locale === 'ja' ? entry.roleJa : entry.roleEn,
    description: getHi3AstralOpDescription(entry, locale),
    version: entry.releaseVersion,
    sourceImage: entry.sourceImage,
  }));
  const stigmas = hi3StigmaSets.map((entry) => ({
    id: entry.id,
    title: getHi3StigmaSetName(entry, locale),
    description: getHi3StigmaSetDescription(entry, locale),
    version: entry.releaseVersion,
    href: entry.id === 'weeping-philosopher'
      ? '/hi3/guides/v9-0-resource-returnee-checklist'
      : '/hi3/guides/new-returning-captain-route',
  }));
  const weapons = hi3Weapons.map((entry) => ({
    id: entry.id,
    name: getHi3WeaponName(entry, locale),
    type: entry.weaponTypeEn,
    sourceImage: entry.sourceImage,
    description: locale === 'zh' ? entry.description : locale === 'ja' ? entry.descriptionJa : entry.descriptionEn,
  }));
  const materials = hi3Materials.map((entry) => ({
    id: entry.id,
    name: getHi3MaterialName(entry, locale),
    type: entry.type,
    source: locale === 'zh' ? entry.source : locale === 'ja' ? entry.sourceJa : entry.sourceEn,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-game-text-muted">
        <Link href="/hi3" className="hover:text-game-primary">{GAMES.hi3.name[locale]}</Link><span className="px-1">/</span><span className="text-game-text">{copy.eyebrow}</span>
      </nav>
      <header className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-game-primary">{copy.eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold text-game-text sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 leading-7 text-game-text-muted">{copy.intro}</p>
        <a href="https://honkaiimpact3.hoyoverse.com/global/en-us/news/165770" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-game-primary hover:underline">{locale === 'zh' ? '来源：全球服 9.0 官方更新公告（英文）' : locale === 'ja' ? '出典：グローバル版Ver.9.0公式更新告知（英語）' : 'Source: Global v9.0 official update announcement (English)'}</a>
      </header>
      <OfficialUpdates gameId="hi3" locale={locale} />
      {liveUpdates.length > 0 && <GameLiveUpdates updates={liveUpdates} locale={locale} />}
      <Hi3EntrySources locale={locale} />
      <Hi3FenghuangSources locale={locale} />
      <section className="mt-10" aria-labelledby="hi3-route">
        <h2 id="hi3-route" className="text-xl font-bold text-game-text">{copy.route}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">{copy.routeCards.map((entry) => <Link key={entry.href} href={entry.href} className="rounded-lg border border-game-border bg-game-surface p-5 hover:border-game-primary"><h3 className="text-lg font-semibold text-game-text">{entry.title}</h3><p className="mt-3 text-sm leading-6 text-game-text-muted">{entry.description}</p><span className="mt-4 inline-block text-sm font-medium text-game-primary">{entry.action}</span></Link>)}</div>
      </section>
      <section className="mt-10" aria-labelledby="hi3-astralops">
        <h2 id="hi3-astralops" className="text-xl font-bold text-game-text">{copy.astralOps}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">{astralOps.map((entry) => <article key={entry.id} className="rounded-lg border border-game-border bg-game-surface p-5"><p className="text-xs font-semibold uppercase tracking-wide text-game-primary">{entry.subtitle}</p><h3 className="mt-1 text-lg font-semibold text-game-text">{entry.title}</h3><p className="mt-3 text-sm leading-6 text-game-text-muted">{entry.description}</p><p className="mt-4 text-xs text-game-text-muted">{copy.version}: v{entry.version}</p>{entry.id === 'vita' && <Hi3CN92Source locale={locale} image={entry.sourceImage} />}</article>)}</div>
      </section>
      <section className="mt-10" aria-labelledby="hi3-stigmas">
        <h2 id="hi3-stigmas" className="text-xl font-bold text-game-text">{copy.stigmas}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">{stigmas.map((entry) => entry.id === 'william-herschel' ? <article key={entry.id} id="stigma-william-herschel" className="scroll-mt-24 rounded-lg border border-game-border bg-game-surface p-5"><h3 className="text-lg font-semibold text-game-text">{entry.title}</h3><p className="mt-3 text-sm leading-6 text-game-text-muted">{entry.description}</p><p className="mt-4 text-xs text-game-text-muted">{copy.version}: v{entry.version}</p><Hi3CN92GearSources locale={locale} kind="stigma" /></article> : <article key={entry.id} id={`stigma-${entry.id}`} className="scroll-mt-24 rounded-lg border border-game-border bg-game-surface p-5"><h3 className="text-lg font-semibold text-game-text">{entry.title}</h3><p className="mt-3 text-sm leading-6 text-game-text-muted">{entry.description}</p><p className="mt-4 text-xs text-game-text-muted">{copy.version}: v{entry.version}</p><Hi3LegacyStigmaSources id={entry.id} locale={locale} /><Link href={entry.href} className="mt-3 inline-block text-sm text-game-primary hover:underline">{copy.guides}</Link></article>)}</div>
      </section>
      <section className="mt-10" aria-labelledby="hi3-weapons">
        <h2 id="hi3-weapons" className="text-xl font-bold text-game-text">{copy.weapons}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">{weapons.map((entry) => <Link key={entry.id} href={`/hi3/weapons/${entry.id}`} className="rounded-lg border border-game-border bg-game-surface p-5 hover:border-game-primary"><p className="text-xs font-semibold uppercase tracking-wide text-game-primary">{entry.type}</p><h3 className="mt-1 text-lg font-semibold text-game-text">{entry.name}</h3><p className="mt-3 text-sm leading-6 text-game-text-muted">{entry.description}</p></Link>)}</div>
      </section>
      <section className="mt-10" aria-labelledby="hi3-materials">
        <h2 id="hi3-materials" className="text-xl font-bold text-game-text">{copy.materials}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">{materials.map((entry) => <Link key={entry.id} href={`/hi3/items/${entry.id}`} className="rounded-lg border border-game-border bg-game-surface p-5 hover:border-game-primary"><p className="text-xs font-semibold uppercase tracking-wide text-game-primary">{entry.type}</p><h3 className="mt-1 text-lg font-semibold text-game-text">{entry.name}</h3><p className="mt-3 text-sm leading-6 text-game-text-muted">{entry.source}</p></Link>)}</div>
      </section>
      <section className="mt-10 rounded-lg border border-game-border bg-game-surface p-5"><h2 className="font-semibold text-game-text">{copy.scope}</h2><p className="mt-2 text-sm leading-6 text-game-text-muted">{copy.scopeText}</p></section>
      <Hi3ClientChecklist locale={locale} />
      <nav className="mt-8 grid gap-3 md:grid-cols-3" aria-label="Related Honkai Impact 3rd pages">
        <Link href="/hi3/guides/v9-0-resource-returnee-checklist" className="rounded-lg border border-game-border bg-game-surface p-4 text-sm font-medium text-game-text hover:border-game-primary hover:text-game-primary">{copy.guides}</Link>
        <Link href="/hi3/characters" className="rounded-lg border border-game-border bg-game-surface p-4 text-sm font-medium text-game-text hover:border-game-primary hover:text-game-primary">{copy.characters}</Link>
        <Link href="/hi3/items" className="rounded-lg border border-game-border bg-game-surface p-4 text-sm font-medium text-game-text hover:border-game-primary hover:text-game-primary">{copy.materialIndex}</Link>
      </nav>
    </div>
  );
}
