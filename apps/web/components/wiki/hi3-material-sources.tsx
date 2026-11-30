import type { SupportedLocale } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';

const reviewed = new Set(['source-prism', 'ether-fuel', 'weeping-philosopher-stigma-option', 'honkai-shard']);
const text = (locale: SupportedLocale, zh: string, en: string, ja: string) => locale === 'zh' ? zh : locale === 'ja' ? ja : en;

export function Hi3MaterialSources({ id, locale }: { id: string; locale: SupportedLocale }) {
  if (!reviewed.has(id)) return null;
  const shard = id === 'honkai-shard';
  const historicalBox = id === 'weeping-philosopher-stigma-option';
  const sources = shard ? [['CN 9.0', 'https://bh3.mihoyo.com/news/694/165337']] : historicalBox
    ? [['CN 9.0', 'https://bh3.mihoyo.com/news/694/165337'], [text(locale, '承辉之星：已结束', 'Historical CN login event', '終了済み中国版ログイン'), 'https://bh3.mihoyo.com/news/694/165295'], [text(locale, '9.2：另一种自选箱', 'V9.2: a different option box', '9.2：別の選択箱'), 'https://bh3.mihoyo.com/news/694/167420']]
    : [['CN 9.0', 'https://bh3.mihoyo.com/news/694/165337'], ['CN 9.2', 'https://bh3.mihoyo.com/news/694/167468']];
  return <aside data-hi3-material-source className="my-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-6 text-game-text-muted">
    <p>{shard ? text(locale, '2026年11月29日对照国服9.0全文与Global英文9.0核验三分结晶名称。活动奖励为历史记录，不证明当前可领取。星级、日本服正式名、兑换比例与养成数量未核验。', 'Checked November 29, 2026: CN v9.0 and Global English v9.0 support 三分结晶 / Honkai Shard. Event rewards are historical, not a current claim. Star count, JP official name, conversion ratios and upgrade quantities remain unverified.', '2026年11月29日に中国9.0全文とGlobal英語9.0から三分结晶／Honkai Shardを照合。イベントは過去の記録で、現在の受取は未確認。星数・日本版正式名・交換比率・育成必要数は未確認です。') : text(locale, '2026年11月29日对照国服9.0、9.2全文与独立登录公告核验；Global英文9.0用于英文名称对照。日本服正式译名与各服当前库存另核。星级未核验，页面不显示装饰星级。', 'Checked November 29, 2026 against full CN v9.0/v9.2 and login notices; Global English v9.0 supports English terminology. Official JP names and each server’s live inventory need separate checks. Star count is unverified; decorative stars are omitted.', '2026年11月29日に中国版9.0・9.2全文とログイン告知を確認。英語名称はGlobal英語9.0を参照。日本版正式名と各サーバーの現在の在庫は別途確認が必要です。星数未確認のため装飾の星は表示しません。')}</p>
    <div className="mt-3 flex flex-wrap gap-4 text-game-primary">
      {sources.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="hover:underline">{label}</a>)}
      <a href="https://honkaiimpact3.hoyoverse.com/global/en-us/news/165770" target="_blank" rel="noopener noreferrer" className="hover:underline">Global 9.0 (EN)</a>
    </div>
    <nav aria-label={text(locale, '材料与圣痕关联', 'Related materials and stigmata', '関連素材・聖痕')} className="mt-4 flex flex-wrap gap-4 text-game-primary">
      <Link href="/hi3/items/source-prism" className="hover:underline">{text(locale, '根源棱镜', 'Source Prism', '根源棱镜（中国版名称）')}</Link>
      <Link href="/hi3/items/ether-fuel" className="hover:underline">{text(locale, '以太燃素', 'Ether Fuel', '以太燃素（中国版名称）')}</Link>
      <Link href="/hi3/items/weeping-philosopher-stigma-option" className="hover:underline">{text(locale, '9.0泣之哲人箱（历史）', 'V9.0 Weeping Philosopher box (historical)', '9.0泣之哲人箱（履歴）')}</Link>
      <Link href="/hi3/version#stigma-william-herschel" className="hover:underline">{text(locale, '9.2威廉·赫歇尔圣痕', 'CN v9.2 威廉·赫歇尔 stigma', '中国9.2威廉·赫歇尔聖痕')}</Link>
    </nav>
  </aside>;
}
