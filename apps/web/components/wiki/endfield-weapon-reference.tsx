import type { SupportedLocale } from '@gachia/core';
import { exemplarReference } from '@gachia/data/games/endfield/weapon-reference';

export function EndfieldWeaponReference({ locale }: { locale: SupportedLocale }) {
  const text = (zh: string, en: string, ja: string) => ({ zh, en, ja })[locale];
  return <section data-endfield-weapon-reference className="mt-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm">
    <h2 className="mb-2 text-lg font-semibold">{text('典范：属性与突破参考', 'Exemplar: stats and breakthroughs', '典范：ステータスと突破の参考')}</h2>
    <p className="mb-3 text-game-text-muted">{text(
      '核验于2026年11月28日，适用国服。属性卡为1级基础攻击和技能1阶数值，不含基质激活效果。森空岛玩家维护 WIKI 提供数值参考，最终以游戏内说明为准。',
      'Checked November 28, 2026 for mainland China. Cards show level 1 base ATK and rank 1 skills, excluding matrix activation. Values follow the player-maintained SKLAND wiki; confirm against the game client.',
      '2026年11月28日に中国版資料を確認。カードはLv.1基礎攻撃力・スキルランク1で、基質の活性効果を含みません。プレイヤー編集の森空島WIKIを参照し、最終的にはゲーム内説明をご確認ください。')}
    </p>
    <a className="text-game-primary underline" href={exemplarReference.source} target="_blank" rel="noopener noreferrer">{text('来源：森空岛「典范」', 'Source: SKLAND「典范」', '出典：森空島「典范」')}</a>
    <div className="mt-3 overflow-x-auto"><table className="w-full text-left"><caption className="mb-2 text-left font-medium">{text('基础攻击力（不含技能加成）', 'Base ATK (before skill bonuses)', '基礎攻撃力（スキル加算前）')}</caption>
      <thead><tr><th className="p-2">{text('等级', 'Level', 'レベル')}</th><th className="p-2">{text('基础攻击力', 'Base ATK', '基礎攻撃力')}</th></tr></thead>
      <tbody>{exemplarReference.attack.map(([level, atk]) => <tr key={level} className="border-t border-game-border"><td className="p-2">{level}</td><td className="p-2">{atk}</td></tr>)}</tbody>
    </table></div>
    <div className="mt-4 overflow-x-auto"><table className="w-full text-left"><caption className="mb-2 text-left font-medium">{text('突破消耗（不含升级经验消耗）', 'Breakthrough costs (leveling EXP excluded; CN material names)', '突破素材（レベル上げ経験値を除く・中国版素材名）')}</caption>
      <thead><tr><th className="p-2">{text('阶段', 'Stage', '段階')}</th><th className="p-2">{text('材料', 'Materials', '素材')}</th></tr></thead>
      <tbody>{exemplarReference.breakthroughs.map(row => <tr key={row.level} className="border-t border-game-border"><td className="whitespace-nowrap p-2">{row.level}</td><td className="p-2">{row.materials}</td></tr>)}</tbody>
    </table></div>
    <p className="mt-3 text-game-text-muted">{text('使用思路：仅适用于双手剑干员；关注物理伤害以及战技、终结技命中后的叠层覆盖。是否值得兑换，还需结合已有武器和队伍，本文不作全角色最优推荐。', 'Use with great-sword operators. Consider Physical DMG and stack uptime from battle-skill and ultimate hits. Exchange value depends on your weapons and team; this is not a best-in-slot ranking.', '両手剣オペレーター向け。物理ダメージと戦技・終結技命中後のスタック維持を考慮してください。交換の優先度は手持ちと編成次第です。')}</p>
  </section>;
}
