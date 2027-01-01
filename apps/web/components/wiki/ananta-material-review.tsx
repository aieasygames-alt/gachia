import type { SupportedLocale } from '@gachia/core';
import { anantaMaterials, getAnantaMaterialName, getAnantaMaterialReviewSource, isReviewedAnantaMaterial } from '@gachia/data/games/ananta/items';
import type { AnantaMaterial } from '@gachia/data/games/ananta/types';
import { Link } from '@/lib/i18n/navigation';

const sources = [
  ['中文官网', 'https://ananta.163.com/index.html'],
  ['Global official site', 'https://www.anantagame.com/'],
  ['Steam', 'https://store.steampowered.com/app/4814120/ANANTA/'],
  ['2025-09-24', 'https://www.anantagame.com/news/official/20250924/41397_1261256.html'],
  ['2025-10-24', 'https://www.anantagame.com/news/preview/20251024/43186_1266859.html'],
  ['2026-08-27', 'https://ananta.163.com/news/preview/20260827/43140_1312473.html'],
];

export function anantaMaterialMetadata(locale: SupportedLocale, material?: AnantaMaterial) {
  const zh = locale === 'zh';
  const reviewed = anantaMaterials.filter(isReviewedAnantaMaterial).length;
  const pending = anantaMaterials.length - reviewed;
  const title = material
    ? `${getAnantaMaterialName(material, locale)} — ${zh ? '历史材料资料待核验' : 'Legacy material record: unconfirmed'}`
    : zh ? '无限大材料资料核验进度' : 'Ananta Material Records: Review Progress';
  const description = material
    ? zh ? '此历史材料标签的官方对应与用途待核验。旧分类、星级、获取说法和培养推荐已撤下；原名称和网址保留用于历史查找，暂不据此安排资源投入。'
      : 'The official identity and uses of this legacy material label remain unconfirmed. Old categories, rarity, acquisition claims and upgrade advice have been withdrawn. The label and URL remain for historical lookup; do not plan investment from this record.'
    : zh ? pending > 0
      ? `历史材料资料已排查${reviewed}条，对应与用途待核；其余${pending}条尚待审查。目录保留原名称和网址，不代表官方完整材料名单。`
      : `全部${reviewed}条历史材料已完成初审，官方对应与用途仍待核验。目录保留原名称和网址，不代表官方完整材料名单。`
      : pending > 0
        ? `${reviewed} legacy material records reviewed, with identity and uses unconfirmed; ${pending} await review. Historical labels and URLs are retained. This is not a complete official material list.`
        : `All ${reviewed} historical material records have completed initial triage; official identities and uses remain unconfirmed. Historical labels and URLs are retained. This is not a complete official material list.`;
  return { title, description, robots: { index: false, follow: true }, alternates: { canonical: `https://gachia.com/${locale}/ananta/items${material ? `/${material.id}` : ''}` }, openGraph: { title, description } };
}

