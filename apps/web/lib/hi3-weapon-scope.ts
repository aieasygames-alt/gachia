import type { SupportedLocale } from '@gachia/core';

export const hi3WeaponScope: Record<SupportedLocale, string> = {
  zh: '本页整理 Global 英文及国服官方公告，不代表当前客户端效果或可用状态已核实。飞游星、覆羽终端及琉璃朱燧本体/超限中文名已按国服公告核对，其余未核名称及日文名称沿用现有资料；名称、星级和版本标签不是当前获取状态证明。',
  en: 'Global English and CN official announcement summary, not verified current client effects or availability. The Chinese names of Volatile Sparkler, 覆羽终端 and both Vermillion forms are checked against CN notices; other unchecked names and Japanese labels remain provisional. Names, rarity and version labels do not prove current availability.',
  ja: 'Global英語版・中国版公式告知の概要です。現在のクライアントでの効果や利用可能な状態は未確認です。Volatile Sparkler・覆羽终端・琉璃朱燧本体と超限の中国語名は照合済み。他の未確認名称・日本語名は暫定です。名称・レア度・バージョン表記は現在の入手可否を証明しません。',
};

export function hi3WeaponMetadata(locale: SupportedLocale, name?: string) {
  const title = { zh: '崩坏3武器公告摘要', en: 'HI3 Weapon Announcement Summary', ja: '崩壊3rd 武器告知の概要' }[locale];
  // Put the boundary first; never truncate it behind a long entity name or body.
  const description = {
    zh: 'Global 英文及国服公告摘要；当前客户端效果与可用状态未核验，飞游星、覆羽终端及琉璃朱燧本体/超限中文名已核，其余未核名称待核对。仅整理公告中的武器资料，不提供已验证的技能数值、配装或获取保证。',
    en: 'Global/CN notice summary. Current effects, availability and unchecked localized names are unverified. Announcement data only; no verified stats or builds.',
    ja: 'Global英語版・中国版の告知概要。現在の効果・入手可否、未照合の名称・日本語名は暫定です。告知資料のみを整理し、検証済みの性能数値や育成・入手を保証するものではありません。',
  }[locale];
  return { title: name ? `${title} — ${name}` : title, description };
}

export const hi3WeaponSearchScope: Record<SupportedLocale, string> = {
  zh: '公告资料；未核译名、当前效果/可用状态待核验',
  en: 'Announcement data; unchecked localized names and current effects/availability unverified',
  ja: '告知資料：未照合の訳名・現在の効果・入手可否は未確認',
};
