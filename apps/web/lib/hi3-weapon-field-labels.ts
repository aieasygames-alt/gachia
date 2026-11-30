import type { SupportedLocale } from '@gachia/core';

const pending: Record<SupportedLocale, string> = {
  zh: '资料标签，公告未核实',
  en: 'Existing label; not verified by the announcement',
  ja: '既存の分類・告知では未確認',
};

// Global v9.0 identifies Sparkler; the CN v9.2 Supply notice identifies 覆羽终端.
export function hi3WeaponFieldLabels(id: string, rank: string, type: string, locale: SupportedLocale) {
  const supportedFists = id === 'vermillion-liuli' && rank === '4-star' && type === 'Fists';
  const supported = supportedFists || ['volatile-sparkler', 'fuyu-terminal'].includes(id) && rank === '4-star' && type === 'Drive Core';
  const priArmFists = id === 'vermillion-liuli-full-burn' && rank === 'unverified' && type === 'PRI-ARM Fists';
  const priArmType = id === 'fuyu-terminal-pri-arm' && rank === 'unverified' && type === 'Drive Core';
  const unknownRank = { zh: '星级未核验', en: 'Star count unverified', ja: '星数未確認' }[locale];
  return {
    rank: supported ? rank : rank === 'unverified' ? unknownRank : `${rank} (${pending[locale]})`,
    type: supported || priArmType || priArmFists ? type : `${type} (${pending[locale]})`,
    // Decorative stars otherwise turn an unverified source label into an assertion.
    rarity: supported ? 4 : 0,
  };
}