export function AnantaMaterialReview({ locale, material }: { locale: SupportedLocale; material?: AnantaMaterial }) {
  const zh = locale === 'zh';
  const reviewed = anantaMaterials.filter(isReviewedAnantaMaterial);
  const pending = anantaMaterials.filter(m => !isReviewedAnantaMaterial(m));
  return <article data-ananta-material-review className="space-y-6">
    <nav className="text-sm text-game-text-muted"><Link href={'/ananta/items' as '/'}>{zh ? '无限大材料资料' : 'Ananta material records'}</Link></nav>
    <h1 className="text-2xl font-bold text-game-text">{material ? getAnantaMaterialName(material, locale) : zh ? '无限大材料资料核验进度' : 'Ananta Material Records: Review Progress'}</h1>
    <p className="text-sm text-game-text-muted">{zh ? '核验日期：2026年12月1日' : 'Reviewed December 1, 2026'}{locale === 'ja' ? ' · English fallback' : ''}</p>
    <p className="rounded-lg border border-game-border bg-game-surface p-4 leading-relaxed">{anantaMaterialMetadata(locale, material).description}</p>
    {material ? <>
      <section className="space-y-3"><h2 className="text-lg font-semibold">{zh ? '资料状态：对应与用途待核验' : 'Record status: identity and uses unconfirmed'}</h2>
        <p className="text-sm text-game-text-muted">{material.id} · {material.name} / {material.nameEn}</p>
        <p className="leading-relaxed">{getAnantaMaterialReviewSource(material, locale)}</p>
        {['nova-city-specialty', 'trigger-permit'].includes(material.id) && <p>{zh ? '采集点、刷新周期、许可用途、解锁门槛与交易规则均需官方说明。旧名称和获取标签不足以推导地图路线、奖励条件或兑换比例。' : 'Gathering locations, refresh cycles, permit uses, unlock conditions and exchange rules require official documentation. Historical names and acquisition labels do not establish map routes, reward conditions or exchange ratios.'}</p>}
      </section>
      <section className="space-y-3"><h2 className="text-lg font-semibold">{zh ? '培养资料需哪些依据' : 'Evidence needed for upgrade planning'}</h2>
        <p>{zh ? '旧记录未提供具体经验数值、货币金额、兑换或合成比例、突破及技能消耗数量。历史名称不能作为货币用途、经验收益、稀有度或兑换效率依据；角色突破、技能提升和体力刷取路线也不能从历史标签推导。周常重置、掉落次数与技能投入同样需要明确规则支持。Boss名称、属性、掉率与刷取成本也不能由历史名称推导。周常标签也不能确认开放时间、奖励刷新或领取规则。旧角色需求和配图已停止展示，待明确的官方材料说明、获取规则与消耗表后再恢复。' : 'The old record contained no specific EXP values, currency amounts, exchange or crafting ratios, or ascension and skill costs. The historical label does not establish currency uses, EXP yield, rarity or exchange efficiency. Ascension, skill upgrades and stamina routes cannot be inferred from the label. Weekly resets, drop limits and skill investment also require explicit rules. Boss names, attributes, drop rates and farming costs also cannot be inferred from historical names. A weekly label alone does not confirm availability windows, reward resets or claim rules. Old character requirements and images are no longer displayed; restoring them requires official material descriptions, acquisition rules and cost tables.'}</p>
      </section>
    </> : <>
      {[{ list: reviewed, label: zh ? '已排查：对应与用途待核' : 'Reviewed: identity and uses unconfirmed' }, { list: pending, label: zh ? '历史条目：尚待本轮审查' : 'Legacy records awaiting review' }].filter(g => g.list.length > 0).map(group => <section key={group.label} className="space-y-3">
        <h2 className="text-lg font-semibold">{group.label} ({group.list.length})</h2>
        <ul className="grid gap-3 sm:grid-cols-2">{group.list.map(m => <li key={m.id}><Link className="block rounded-lg border border-game-border p-4 hover:border-game-primary" href={`/ananta/items/${m.id}` as '/'}>{getAnantaMaterialName(m, locale)}</Link></li>)}</ul>
      </section>)}
      <p>{pending.length > 0
        ? zh ? '未审条目的旧详情仍需核查。目录不展示旧星级、分类或掉落来源，暂不据此制定培养计划。' : 'Old details in pending records still require review. This directory omits old rarity, categories and drop sources; do not use it for upgrade planning.'
        : zh ? '历史材料已全部完成初审；这表示旧内容已检查，不代表官方身份、用途或获取方式已核实。目录不展示旧星级、分类或掉落来源，暂不据此制定培养计划。' : 'Initial triage is complete for the historical material records. This confirms that the old content was checked; official identities, uses and acquisition methods still need evidence. This directory omits old rarity, categories and drop sources; do not use it for upgrade planning.'}</p>
    </>}
    <section className="space-y-3"><h2 className="text-lg font-semibold">{zh ? '本轮核对来源与边界' : 'Sources and limits of this review'}</h2>
      <p>{zh ? '核对以下六个官方文字页面，尚无足够依据建立这些旧标签与当前官方材料的对应。未进行客户端测试或视频逐帧分析；未找到明确对应不等于材料不存在或已被删除。后续以明确名称、用途与获取公告补充。' : 'These six official text pages do not establish a reliable correspondence for the legacy labels. No client testing or frame-by-frame video analysis was performed. A missing match does not prove that a material does not exist or was removed. Further details require explicit identity, uses and acquisition evidence.'}</p>
      <ul className="list-inside list-disc">{sources.map(([label, url]) => <li key={url}><a className="text-game-primary underline" href={url}>{label}</a></li>)}</ul>
    </section>
    <div className="flex flex-wrap gap-4 text-game-primary"><Link href={'/ananta/guides/esper-progression-guide' as '/'}>{zh ? '培养系统核验说明' : 'Progression system review'}</Link><Link href={'/ananta/guides/farming-efficiency-guide' as '/'}>{zh ? '资源规划核验说明' : 'Resource planning review'}</Link><Link href={'/ananta/characters' as '/'}>{zh ? '人物资料' : 'Character records'}</Link></div>
  </article>;
}
