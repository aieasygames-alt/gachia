import type { SupportedLocale } from '@gachia/core';

// currentVersion also contains legacy editorial notes. Only recognized version
// scopes may be shown to readers; review notes belong in the audit records.
export function endfieldGuideVersion(raw: string, locale: SupportedLocale): string {
  const text = (zh: string, en: string, ja: string) => ({ zh, en, ja })[locale];
  if (/historical|pioneer test archive/i.test(raw)) {
    return text('先行测试历史资料', 'Pioneer Test archive', '先行テストの過去資料');
  }
  if (raw.includes('穿越甚大蘑境与你相逢')) {
    return text('国服「穿越甚大蘑境与你相逢」', 'Mainland China:「穿越甚大蘑境与你相逢」', '中国版「穿越甚大蘑境与你相逢」');
  }
  if (raw === '国服浸蓝作战结束与兑换期') {
    return text('国服「浸蓝测试作战」已结束；兑换期限见正文', 'Mainland China: 浸蓝 challenge ended; exchange deadline below', '中国版「浸藍テスト作戦」は終了・交換期限は本文参照');
  }
  if (raw === '国服丹青渡历史版本回顾') {
    return text('国服「丹青渡」历史回顾（已进入后续版本）', 'Mainland China: Danqingdu retrospective (superseded version)', '中国版「丹青渡」の振り返り（後続バージョンに移行済み）');
  }
  if (raw.includes('丹青渡')) {
    return text('国服「丹青渡」（10月15日公告）', 'Mainland China:「丹青渡」(October 15 notice)', '中国版「丹青渡」（10月15日告知）');
  }
  if (raw === '国服基础机制参考') {
    return text('国服基础机制参考（精确数值以当前说明为准）', 'Mainland China fundamentals (confirm exact values in the current client)', '中国版の基礎知識（正確な数値は現行のゲーム内説明を確認）');
  }
  if (/damage-planning|gear-planning/.test(raw)) {
    return text('机制规划参考，当前数值待核实', 'Planning reference; current values need verification', '仕組みの参考資料・現行数値は要確認');
  }
  return text('版本范围待核实', 'Version scope needs verification', '対応バージョンは要確認');
}
