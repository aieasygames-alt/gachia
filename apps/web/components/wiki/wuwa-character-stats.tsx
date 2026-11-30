import type { SupportedLocale } from '@gachia/core';
import type { WuWaCharacter } from '@gachia/data/games/wuwa/types';
import { formatWuWaStat } from '@/lib/wuwa-tools';

const fields = ['hp', 'atk', 'def', 'energy', 'critRate', 'critDmg'] as const;

function label(key: typeof fields[number], locale: SupportedLocale) {
  if (key === 'energy') return locale === 'zh' ? '能量' : locale === 'ja' ? 'エネルギー' : 'Energy';
  return { hp: 'HP', atk: 'ATK', def: 'DEF', critRate: 'CRIT Rate', critDmg: 'CRIT DMG' }[key];
}

export function WuWaStatsGrid({ stats, locale, detail = false }: { stats: WuWaCharacter['stats']; locale: SupportedLocale; detail?: boolean }) {
  return <div className={detail ? 'grid gap-3 sm:grid-cols-2 md:grid-cols-3' : 'grid grid-cols-3 gap-3'}>
    {fields.map(key => <div key={key} className={detail ? 'rounded-lg border border-game-border bg-game-surface p-3' : 'rounded-lg border border-game-border bg-game-surface-alt p-3 text-center'}>
      <div className="text-xs text-game-text-muted">{label(key, locale)}</div>
      <div className="text-lg font-bold text-game-text">{formatWuWaStat(stats?.[key], locale, key === 'critRate' || key === 'critDmg')}</div>
    </div>)}
  </div>;
}

export function WuWaStatsComparisonRows({ statsA, statsB, locale }: { statsA: WuWaCharacter['stats']; statsB: WuWaCharacter['stats']; locale: SupportedLocale }) {
  return <>{fields.map(key => <tr key={key} className="border-b border-game-border/50">
    <td className="py-2 px-3 text-xs text-game-text-muted">{label(key, locale)}</td>
    {[statsA, statsB].map((stats, index) => <td key={index} className="py-2 px-3 text-center text-xs text-game-text">
      {formatWuWaStat(stats?.[key], locale, key === 'critRate' || key === 'critDmg')}
    </td>)}
  </tr>)}</>;
}
