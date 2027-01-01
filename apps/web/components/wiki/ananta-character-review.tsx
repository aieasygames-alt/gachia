import type { SupportedLocale } from '@gachia/core';
import { anantaCharacters, getAnantaCharacterName, getAnantaCharacterDescription, isAnantaShowcased, isAnantaProfileReviewed } from '@gachia/data/games/ananta/characters';
import type { AnantaCharacter } from '@gachia/data/games/ananta/types';
import { Link } from '@/lib/i18n/navigation';

const COPY = {
  zh: {
    title: '无限大人物资料：官网介绍与核验进度',
    description: '无限大人物资料核验进度：队长、赛默与塔菲的官网身份和介绍，附来源、旧姓名更正与待核实信息。星级、属性、技能、获取和配装尚无充分依据。',
    date: '目录更新：2026年12月1日',
    pending: '身份待核验：已撤下旧战斗推荐', reviewed: '已核对身份与人物介绍', legacy: '其余历史导航条目：身份与内容待核验',
    scope: '队长、赛默和塔菲的身份与官网人物介绍已核对；其余7个历史条目（aileen、ringo、bansy、lykaia、dila、mechanika、alan）仍无法根据已核来源建立可靠的官方人物对应，旧战斗推荐均已撤下。保留原网址，10条旧记录不代表官方完整名单或角色可用性。',
    limitTitle: '战斗与获取信息仍待依据',
    limit: '当前核对的官网、Steam与玩法公告不能充分证明这些条目的星级、属性、武器分类、技能名称和数值、获取条件、上线可用性或最佳配装与配队。旧评级和具体推荐已撤下，不能据此安排培养或囤材料；缺少依据也不表示未来不会有这些系统。',
    sources: '核对来源', sourceCN: '中文官网人物展示', sourceGlobal: '全球官网与玩法预告', sourceSteam: 'Steam官方商店',
    fallback: '', faq: '常见问题', guide: '培养判断与后续阅读', tier: '独立节奏榜核验状态', progress: '角色养成前瞻', teams: '配队条件核对', roster: '返回人物资料目录',
    availability: '官网宣布2027年1月15日全球上线；Steam目前可加入愿望单、尚未开放游玩。人物展示不等于获取或可用条件。本页没有客户端测试，也没有核实旧图片的人物对应关系，因此先展示文字资料。',
  },
  en: {
    title: 'Ananta Character Profiles: Official Introductions and Review Status',
    description: 'Ananta character review: official introductions for Captain, Seymour and Taffy, Chinese name corrections, sources and open questions about skills, rarity and builds.',
    date: 'Directory updated December 1, 2026',
    pending: 'Identity unconfirmed: old combat recommendations withdrawn', reviewed: 'Identity and introduction checked', legacy: 'Other legacy navigation entries: identity and content awaiting review',
    scope: 'Captain, Seymour and Taffy’s identities and official introductions have been checked. The checked sources do not establish reliable official identities for the seven legacy aileen, ringo, bansy, lykaia, dila, mechanika and alan records; their old combat recommendations have been withdrawn. Existing URLs remain; ten old records do not establish a complete official roster or playable availability.',
    limitTitle: 'Combat and acquisition information still needs evidence',
    limit: 'The checked official sites, Steam and gameplay announcements do not sufficiently establish these characters’ rarity, elements, weapon classes, skill names and figures, acquisition rules, launch availability or best builds and teams. Old ratings and specific recommendations have been withdrawn; they do not support investment or material stockpiling. Missing evidence does not establish that such systems will never exist.',
    sources: 'Sources checked', sourceCN: 'Chinese official character showcase', sourceGlobal: 'Global official site and gameplay trailer', sourceSteam: 'Official Steam store',
    fallback: '', faq: 'Frequently asked questions', guide: 'Planning and further reading', tier: 'Independent tier-list review', progress: 'Character progression preview', teams: 'Team-condition checks', roster: 'Back to character directory',
    availability: 'The official sites announce January 15, 2027. Steam offers wishlisting and is not yet playable. A character showcase does not establish acquisition or use conditions. This page contains no client tests. Text is shown while the old image-to-character associations remain unchecked.',
  },
  ja: {
    title: 'Ananta 人物資料：公式紹介と確認状況',
    description: 'Captain、Seymour、Taffyの公式紹介と確認状況。中国公式の名前表記と出典を整理し、レアリティ、属性、スキル、入手、ビルドの未確認項目を案内します。人物本文は英語を表示します。',
    date: '一覧更新：2026年12月1日',
    pending: '人物の対応は確認待ち：旧戦闘推奨は取り下げ済み', reviewed: '人物の対応と紹介を確認', legacy: 'その他の旧ナビゲーション項目：人物と内容は確認待ち',
    scope: 'Captain、Seymour、Taffyの人物の対応と公式紹介は確認済みです。aileen、ringo、bansy、lykaia、dila、mechanika、alanの7件の旧記録は公式人物との対応を確認できず、旧戦闘推奨を取り下げました。既存URLは保持しますが、10件の旧記録は公式の全人数や使用可能性を示しません。',
    limitTitle: '戦闘・入手情報は根拠の確認待ち',
    limit: '確認した公式サイト、Steam、ゲームプレイ告知だけでは、レアリティ、属性、武器分類、スキル名・数値、入手条件、リリース時の使用条件、最適ビルド・編成を確定できません。旧評価と具体的な推奨は取り下げました。素材の備蓄や育成の根拠にはできず、将来そのシステムが存在しないという意味でもありません。',
    sources: '確認した出典', sourceCN: '中国公式の人物紹介', sourceGlobal: 'グローバル公式・ゲームプレイ予告', sourceSteam: 'Steam公式ストア',
    fallback: '人物本文とFAQは英語の要約を表示しています。日本語の公式人物名や紹介文として扱わないでください。', faq: 'よくある質問（英語）', guide: '育成判断と関連ページ', tier: 'Tierリスト確認状況', progress: 'キャラクター育成の確認', teams: '編成条件の確認', roster: '人物資料一覧へ',
    availability: '公式サイトは2027年1月15日のグローバルリリースを告知しています。Steamはウィッシュリスト登録が可能ですが、まだプレイできません。人物紹介だけでは入手・使用条件は確定できません。クライアント検証は行っていません。旧画像と人物の対応も未確認のため、文字資料を表示します。',
  },
};

