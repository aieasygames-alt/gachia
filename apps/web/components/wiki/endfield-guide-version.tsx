import type { SupportedLocale } from '@gachia/core';
import { endfieldGuideVersion } from '@/lib/endfield-guide-version';

export function EndfieldGuideVersionNotice({ version, locale }: { version: string; locale: SupportedLocale }) {
  const archived = /historical|pioneer test archive/i.test(version);
  const label = archived
    ? { zh: '历史参考', en: 'Historical reference', ja: '過去の参考' }[locale]
    : { zh: '版本状态', en: 'Version status', ja: 'バージョン状況' }[locale];
  const notice = archived
    ? { zh: '历史测试资料，当前卡池、活动和规则请查看官方公告。', en: 'Historical test material. Use official notices for current banners, events, and rules.', ja: '過去のテスト資料です。現在のバナー、イベント、ルールは公式告知をご確認ください。' }[locale]
    : { zh: '卡池、活动和数值可能变化，请以游戏内或官方公告为最终依据。', en: 'Banners, events, and values can change; confirm final details in the client or official notices.', ja: 'バナー、イベント、数値は変わる可能性があるためゲーム内説明や公式告知をご確認ください。' }[locale];
  return <div data-endfield-version-status className="mb-6 rounded-md border border-game-border bg-game-surface px-4 py-3 text-xs leading-relaxed text-game-text-muted">
    <strong className="mr-1 text-game-text">{label}：</strong>{endfieldGuideVersion(version, locale)}。{notice}
  </div>;
}

export function EndfieldGuideVersionChip({ version, locale }: { version: string; locale: SupportedLocale }) {
  return <span data-endfield-version-scope className="rounded bg-game-surface-alt px-2 py-1">{{ zh: '适用范围', en: 'Version scope', ja: '対応範囲' }[locale]}: {endfieldGuideVersion(version, locale)}</span>;
}
