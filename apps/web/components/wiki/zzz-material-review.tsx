import type { SupportedLocale } from '@gachia/core';
import type { ZzzMaterial } from '@gachia/data/games/zzz/types';
import { getZzzMaterialName } from '@gachia/data/games/zzz/items';
import { Link } from '@/lib/i18n/navigation';
import { buildLocalizedAlternates } from '@/lib/seo-metadata';

const t = (locale: SupportedLocale, zh: string, en: string, ja: string) => ({ zh, en, ja })[locale];
const localized = (v: ZzzMaterial, field: 'source' | 'usage' | 'unlock' | 'reviewNote', locale: SupportedLocale) =>
  (locale === 'zh' ? v[field] : locale === 'ja' ? v[`${field}Ja`] : v[`${field}En`]) ?? v[field];

export function isReviewedZzzMaterial(v: unknown): v is ZzzMaterial {
  return !!v && typeof v === 'object' && 'reviewScope' in v && v.reviewScope === 'name-acquisition-and-use';
}

export function zzzMaterialMetadata(v: ZzzMaterial, locale: SupportedLocale) {
  const name = getZzzMaterialName(v, locale);
  const title = t(locale, `${name} — 绝区零3.4来源与核心技用途`, `${name} — ZZZ v3.4 Sources & Core Skill Use`, `${name} — ゼンゼロ3.4入手先・コアスキル素材`);
  const description = [localized(v, 'source', locale), localized(v, 'usage', locale), t(locale, '阶段需求与解锁前置待核，暂不提供计算器估算。', 'Stage costs and unlock prerequisites await review; calculator estimates remain disabled.', '段階別必要数・開放前提は未確認。計算機の見積もりは停止中。')].join(' ');
  return { title, description, alternates: buildLocalizedAlternates(locale, l => `/${l}/zzz/items/${v.id}`, ['zh', 'en', 'ja']), openGraph: { title, description, url: `https://gachia.com/${locale}/zzz/items/${v.id}`, images: [{ url: `https://gachia.com${v.image}` }] } };
}

export function ZzzMaterialReview({ material: v, locale }: { material: ZzzMaterial; locale: SupportedLocale }) {
  const name = getZzzMaterialName(v, locale);
  return <article className="space-y-6">
    <nav className="text-sm text-game-text-muted"><Link href="/zzz/items" className="text-game-primary underline">{t(locale, '材料图鉴', 'Materials', '素材図鑑')}</Link> / {name}</nav>
    <header className="flex items-center gap-4 rounded-lg border border-game-border bg-game-surface p-5">
      {/* Same-origin image retained from the reviewed community material entry. */}
      <img src={v.image} alt={name} width={112} height={112} className="h-24 w-24 object-contain" />
      <div><h1 className="text-2xl font-bold text-game-text">{name}</h1><p className="mt-2 text-sm text-game-text-muted">{t(locale, '3.4新增 · 核验', 'Added in v3.4 · Checked', 'Ver.3.4追加・確認日')} {v.checkedAt}</p><p className="mt-1 text-sm text-game-text-muted">{v.rarity === 5 ? 'S' : 'A'} · {t(locale, '核心技材料', 'Core Skill material', 'コアスキル素材')}</p></div>
    </header>
    {(['source', 'usage', 'unlock', 'reviewNote'] as const).map(field => <section key={field} className="rounded-lg border border-game-border bg-game-surface p-5"><h2 className="mb-3 text-lg font-semibold text-game-text">{({ source: t(locale, '获取途径', 'Acquisition', '入手先'), usage: t(locale, '用途', 'Use', '用途'), unlock: t(locale, '解锁条件的核验范围', 'Unlock verification scope', '開放条件の確認範囲'), reviewNote: t(locale, '角色需求与数量边界', 'Agent needs and quantity limits', '必要キャラと数量の確認範囲') })[field]}</h2><p className="text-sm leading-7 text-game-text-muted">{localized(v, field, locale)}</p>{field === 'reviewNote' && <div className="mt-3 flex flex-wrap gap-4">{v.communityCharacters?.map(id => <Link key={id} href={`/zzz/characters/${id}`} className="text-sm text-game-primary underline">{id === 'robin' ? t(locale, '知更鸟', 'Robin', 'ロビン') : t(locale, '挽昼', 'Sunbringer', 'サンブリンガー')}</Link>)}</div>}</section>)}
    <section className="rounded-lg border border-game-border bg-game-surface p-5"><h2 className="mb-3 text-lg font-semibold">{t(locale, '来源与适用范围', 'Sources and scope', '出典と適用範囲')}</h2><p className="mb-3 text-sm leading-7 text-game-text-muted">{t(locale, '官方公告核对名称及挑战来源；用途、角色关联与图像来自社区资料。单次掉落、阶段需求及刷取效率未实测。', 'Official notices verify names and challenge sources. Uses, agent mappings and images reference community entries. Drops, stage costs and farming efficiency have not been tested.', '正式名と挑戦の入手先は公式更新内容で確認。用途・キャラ対応・画像はコミュニティ資料を参照。ドロップ、段階別費用、効率は未実測です。')}</p><div className="flex flex-wrap gap-4 text-sm text-game-primary underline"><a href={v.officialSources?.[locale]} target="_blank" rel="noopener noreferrer">{t(locale, '官方3.4更新说明', 'Official v3.4 update', '公式Ver.3.4更新内容')}</a><a href={v.communitySource} target="_blank" rel="noopener noreferrer">{t(locale, '社区材料词条', 'Community material entry', 'コミュニティ素材ページ')}</a><a href="https://baike.mihoyo.com/zzz/wiki/content/2293/detail" target="_blank" rel="noopener noreferrer">{t(locale, '社区知更鸟养成总计', 'Community Robin progression total', 'コミュニティのロビン育成総計')}</a></div></section>
    <Link href="/zzz/guides/v3-4-materials-farming-guide" className="block rounded-lg border border-game-border bg-game-surface p-5 text-game-primary underline">{t(locale, '3.4资源获取指南：补给、材料与新驱动盘', 'v3.4 progression route: supplies, materials and new discs', 'Ver.3.4育成ガイド：補給・素材・新ディスク')}</Link>
  </article>;
}
