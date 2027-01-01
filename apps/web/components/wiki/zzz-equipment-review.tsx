import type { SupportedLocale } from '@gachia/core';
import { ZZZ_EQUIPMENT_REVIEWS } from '@gachia/data/cms/zzz-equipment';
import { zzzDriveDiscs, getZzzDriveDiscById, getZzzDriveDiscName } from '@gachia/data/games/zzz/drive-discs';
import { getZzzWeaponById, getZzzWeaponName } from '@gachia/data/games/zzz/weapons';

export function ZzzEquipmentReview({ id, locale }: { id?: string; locale: SupportedLocale }) {
  const review = id ? ZZZ_EQUIPMENT_REVIEWS[id] : undefined;
  if (id && !review) return null;
  const weapon = review?.scope === 'level-60-stats-and-1-star-effect';
  const imageName = review?.image && id ? (weapon ? getZzzWeaponName(getZzzWeaponById(id)!, locale) : getZzzDriveDiscName(getZzzDriveDiscById(id)!, locale)) : undefined;
  const text = locale === 'zh'
    ? weapon
      ? '面板为60级满级数据；被动为1星效果，仅对应特性的角色可触发。本次核验名称、面板与效果，未做角色伤害对比。'
      : `本次核验站内${zzzDriveDiscs.length}套驱动盘的国服名称、两件套及四件套效果。角色搭配仍待实测，暂不展示旧稿推荐；不代表已收录全部新套装。`
    : locale === 'ja'
      ? weapon
        ? 'Lv.60の最大ステータス、1-starの効果を掲載。対応する特性のエージェント専用。中国版資料の確認であり、ダメージ比較は未実施です。'
        : `掲載中${zzzDriveDiscs.length}セットの中国版名称と2/4セット効果を確認。名称は中国版表記を含み、効果は翻訳です。編成の実測と新セットの網羅は未完了です。`
      : weapon
        ? 'Level 60 maximum stats; 1-star effect, for agents with the matching specialty only. Name, stats and effects checked against the CN reference; no character damage comparison performed.'
        : `CN names and 2pc/4pc effects checked for the ${zzzDriveDiscs.length} listed sets. Some names retain CN labels; effects are translated from the CN reference. Builds need testing, and newer sets may be missing.`;
  return (
    <aside data-zzz-equipment-review className="my-4 rounded-lg border border-game-border bg-game-surface p-4 text-sm text-game-text-muted">
      {imageName && <img src={review!.image} alt={imageName} width={160} height={160} className="mb-3 h-40 w-40 object-contain" />}
      <p>{text}</p>
      {review?.note && <p className="mt-2">{review.note[locale]}</p>}
      <p className="mt-2">
        {locale === 'zh' ? '核验日期' : locale === 'ja' ? '確認日' : 'Checked'}: {review?.checkedAt ?? '2026-12-03'} ·{' '}
        <a className="text-game-primary underline" href={review?.source ?? 'https://baike.mihoyo.com/zzz/wiki/channel/map/2/46'} target="_blank" rel="noopener noreferrer">
          {locale === 'zh' ? '来源：绳网情报站（社区共建）' : 'Source: 绳网情报站 (community wiki)'}
        </a>
      </p>
      {review?.secondarySources?.map((source) => <p key={source} className="mt-2"><a href={source} target="_blank" rel="noopener noreferrer" className="text-game-primary underline">{locale === 'zh' ? '交叉核验：Gachabase 3.4正式版（独立数据库）' : locale === 'ja' ? '照合：Gachabase Ver.3.4正式版（独立DB）' : 'Cross-check: Gachabase v3.4 release (independent database)'}</a></p>)}
      {review?.officialSources && <p className="mt-2 flex flex-wrap gap-3">{review.officialSources.map((source, index) => <a key={source} className="text-game-primary underline" href={source} target="_blank" rel="noopener noreferrer">{['官网公告（中文）', 'Official notice (EN)', '公式告知（日本語）'][index]}</a>)}</p>}
    </aside>
  );
}
