import type { SupportedLocale } from '@gachia/core';
import { Link } from '@/lib/i18n/navigation';

const text = (locale: SupportedLocale, zh: string, en: string, ja: string) => locale === 'zh' ? zh : locale === 'ja' ? ja : en;

export function Hi3CN92GearLinks({ locale }: { locale: SupportedLocale }) {
  return <nav aria-label={text(locale, '国服9.2装备关联', 'Related CN v9.2 gear', '中国版9.2関連装備')} className="my-4 flex flex-wrap gap-4 text-sm text-game-primary">
    <Link href="/hi3/weapons/fuyu-terminal" className="hover:underline">{text(locale, '覆羽终端本体', '覆羽终端 — base weapon', '覆羽终端・本体')}</Link>
    <Link href="/hi3/weapons/fuyu-terminal-pri-arm" className="hover:underline">{text(locale, '覆羽终端·掌中度星（超限）', '覆羽终端·掌中度星 — PRI-ARM', '覆羽终端·掌中度星・超限')}</Link>
    <Link href="/hi3/version#stigma-william-herschel" className="hover:underline">{text(locale, '威廉·赫歇尔圣痕', '威廉·赫歇尔 — stigma set', '威廉·赫歇尔・聖痕')}</Link>
  </nav>;
}

export function Hi3CN92GearSources({ locale, kind }: { locale: SupportedLocale; kind: 'pri-arm' | 'stigma' }) {
  return <aside data-hi3-cn92-gear-source className="my-4 rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-6 text-game-text-muted">
    <p>{text(locale, '依据国服9.2全文、装备补给及旧日来客官方公告，2026年11月29日核验。Global/日本服适用情况与正式译名需另核，未核名称保留中文原名。', 'Checked November 29, 2026 against official CN v9.2, equipment-Supply and login notices. Global/JP applicability and official localized names need separate checks; unverified names retain Chinese originals.', '中国版9.2全文・装備補給・ログイン公式告知を2026年11月29日確認。Global・日本版への適用と正式訳名は別途確認が必要です。未確認名称は中国語原名を保持します。')}</p>
    <p className="mt-2">{kind === 'pri-arm'
      ? text(locale, '超限武器的星级、完整技能倍率和锻造材料数量未核验。补给排期图展示本体及圣痕，不作为超限武器立绘。', 'PRI-ARM star count, full multipliers and forging quantities remain unverified. The Supply schedule depicts the base weapon and stigmata; it is not PRI-ARM artwork.', '超限の星数・全倍率・鍛造素材数は未確認です。補給日程画像は本体と聖痕を示し、超限武器の画像ではありません。')
      : text(locale, '自选箱只选一件；单件圣痕锻造成本不可套用到武器。各部位与套装效果尚未收录。', 'The option box selects one piece. Per-piece stigma forging costs do not apply to weapons. Individual-piece and set effects are not recorded.', '選択箱は1部位です。聖痕1部位の素材を武器費用に流用しないでください。各部位・セット効果は未収録です。')}</p>
    <div className="mt-2 flex flex-wrap gap-4 text-game-primary">{[['CN 9.2', '167468'], [text(locale, '装备补给与超限', 'Equipment Supply / PRI-ARM', '装備補給・超限'), '167423'], [text(locale, '旧日来客登录', 'Login option box', 'ログイン選択箱'), '167420']].map(([label, id]) => <a key={id} href={`https://bh3.mihoyo.com/news/694/${id}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{label}</a>)}</div>
    <Hi3CN92GearLinks locale={locale} />
  </aside>;
}