export function anantaCharacterMetadata(locale: SupportedLocale, character?: AnantaCharacter) {
  const c = COPY[locale];
  const pending = character?.status === 'identity-unconfirmed';
  const index = locale !== 'ja' && !pending;
  const label = pending ? c.pending : c.reviewed;
  const title = character ? `${pending ? character.id : getAnantaCharacterName(character, locale)} — ${label} | Ananta` : c.title;
  const path = `/${locale}/ananta/characters${character ? `/${character.id}` : ''}`;
  return { title, description: character ? getAnantaCharacterDescription(character, locale) : c.description,
    robots: { index, follow: true },
    alternates: { canonical: `https://gachia.com${path}`, ...(!index ? {} : { languages: { 'zh-Hans': `https://gachia.com/zh/ananta/characters${character ? `/${character.id}` : ''}`, en: `https://gachia.com/en/ananta/characters${character ? `/${character.id}` : ''}`, 'x-default': `https://gachia.com/zh/ananta/characters${character ? `/${character.id}` : ''}` } }) },
    openGraph: { title, description: character ? getAnantaCharacterDescription(character, locale) : c.description, url: `https://gachia.com${path}`, images: [] },
  };
}

export function AnantaCharacterReview({ locale, character }: { locale: SupportedLocale; character?: AnantaCharacter }) {
  const c = COPY[locale];
  const reviewed = anantaCharacters.filter(isAnantaShowcased);
  const pending = anantaCharacters.filter(entry => entry.status === 'identity-unconfirmed');
  const legacy = anantaCharacters.filter(entry => !isAnantaProfileReviewed(entry));
  const checkedDate = character ? (['lykaia', 'dila', 'mechanika', 'alan'].includes(character.id) ? { zh: '核验日：2026年12月1日', en: 'Checked December 1, 2026', ja: '確認日：2026年12月1日' } : { zh: '核验日：2026年11月30日', en: 'Checked November 30, 2026', ja: '確認日：2026年11月30日' })[locale] : c.date;
  const label = character?.status === 'identity-unconfirmed' ? c.pending : c.reviewed;
  return <article className="mx-auto max-w-4xl space-y-7">
    <header className="space-y-3"><h1 className="text-2xl font-bold text-game-text">{character ? `${character.status === 'identity-unconfirmed' ? character.id : getAnantaCharacterName(character, locale)} — ${label}` : c.title}</h1><p className="text-sm text-game-text-muted">{checkedDate}</p><p>{c.scope}</p>{c.fallback && <p className="text-sm text-game-text-muted">{c.fallback}</p>}</header>
    {character ? <section className="rounded-lg border border-game-border bg-game-surface p-5"><h2 className="mb-3 text-xl font-semibold">{getAnantaCharacterName(character, locale)} / {locale === 'zh' ? character.nameEn : character.name}</h2><p lang={locale === 'zh' ? 'zh' : 'en'}>{getAnantaCharacterDescription(character, locale)}</p></section> : <>
      <section><h2 className="mb-3 text-xl font-semibold">{c.reviewed} ({reviewed.length})</h2><ul className="space-y-3">{reviewed.map(entry => <li key={entry.id} className="rounded-lg border border-game-border p-4"><Link href={`/ananta/characters/${entry.id}` as '/'} className="font-semibold text-game-primary">{getAnantaCharacterName(entry, locale)} / {locale === 'zh' ? entry.nameEn : entry.name}</Link><p className="mt-2 text-sm" lang={locale === 'zh' ? 'zh' : 'en'}>{getAnantaCharacterDescription(entry, locale)}</p></li>)}</ul></section>
      <section><h2 className="mb-3 text-xl font-semibold">{c.pending} ({pending.length})</h2><ul className="space-y-3">{pending.map(entry => <li key={entry.id} className="rounded-lg border border-game-border p-4"><Link href={`/ananta/characters/${entry.id}` as '/'} className="font-semibold text-game-primary">{getAnantaCharacterName(entry, locale)}</Link><p className="mt-2 text-sm" lang={locale === 'zh' ? 'zh' : 'en'}>{getAnantaCharacterDescription(entry, locale)}</p></li>)}</ul></section>
      {legacy.length > 0 && <section><h2 className="mb-3 text-xl font-semibold">{c.legacy} ({legacy.length})</h2><ul className="flex flex-wrap gap-4">{legacy.map(entry => <li key={entry.id}><Link href={`/ananta/characters/${entry.id}` as '/'} className="text-game-text-muted underline">{getAnantaCharacterName(entry, locale)}</Link></li>)}</ul></section>}
    </>}
    <section className="rounded-lg border border-game-border bg-game-surface p-5"><h2 className="mb-3 text-xl font-semibold">{c.limitTitle}</h2><p>{c.limit}</p><p className="mt-3">{c.availability}</p></section>
    <section><h2 className="mb-3 text-xl font-semibold">{c.sources}</h2><ul className="space-y-2 text-game-primary"><li><a href="https://ananta.163.com/index.html" rel="noopener noreferrer" target="_blank">{c.sourceCN}</a></li><li><a href="https://www.anantagame.com/" rel="noopener noreferrer" target="_blank">{c.sourceGlobal}</a></li><li><a href="https://store.steampowered.com/app/4814120/ANANTA/" rel="noopener noreferrer" target="_blank">{c.sourceSteam}</a></li></ul></section>
    {character && <section><h2 className="mb-3 text-xl font-semibold">{c.faq}</h2>{character.faq.map((faq, i) => <details key={i} className="mb-3 rounded-lg border border-game-border p-4"><summary className="cursor-pointer font-semibold">{locale === 'zh' ? faq.questionZh : faq.question}</summary><p className="mt-3" lang={locale === 'zh' ? 'zh' : 'en'}>{locale === 'zh' ? faq.answerZh : faq.answer}</p></details>)}</section>}
    <nav><h2 className="mb-3 text-xl font-semibold">{c.guide}</h2><ul className="space-y-2 text-game-primary"><li><Link href="/ananta/characters">{c.roster}</Link></li><li><Link href="/ananta/tier-list">{c.tier}</Link></li><li><Link href="/ananta/guides/esper-progression-guide">{c.progress}</Link></li><li><Link href="/ananta/guides/team-building-guide">{c.teams}</Link></li></ul></nav>
  </article>;
}
