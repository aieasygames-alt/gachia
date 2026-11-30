import type { SupportedLocale } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';

const text = (locale: SupportedLocale, zh: string, en: string, ja: string) => locale === 'zh' ? zh : locale === 'ja' ? ja : en;

export function Hi3FenghuangSources({ locale, current }: { locale: SupportedLocale; current?: string }) {
  const links = [
    ['fenghuang-of-vicissitude', '/hi3/characters/fenghuang-of-vicissitude', text(locale, '浮生·渡尘之羽', 'Fenghuang of Vicissitude', '浮生·渡尘之羽（中国版名称）')],
    ['vermillion-liuli', '/hi3/weapons/vermillion-liuli', text(locale, '琉璃朱燧（本体）', 'Vermillion Liuli — base', '琉璃朱燧（本体）')],
    ['vermillion-liuli-full-burn', '/hi3/weapons/vermillion-liuli-full-burn', text(locale, '琉璃朱燧·开（超限）', 'Vermillion Liuli: Full Burn — PRI-ARM', '琉璃朱燧·开（超限）')],
  ] as const;
  return <aside data-hi3-fenghuang-source className="my-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-6 text-game-text-muted">
    <p>{text(locale, '官方来源 · 2026年11月29日核验国服9.0全文、独立装备补给公告及Global 9.0英文术语。浮生·渡尘之羽是既有装甲，9.0新增的是推荐神之键及超限形态。日本服正式名称未核，日文页面采用中文原名。', 'Official sources checked November 29, 2026: CN v9.0, the separate Equipment Supply notice and Global v9.0 English terminology. Fenghuang of Vicissitude is an existing battlesuit; v9.0 added her recommended Divine Key and its PRI-ARM. JP official names are unverified; Japanese pages retain the Chinese originals.', '2026年11月29日に中国9.0全文・独立装備補給告知・Global 9.0英語表記を確認。浮生·渡尘之羽は既存装甲で、9.0追加は推奨神の鍵と超限形態です。日本版正式名称は未確認のため中国語原名を表示します。')}</p>
    <p className="mt-2">{text(locale, '本体4★有公告依据；超限星级、完整技能面板、锻造与升级材料数量未核验。10次4★规则与60次本体保护仅对应国服该期公告，不代表当前补给开放，也不保证超限或指定圣痕。', 'The notice verifies the base weapon as 4-star. PRI-ARM star count, full stats and forging/upgrade quantities remain unverified. The 10-drop 4-star rule and 60-drop base protection belong to that CN notice, not proof of a live banner or a PRI-ARM/chosen-stigma guarantee.', '本体4★は告知確認済み。超限の星数・全性能・鍛造と強化素材数は未確認。10回4★規則・60回本体保護は当該中国版告知の規則で、現在の開催や超限・指定聖痕の保証ではありません。')}</p>
    <div className="mt-2 flex flex-wrap gap-4 text-game-primary">{[
      ['CN 9.0', 'https://bh3.mihoyo.com/news/694/165337'],
      [text(locale, '国服装备补给', 'CN Equipment Supply', '中国版装備補給'), 'https://bh3.mihoyo.com/news/694/167237'],
      ['Global 9.0', 'https://honkaiimpact3.hoyoverse.com/global/en-us/news/165770'],
    ].map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="hover:underline">{label}</a>)}</div>
    <nav aria-label={text(locale, '渡尘之羽与神之键资料', 'Battlesuit and Divine Key records', '装甲と神の鍵資料')} className="mt-3 flex flex-wrap gap-4 text-game-primary">{links.filter(([id]) => id !== current).map(([id, href, label]) => <Link key={id} href={href} className="hover:underline">{label}</Link>)}</nav>
  </aside>;
}
