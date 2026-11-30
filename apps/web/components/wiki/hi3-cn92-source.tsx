import type { SupportedLocale } from '@gachia/core';

export function Hi3CN92Source({ locale, image, weapon = false }: { locale: SupportedLocale; image?: string; weapon?: boolean }) {
  const caption = weapon
    ? { zh: '国服官方装备补给排期原图：9.2更新后至2027年1月8日12:00。图中圣痕属于同池推荐装备，不能将圣痕锻造材料套用为武器成本。', en: 'Original CN equipment-Supply schedule: v9.2 update to January 8, 2027 at 12:00. Stigmata shown are in the same pool; their forging materials are not the weapon’s cost.', ja: '中国版公式装備補給の原図：9.2更新後から2027年1月8日12:00まで。同じ補給の聖痕素材を武器の鍛造費に流用しないでください。' }
    : { zh: '国服官方薇塔协同补给图。图中12张装备卡要求前60次补给中每10次返2张，并非登录直接赠送；获取薇塔的养成奖励另计。', en: 'Official CN Vita AstralOp Supply banner. The pictured 12 cards require 2 returned per 10 pulls within the first 60; this is not a login grant. Vita’s acquisition growth reward is separate.', ja: '中国版公式の薇塔協同補給画像。12枚は最初の60回中10回ごとに2枚返還する条件付きで、ログイン配布ではありません。獲得育成報酬は別です。' };
  return <aside className="my-6 rounded-lg border border-game-border bg-game-surface p-4 text-sm leading-6 text-game-text-muted">
    {image && <figure className="mb-4"><img src={image} alt={caption[locale]} width={weapon ? 774 : 1190} height={weapon ? 227 : 247} className="h-auto w-full rounded" /><figcaption className="mt-2">{caption[locale]}</figcaption></figure>}
    <p>{locale === 'zh' ? '来源：国服9.2官方公告，2026年11月29日核验。本文不代表Global/日本服已同步；未核正式译名保留中文原名，图片权利归米哈游及相应权利人。' : locale === 'ja' ? '出典：中国版9.2公式告知、2026年11月29日確認。Global・日本版への適用は未確認です。未確認の正式名称は中国語原名を使用し、画像の権利はmiHoYoほか各権利者に帰属します。' : 'Sources: official CN v9.2 notices, checked November 29, 2026. This does not establish Global/JP availability. Unchecked localized names retain Chinese originals; image rights belong to miHoYo and their respective owners.'}</p>
    <div className="mt-2 flex flex-wrap gap-4">{[['CN 9.2', '167468'], ['Vita / 薇塔', '167436'], ['覆羽终端', '167423']].map(([label, id]) => <a key={id} href={`https://bh3.mihoyo.com/news/694/${id}`} target="_blank" rel="noopener noreferrer" className="text-game-primary hover:underline">{label}</a>)}</div>
  </aside>;
}
