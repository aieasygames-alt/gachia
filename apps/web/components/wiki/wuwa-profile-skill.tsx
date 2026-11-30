import type { WuWaSkillBase } from '@gachia/data/games/wuwa/types';
import type { SupportedLocale } from '@gachia/core';

export function WuWaProfileSkill({ skill, label, locale }: { skill: WuWaSkillBase; label: string; locale: SupportedLocale }) {
  const en = locale !== 'zh';
  return <details className="group rounded-lg border border-game-border bg-game-surface">
    <summary className="cursor-pointer px-4 py-3"><span className="mr-2 text-xs text-game-primary">[{label}]</span><span className="font-medium">{en ? skill.nameEn : skill.name}</span></summary>
    <div className="space-y-4 border-t border-game-border p-4 text-sm leading-relaxed text-game-text-muted">
      <p lang={en ? 'en' : 'zh-Hans'} className="whitespace-pre-line">{en ? skill.descriptionEn : skill.description}</p>
      {!!skill.attributes?.length && <div className="overflow-x-auto" tabIndex={0} aria-label={en ? 'Skill values, levels 1 to 10' : '技能1至10级数值'}>
        <table className="w-full whitespace-nowrap text-left text-xs"><caption className="mb-2 text-left">{en ? 'Skill levels 1–10 · HP-based entries are marked HP' : '技能1–10级 · 标注“生命”的项目按生命计算'}</caption>
          <thead><tr><th className="p-2">{en ? 'Attribute' : '项目'}</th>{Array.from({length: 10}, (_, i) => <th key={i} className="p-2">Lv.{i + 1}</th>)}</tr></thead>
          <tbody>{skill.attributes.map(row => <tr key={row.label} className="border-t border-game-border"><th className="p-2 font-normal">{en ? row.labelEn : row.label}{(en ? row.unitEn : row.unit) && ` (${en ? row.unitEn : row.unit})`}</th>{row.values.map((value, i) => <td key={i} className="p-2 tabular-nums">{value}</td>)}</tr>)}</tbody>
        </table>
      </div>}
    </div>
  </details>;
}
