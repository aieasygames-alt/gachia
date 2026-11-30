import type { SupportedLocale } from '@gachia/core';
import type { WuWaCharacterProfile, ProfileCost } from '@gachia/data/games/wuwa/profiles';

export function WuWaCultivationReference({ profile, locale }: { profile: WuWaCharacterProfile; locale: SupportedLocale }) {
  const en = locale !== 'zh';
  const materials = (costs: ProfileCost[]) => costs.map(cost => {
    const item = profile.cultivation.items.find(item => item.id === cost.id);
    return `${(en ? item?.nameEn : item?.name) ?? cost.id} ×${cost.quantity.toLocaleString('en-US')}`;
  }).join(' / ');
  return <div className="space-y-4 text-sm leading-relaxed text-game-text-muted" data-wuwa-cultivation-reference>
    <p>{en ? 'Ascension and skill costs from the 3.8 community database. Character EXP, leveling credits, weapons and Echoes are excluded. Each skill row below is for ONE of the five upgradeable skills; passive and stat nodes are separate.' : '以下为3.8社区数据库中的突破及技能消耗，不含角色经验、经验升级贝币、武器与声骸。技能表按五项可升级技能中的单项计算；固有技能与属性节点另计。'}</p>
    <div className="overflow-x-auto"><table className="w-full text-left"><caption className="mb-2 text-left font-medium text-game-text">{en ? 'Ascension stages (unlocked level cap)' : '突破阶段（解锁等级上限）'}</caption><tbody>{profile.cultivation.ascensions.map(phase => <tr key={phase.atLevel} className="border-t border-game-border"><th className="whitespace-nowrap p-2 font-normal">{phase.atLevel} → {phase.maxLevel}</th><td className="p-2">{materials(phase.materials)}</td></tr>)}</tbody></table></div>
    <details className="rounded-lg border border-game-border p-3"><summary className="cursor-pointer font-medium text-game-text">{en ? 'Single-skill upgrade costs, 1–10' : '单项技能1–10级逐级消耗'}</summary><table className="mt-3 w-full text-left"><tbody>{profile.cultivation.skills[0]!.steps.map(step => <tr key={step.to} className="border-t border-game-border"><th className="whitespace-nowrap p-2 font-normal">{step.from} → {step.to}</th><td className="p-2">{materials(step.materials)}</td></tr>)}</tbody></table></details>
    <details className="rounded-lg border border-game-border p-3"><summary className="cursor-pointer font-medium text-game-text">{en ? 'Passive and stat node costs (10 nodes)' : '固有技能与属性节点消耗（10项）'}</summary><ul className="mt-3 space-y-2">{profile.cultivation.nodes.map(node => <li key={node.id}>{en ? node.nameEn : node.name}：{materials(node.materials)}</li>)}</ul></details>
    <details className="rounded-lg border border-game-border p-3"><summary className="cursor-pointer font-medium text-game-text">{en ? 'Material names and acquisition descriptions' : '材料名称与获取说明'}</summary><ul className="mt-3 space-y-3">{profile.cultivation.items.map(item => <li key={item.id}><strong className="text-game-text">{en ? item.nameEn : item.name}</strong>：{en ? item.sourceEn : item.source}</li>)}</ul></details>
  </div>;
}
