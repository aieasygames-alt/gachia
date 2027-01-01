import type { SupportedLocale } from '@gachia/core';
import { ROCO_PROFILE_PUBLICATION, getRocoJinieProfile, type RocoJinieProfile } from '@gachia/data/cms/roco-profiles';
import { rocoLegacyCharacterEntries } from '@gachia/data/games/roco/character-review';
import { Link } from '@/lib/i18n/navigation';
import { RocoCommunityProfile } from './roco-community-profile';

export const ROCO_JINIE_COPY = {
  zh: { title: '国际服精灵资料：官网展示与历史条目', intro: '按国际服官网展示整理英日名称、属性标签、体型范围与简介。当前收录Dimo、Meevy、Sparka、Cerulla、Vargyr、Duckiji六只，不是完整图鉴；其他旧条目仍待逐项核对。', checked: '来源核对日', official: '官网基础资料', names: '官方英日名称', element: '官网属性标签', height: '官网身高范围', weight: '官网体重范围', about: '官网简介', sources: '官方来源', image: '查看官网形象原图', imageNote: '形象来源为官网精灵选择器图片；本站未重新发布旧画像。素材权利归权利人所有。', scope: '这里的身高、体重是官网展示范围，不是战斗面板。简介不代表具体技能、进化路线或强度。国际服测试已结束，当前可获得性和正式版规则仍待公告。', legacy: '其他历史条目（待核实）', legacyNote: '以下地址仅保留历史记录，名称、形象与国际服身份尚未确认。', overview: '官网6只精灵总览', calendar: '测试日历与历史档案', back: '返回精灵资料目录', unavailable: '官网基础资料暂不可用，请查看官方页面。' },
  en: { title: 'Global Jinies: Official Showcases and Legacy Entries', intro: 'EN/JA names, type labels, size ranges and descriptions from the global website. Dimo, Meevy, Sparka, Cerulla, Vargyr and Duckiji are covered here; this is not a full roster. Other legacy entries still need individual checks.', checked: 'Sources checked', official: 'Official-site basic profile', names: 'Official EN/JA names', element: 'Website type labels', height: 'Website height range', weight: 'Website weight range', about: 'Website description', sources: 'Official sources', image: 'View the original official image', imageNote: 'The image source is the official Jini selector. Earlier site artwork is not republished. Asset rights remain with their holders.', scope: 'Height and weight are website showcase ranges, not combat stats. Descriptions do not establish skills, evolution paths or rankings. The global test is closed; current availability and launch rules await announcements.', legacy: 'Other legacy entries (unverified)', legacyNote: 'These URLs retain historical records; their names, artwork and global identities remain unconfirmed.', overview: 'Six official Jini showcases', calendar: 'Test calendar and archive', back: 'Back to Jini profiles', unavailable: 'Official-site profiles are unavailable. Please consult the official website.' },
  ja: { title: '国際版ジニ資料：公式紹介と過去の項目', intro: '国際版公式サイトの英日名、タイプ表記、体格範囲、紹介文を整理。現在はディーモ・ニャーブ・スパーカ・ポワワ・デモルガ・ダッキージの6体で、全図鑑ではありません。他の過去項目は個別確認待ちです。', checked: '出典確認日', official: '公式サイトの基本情報', names: '公式英日名', element: '公式サイトのタイプ表記', height: '公式サイトの身長範囲', weight: '公式サイトの体重範囲', about: '公式紹介文', sources: '公式出典', image: '公式画像の原本を見る', imageNote: '画像出典は公式ジニ選択欄です。本站の過去画像は再掲載せず、素材の権利は各権利者に帰属します。', scope: '身長・体重は公式紹介の範囲で、戦闘ステータスではありません。紹介文からスキル、進化先、強さは確定しません。国際版テストは終了済みで、現在の入手可否と正式版のルールは続報待ちです。', legacy: 'その他の過去項目（未確認）', legacyNote: '以下は過去の記録用URLです。名称・画像・国際版の同一性は未確認です。', overview: '公式紹介6体のまとめ', calendar: 'テスト日程と過去の記録', back: 'ジニ資料一覧へ', unavailable: '公式基本情報を表示できません。公式サイトをご確認ください。' },
};
const name = (p: RocoJinieProfile, locale: SupportedLocale) => locale === 'ja' ? `${p.nameJa} / ${p.nameEn}` : `${p.nameEn} / ${p.nameJa}`;
export function rocoJinieMetadata(locale: SupportedLocale, id: string) {
  const profile = getRocoJinieProfile(id);
  if (!profile) return null;
  const title = `${name(profile, locale)} — ${ROCO_JINIE_COPY[locale].official}`;
  const description = profile.description[locale];
  const canonical = `https://gachia.com/${locale}/roco/characters/${id}`;
  return { title, description, robots: { index: false, follow: true }, alternates: { canonical }, openGraph: { title, description, url: canonical } };
}
export function RocoJinieProfile({ profile, locale }: { profile: RocoJinieProfile; locale: SupportedLocale }) {
  const copy = ROCO_JINIE_COPY[locale];
  return <article data-roco-jinie-profile={profile.id}>
    <h1 className="mb-2 text-2xl font-bold text-game-text">{name(profile, locale)}</h1>
    <p className="mb-6 text-xs text-game-text-muted">{copy.official} · {copy.checked}: <time dateTime={profile.checkedAt}>{profile.checkedAt}</time></p>
    <dl className="mb-6 grid gap-4 rounded-md border border-game-border bg-game-surface p-5 sm:grid-cols-2">{[
      [copy.names, `${profile.nameEn} / ${profile.nameJa}`], [copy.element, `${profile.elementEn} / ${profile.elementJa}`],
      [copy.height, profile.height], [copy.weight, profile.weight],
    ].map(([label, value]) => <div key={label}><dt className="mb-1 text-xs text-game-text-muted">{label}</dt><dd className="text-sm text-game-text">{value}</dd></div>)}</dl>
    <h2 className="mb-2 text-lg font-semibold text-game-text">{copy.about}</h2>
    <p className="mb-6 max-w-3xl text-sm leading-relaxed text-game-text-muted">{profile.description[locale]}</p>
    <aside className="mb-6 rounded-md border border-game-border bg-game-surface p-4 text-sm leading-relaxed text-game-text-muted">{copy.scope}</aside>
    <section className="mb-6"><h2 className="mb-3 font-semibold text-game-text">{copy.sources}</h2><div className="mb-3 flex flex-wrap gap-4 text-sm text-game-primary underline">
      <a href={profile.sourceEn} target="_blank" rel="noopener noreferrer">Official website (EN)</a><a href={profile.sourceJa} target="_blank" rel="noopener noreferrer">公式サイト (JA)</a>
      <a href={profile.imageSource} target="_blank" rel="noopener noreferrer">{copy.image}</a>
    </div><p className="text-xs text-game-text-muted">{copy.imageNote}</p></section>
    <RocoCommunityProfile id={profile.id} locale={locale} />
    <div className="flex flex-wrap gap-4 text-sm text-game-primary underline"><Link href="/roco/characters">{copy.back}</Link><Link href="/roco/guides/jinies-guide">{copy.overview}</Link><Link href="/roco/events">{copy.calendar}</Link></div>
  </article>;
}
export function RocoJinieIndex({ locale }: { locale: SupportedLocale }) {
  const copy = ROCO_JINIE_COPY[locale];
  const profiles = ROCO_PROFILE_PUBLICATION?.records.map(record => record.structuredValue) ?? [];
  return <div data-roco-jinie-index><h1 className="mb-3 text-2xl font-bold text-game-text">{copy.title}</h1><p className="mb-6 max-w-3xl text-sm leading-relaxed text-game-text-muted">{copy.intro}</p>
    {!ROCO_PROFILE_PUBLICATION && <p className="mb-6 text-game-text-muted">{copy.unavailable}</p>}
    <div className="mb-8 grid gap-4 sm:grid-cols-2">{profiles.map(profile => <Link key={profile.id} href={`/roco/characters/${profile.id}`} className="rounded-md border border-game-border bg-game-surface p-5 hover:border-game-primary"><h2 className="mb-2 font-semibold text-game-text">{name(profile, locale)}</h2><p className="mb-3 text-sm leading-relaxed text-game-text-muted">{profile.description[locale]}</p><p className="text-xs text-game-text-muted">{profile.elementEn} / {profile.elementJa} · {copy.checked}: {profile.checkedAt}</p></Link>)}</div>
    <section className="mb-6 rounded-md border border-game-border p-4"><h2 className="mb-2 font-semibold text-game-text">{copy.legacy}</h2><p className="mb-4 text-sm text-game-text-muted">{copy.legacyNote}</p><div className="flex flex-wrap gap-4">{rocoLegacyCharacterEntries.filter(entry => !profiles.some(profile => profile.id === entry.id)).map(entry => <Link key={entry.id} href={`/roco/characters/${entry.id}`} className="text-sm text-game-primary underline">{entry.id}</Link>)}</div></section>
    <div className="flex flex-wrap gap-4 text-sm text-game-primary underline"><Link href="/roco/guides/jinies-guide">{copy.overview}</Link><Link href="/roco/events">{copy.calendar}</Link></div>
  </div>;
}
