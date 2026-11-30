import type { SupportedLocale } from '@gachia/core';

export type WuWaEventStatus = 'action' | 'planning' | 'watch';

export type WuWaEvent = {
  id: string;
  status: WuWaEventStatus;
  title: Record<SupportedLocale, string>;
  summary: Record<SupportedLocale, string>;
  action: Record<SupportedLocale, string>;
  href: string;
  source: Record<SupportedLocale, string>;
  updatedAt: string;
};

export const WUWA_EVENT_UPDATED_AT = '2026-11-27';

// Exported from Payload2532 official CN schedule.
export const WUWA_EVENTS: WuWaEvent[] = [
  {
    "id": "cms-2532-0",
    "status": "action",
    "title": {
      "zh": "第二索拉：未名之梦",
      "en": "第二索拉：未名之梦 (CN)",
      "ja": "第二索拉：未名之梦（中国版）"
    },
    "summary": {
      "zh": "3.8更新后至12月21日11:59（服务器时间）。已进入公布窗口，检查养成与结局进度",
      "en": "CN server time: 3.8更新后至12月21日11:59. See the English CN guide for scope and eligibility.",
      "ja": "中国版サーバー時刻：3.8更新后至12月21日11:59。日本版の日程は別途確認。"
    },
    "action": {
      "zh": "查看来源与规则",
      "en": "Read source and rules",
      "ja": "出典と条件"
    },
    "href": "/wuwa/guides/banner-schedule-guide",
    "source": {
      "zh": "官方3.8版本内容说明5779",
      "en": "Official CN notice5779",
      "ja": "中国版公式告知5779"
    },
    "updatedAt": "2026-11-27"
  },
  {
    "id": "cms-2532-1",
    "status": "action",
    "title": {
      "zh": "拉海洛方块·逆转",
      "en": "拉海洛方块·逆转 (CN)",
      "ja": "拉海洛方块·逆转（中国版）"
    },
    "summary": {
      "zh": "11月19日04:00至12月3日03:59（服务器时间）。优先检查未领取奖励；早于当日卡池结束",
      "en": "CN server time: 11月19日04:00至12月3日03:59. See the English CN guide for scope and eligibility.",
      "ja": "中国版サーバー時刻：11月19日04:00至12月3日03:59。日本版の日程は別途確認。"
    },
    "action": {
      "zh": "查看来源与规则",
      "en": "Read source and rules",
      "ja": "出典と条件"
    },
    "href": "/wuwa/guides/banner-schedule-guide",
    "source": {
      "zh": "官方3.8版本内容说明5779",
      "en": "Official CN notice5779",
      "ja": "中国版公式告知5779"
    },
    "updatedAt": "2026-11-27"
  },
  {
    "id": "cms-2532-2",
    "status": "action",
    "title": {
      "zh": "昔梦赠礼",
      "en": "昔梦赠礼 (CN)",
      "ja": "昔梦赠礼（中国版）"
    },
    "summary": {
      "zh": "3.8更新后至12月21日03:59（服务器时间）。逐日签到，不能把全部奖励写成登录一次即得",
      "en": "CN server time: 3.8更新后至12月21日03:59. See the English CN guide for scope and eligibility.",
      "ja": "中国版サーバー時刻：3.8更新后至12月21日03:59。日本版の日程は別途確認。"
    },
    "action": {
      "zh": "查看来源与规则",
      "en": "Read source and rules",
      "ja": "出典と条件"
    },
    "href": "/wuwa/guides/banner-schedule-guide",
    "source": {
      "zh": "官方3.8版本内容说明5779",
      "en": "Official CN notice5779",
      "ja": "中国版公式告知5779"
    },
    "updatedAt": "2026-11-27"
  },
  {
    "id": "cms-2532-3",
    "status": "planning",
    "title": {
      "zh": "呜呜企划·整备",
      "en": "呜呜企划·整备 (CN)",
      "ja": "呜呜企划·整备（中国版）"
    },
    "summary": {
      "zh": "12月3日10:00至12月17日03:59（服务器时间）。尚未开始；届时完成每日任务换取呜呜邮币",
      "en": "CN server time: 12月3日10:00至12月17日03:59. See the English CN guide for scope and eligibility.",
      "ja": "中国版サーバー時刻：12月3日10:00至12月17日03:59。日本版の日程は別途確認。"
    },
    "action": {
      "zh": "查看来源与规则",
      "en": "Read source and rules",
      "ja": "出典と条件"
    },
    "href": "/wuwa/guides/banner-schedule-guide",
    "source": {
      "zh": "官方3.8版本内容说明5779",
      "en": "Official CN notice5779",
      "ja": "中国版公式告知5779"
    },
    "updatedAt": "2026-11-27"
  },
  {
    "id": "cms-2532-4",
    "status": "planning",
    "title": {
      "zh": "梦野寻奇",
      "en": "梦野寻奇 (CN)",
      "ja": "梦野寻奇（中国版）"
    },
    "summary": {
      "zh": "12月3日10:00至12月21日03:59（服务器时间）。尚未开始；战斗活动与称号奖励分别核对",
      "en": "CN server time: 12月3日10:00至12月21日03:59. See the English CN guide for scope and eligibility.",
      "ja": "中国版サーバー時刻：12月3日10:00至12月21日03:59。日本版の日程は別途確認。"
    },
    "action": {
      "zh": "查看来源与规则",
      "en": "Read source and rules",
      "ja": "出典と条件"
    },
    "href": "/wuwa/guides/banner-schedule-guide",
    "source": {
      "zh": "官方3.8版本内容说明5779",
      "en": "Official CN notice5779",
      "ja": "中国版公式告知5779"
    },
    "updatedAt": "2026-11-27"
  },
  {
    "id": "cms-2532-5",
    "status": "planning",
    "title": {
      "zh": "风之所向",
      "en": "风之所向 (CN)",
      "ja": "风之所向（中国版）"
    },
    "summary": {
      "zh": "12月7日04:00至12月21日03:59（服务器时间）。尚未开始，不写成当前可领取",
      "en": "CN server time: 12月7日04:00至12月21日03:59. See the English CN guide for scope and eligibility.",
      "ja": "中国版サーバー時刻：12月7日04:00至12月21日03:59。日本版の日程は別途確認。"
    },
    "action": {
      "zh": "查看来源与规则",
      "en": "Read source and rules",
      "ja": "出典と条件"
    },
    "href": "/wuwa/guides/banner-schedule-guide",
    "source": {
      "zh": "官方3.8版本内容说明5779",
      "en": "Official CN notice5779",
      "ja": "中国版公式告知5779"
    },
    "updatedAt": "2026-11-27"
  }
];

export const WUWA_EVENT_STATUS_COPY: Record<WuWaEventStatus, Record<SupportedLocale, string>> = {
  action: { zh: '现在可做', en: 'Do now', ja: '今やる' },
  planning: { zh: '排查与规划', en: 'Check and plan', ja: '確認と計画' },
  watch: { zh: '临近开启再核验', en: 'Verify near start', ja: '開始前に再確認' },
};
