import type { SupportedLocale } from '@gachia/core';
import { anantaWeapons, getAnantaWeaponName, isReviewedAnantaWeapon } from '@gachia/data/games/ananta/weapons';
import type { AnantaWeapon } from '@gachia/data/games/ananta/types';
import { Link } from '@/lib/i18n/navigation';

const sources = [
  ['中文官网', 'https://ananta.163.com/index.html'],
  ['Global official site', 'https://www.anantagame.com/'],
  ['Steam', 'https://store.steampowered.com/app/4814120/ANANTA/'],
  ['2025-09-24', 'https://www.anantagame.com/news/official/20250924/41397_1261256.html'],
  ['2025-10-24', 'https://www.anantagame.com/news/preview/20251024/43186_1266859.html'],
  ['2026-08-27', 'https://ananta.163.com/news/preview/20260827/43140_1312473.html'],
];

export function anantaWeaponMetadata(locale: SupportedLocale, weapon?: AnantaWeapon) {
  const zh = locale === 'zh';
  const title = weapon
    ? `${getAnantaWeaponName(weapon, locale)} — ${zh ? '历史武器资料待核验' : 'Legacy weapon record: unconfirmed'}`
    : zh ? '无限大武器资料核验进度' : 'Ananta Weapon Records: Review Progress';
  const reviewedCount = anantaWeapons.filter(isReviewedAnantaWeapon).length;
  const pendingCount = anantaWeapons.length - reviewedCount;
  const description = weapon
    ? zh ? '此为对应关系待核验的历史武器记录。旧数值、战斗效果与获取说法已撤下；保留原名称和网址用于历史查找，暂不据此安排抽取或培养。'
      : 'This legacy weapon record awaits reliable official correspondence. Unsupported stats, effects and acquisition claims have been withdrawn. The label and URL remain for historical lookup; do not use it to plan pulls or investment.'
    : zh ? `历史名称不代表官方已确认武器。已排查${reviewedCount}条，旧数值、战斗效果与获取说法已撤下，${pendingCount > 0 ? `其余${pendingCount}条待审查` : '全部历史条目已完成本轮初审，对应关系仍待官方依据'}；暂不据此安排抽取或培养。`
      : `Historical labels do not establish official weapons. ${reviewedCount} records have had unsupported stats, effects and acquisition claims withdrawn; ${pendingCount > 0 ? `${pendingCount} await review` : 'all historical records have completed initial triage, with official correspondence still unconfirmed'}. Do not use these records to plan pulls or investment.`;
  return { title, description, robots: { index: false, follow: true }, alternates: { canonical: `https://gachia.com/${locale}/ananta/weapons${weapon ? `/${weapon.id}` : ''}` }, openGraph: { title, description } };
}

export function AnantaWeaponReview({ locale, weapon }: { locale: SupportedLocale; weapon?: AnantaWeapon }) {
  const zh = locale === 'zh';
  const reviewed = anantaWeapons.filter(isReviewedAnantaWeapon);
  const pending = anantaWeapons.filter(w => !isReviewedAnantaWeapon(w));
  const description = anantaWeaponMetadata(locale, weapon).description;
  return <article data-ananta-weapon-review className="space-y-6">
    <nav className="text-sm text-game-text-muted"><Link href={'/ananta/weapons' as '/'}>{zh ? '无限大武器资料' : 'Ananta weapon records'}</Link></nav>
    <h1 className="text-2xl font-bold text-game-text">{weapon ? getAnantaWeaponName(weapon, locale) : zh ? '无限大武器资料核验进度' : 'Ananta Weapon Records: Review Progress'}</h1>
    <p className="text-sm text-game-text-muted">{zh ? '核验日期：2026年12月1日' : 'Reviewed December 1, 2026'}{locale === 'ja' ? ' · English fallback' : ''}</p>
    <p className="rounded-lg border border-game-border bg-game-surface p-4 leading-relaxed">{description}</p>
    {weapon ? <>
      <section className="space-y-3"><h2 className="text-lg font-semibold">{zh ? '资料状态：对应关系待核验' : 'Record status: identity unconfirmed'}</h2>
        <p className="text-sm text-game-text-muted">{weapon.id} · {weapon.name} / {weapon.nameEn}</p>
        <p className="leading-relaxed">{zh ? weapon.effectDescription : weapon.effectDescriptionEn}</p>
      </section>
      <section className="space-y-3"><h2 className="text-lg font-semibold">{zh ? '获取方式待依据' : 'Acquisition awaits evidence'}</h2><p>{zh ? weapon.howToObtain : weapon.howToObtainEn}</p></section>
    </> : <>
      {[{ list: reviewed, label: zh ? '已排查：对应待核，旧推荐已撤' : 'Reviewed: unconfirmed, old recommendations withdrawn' }, { list: pending, label: zh ? '历史条目：尚待本轮审查' : 'Legacy records awaiting review' }].filter(group => group.list.length > 0).map(group => <section key={group.label} className="space-y-3">
        <h2 className="text-lg font-semibold">{group.label} ({group.list.length})</h2>
        <ul className="grid gap-3 sm:grid-cols-2">{group.list.map(w => <li key={w.id}><Link className="block rounded-lg border border-game-border p-4 hover:border-game-primary" href={`/ananta/weapons/${w.id}` as '/'}>{getAnantaWeaponName(w, locale)}</Link></li>)}</ul>
      </section>)}
      <p>{pending.length === 0 ? zh ? `${reviewed.length}条历史记录已完成本轮初审，对应关系、机制和获取方式仍待官方依据；不代表已确认${reviewed.length}把官方武器。` : `All ${reviewed.length} historical records have completed initial triage. Identity, mechanics and acquisition still need official evidence; this does not confirm ${reviewed.length} official weapons.` : zh ? '未审条目的旧详情仍需核查。' : 'Old details in pending records still require review.'}</p>
      <p>{zh ? '本目录用于跟踪历史资料修订，不是官方完整武器名单。' : 'This directory tracks legacy record corrections and is not a complete official weapon roster.'}</p>
    </>}
    <section className="space-y-3"><h2 className="text-lg font-semibold">{zh ? '本轮核对来源与边界' : 'Sources and limits of this review'}</h2>
      <p>{zh ? '核对以下六个官方文字页面；尚无足够依据建立这些旧标签与当前官方武器的对应，也未核验客户端或视频逐帧数据。后续取得明确名称对应、机制及获取公告后再补充具体资料。' : 'These six official text pages do not establish a reliable match for the legacy labels. No client testing or frame-by-frame video analysis was performed. Specific records require clear identity, mechanics and acquisition evidence.'}</p>
      <ul className="list-inside list-disc">{sources.map(([label, url]) => <li key={url}><a className="text-game-primary underline" href={url}>{label}</a></li>)}</ul>
    </section>
    <div className="flex gap-4 text-game-primary"><Link href={'/ananta/guides/gear-system-guide' as '/'}>{zh ? '装备系统核验说明' : 'Equipment system review'}</Link><Link href={'/ananta/characters' as '/'}>{zh ? '人物资料' : 'Character records'}</Link></div>
  </article>;
}
