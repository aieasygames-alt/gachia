import type { SupportedLocale } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';

const text = (locale: SupportedLocale, zh: string, en: string, ja: string) => locale === 'zh' ? zh : locale === 'ja' ? ja : en;

export function Hi3LegacyStigmaSources({ id, locale }: { id: string; locale: SupportedLocale }) {
  const philosopher = id === 'weeping-philosopher';
  const sources = philosopher ? [['CN 9.0', '165337'], [text(locale, '套装名称与装备补给', 'Set name and Equipment Supply', 'セット名・装備補給'), '167237'], [text(locale, '已结束的承辉之星', 'Historical login event', '終了済みログイン'), '165295']]
    : [['CN 9.0', '165337'], [text(locale, 'CN 9.2：回归名单已更新', 'CN v9.2: updated returnee list', '中国9.2：復帰対象の更新'), '167468']];
  return <aside data-hi3-legacy-stigma-source={id} className="mt-4 border-t border-game-border pt-4 text-sm leading-6 text-game-text-muted">
    <p>{text(locale, '2026年11月29日对照国服全文与Global英文9.0核验。历史获取记录不代表当前可领取；日本服正式名称未核，采用中文原名。各部位和套装倍率尚未收录。', 'Checked November 29, 2026 against full CN notices and Global English v9.0. Historical acquisition is not proof of a current claim. JP official names are unverified and retain CN originals. Piece effects and set multipliers are not recorded.', '2026年11月29日に中国版全文とGlobal英語9.0を照合。過去の入手記録は現在の受取を保証しません。日本版正式名は未確認のため中国語原名を表示。部位効果・セット倍率は未収録です。')}</p>
    <div className="mt-2 flex flex-wrap gap-4 text-game-primary">{sources.map(([label, source]) => <a key={source} href={`https://bh3.mihoyo.com/news/694/${source}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{label}</a>)}<a href="https://honkaiimpact3.hoyoverse.com/global/en-us/news/165770" target="_blank" rel="noopener noreferrer" className="hover:underline">Global 9.0 (EN)</a></div>
    <nav aria-label={text(locale, '圣痕关联资料', 'Related stigma records', '聖痕関連資料')} className="mt-3 flex flex-wrap gap-4 text-game-primary">
      {philosopher ? <><Link href="/hi3/characters/fenghuang-of-vicissitude" className="hover:underline">{text(locale, '浮生·渡尘之羽', 'Fenghuang of Vicissitude', '浮生·渡尘之羽（中国版名称）')}</Link><Link href="/hi3/items/weeping-philosopher-stigma-option" className="hover:underline">{text(locale, '9.0历史自选箱', 'V9.0 historical option box', '9.0過去の選択箱')}</Link><Link href="/hi3/items/source-prism" className="hover:underline">{text(locale, '根源棱镜', 'Source Prism', '根源棱镜')}</Link><Link href="/hi3/items/ether-fuel" className="hover:underline">{text(locale, '以太燃素', 'Ether Fuel', '以太燃素')}</Link></> : <Link href="/hi3/guides/new-returning-captain-route" className="hover:underline">{text(locale, '当前区服与回归路线', 'Current server and returnee route', '現在のサーバー・復帰ルート')}</Link>}
    </nav>
  </aside>;
}
