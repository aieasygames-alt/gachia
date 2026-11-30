import type { SupportedLocale } from '@gachia/core';

export function WuWaMaterialCoverageNotice({ missingNames, recordedCount, locale }: { missingNames: string[]; recordedCount: number; locale: SupportedLocale }) {
  if (missingNames.length === 0) return null;
  const names = missingNames.join(locale === 'zh' || locale === 'ja' ? '、' : ', ');
  const message = locale === 'zh'
    ? `${names}：材料资料待补，暂不能计算。${recordedCount > 0 ? `下方仅为${recordedCount}名已录入角色的小计，不含待补角色。` : '补齐材料映射后再计算，不将缺失资料记为0。'}`
    : locale === 'ja'
      ? `${names}：素材データ確認中のため計算できません。${recordedCount > 0 ? `以下はデータのある${recordedCount}名のみの小計です。未登録キャラは含みません。` : '素材データの追加後に計算できます。未登録データは0として扱いません。'}`
      : `${names}: material data pending; calculation is unavailable. ${recordedCount > 0 ? `The subtotal below covers only ${recordedCount} characters with recorded mappings and excludes pending characters.` : 'Calculation requires material mappings; missing data is not counted as zero.'}`;
  return <p role="status" className="my-4 rounded-xl border border-game-border bg-game-surface p-4 text-sm leading-relaxed text-game-text-muted">{message}</p>;
}
