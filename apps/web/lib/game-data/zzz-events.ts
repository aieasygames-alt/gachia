import { ZZZ_CURRENT } from '@gachia/data/cms/zzz-current';
import type { SupportedLocale } from '@gachia/core';

export type ZzzEventStatus = 'action' | 'watch' | 'planning';

export type ZzzEvent = {
  id: string;
  status: ZzzEventStatus;
  title: Record<SupportedLocale, string>;
  summary: Record<SupportedLocale, string>;
  action: Record<SupportedLocale, string>;
  href: string;
  source: Record<SupportedLocale, string>;
  updatedAt: string;
};

export const ZZZ_EVENT_UPDATED_AT = ZZZ_CURRENT.updatedAt;

// Keep live claims and unconfirmed preview information separate by status.
export const ZZZ_EVENTS: ZzzEvent[] = [
  {
    id: 'code-check',
    status: 'action',
    title: { zh: '现有兑换码与邮件检查', en: 'Check current codes and mail', ja: '既存コードとメール確認' },
    summary: { zh: '先核对兑换码来源、区服和有效性，再检查邮件。3.4节目码已于11月22日23:59:59（UTC+8）失效，不输入未核验字符串。', en: 'Verify code sources, region and validity before checking mail. v3.4 program codes expired November 22 at 23:59:59 UTC+8; do not enter unverified strings.', ja: 'コード出典・地域・有効性を確認してからメールを確認します。v3.4番組コードは11月22日23:59:59（UTC+8）に失効しました。未確認文字列は入力しません。' },
    action: { zh: '检查可领资源', en: 'Check claimable resources', ja: '受取可能な資源を確認' },
    href: '/zzz/redeem-codes',
    source: { zh: '站内兑换码状态维护', en: 'Gachia code-status maintenance', ja: 'サイト内コード状態管理' },
    updatedAt: ZZZ_EVENT_UPDATED_AT,
  },
  {
    id: 'roster-plan',
    status: 'action',
    title: { zh: '双队角色池检查', en: 'Two-team roster check', ja: '二編成の手持ち確認' },
    summary: { zh: '先标记已拥有代理人，找出能直接组出的队伍和缺失位，再决定当前资源投向。', en: 'Mark owned agents first, find immediately buildable teams and missing slots, then decide where current resources go.', ja: '所持エージェントを選び、今組める編成と不足枠を確認してから資源の行き先を決めます。' },
    action: { zh: '检查队伍缺口', en: 'Check roster gaps', ja: '編成不足を確認' },
    href: '/zzz/teams',
    source: { zh: '站内角色池与配队数据', en: 'Gachia roster and team data', ja: 'サイト内手持ち・編成データ' },
    updatedAt: ZZZ_EVENT_UPDATED_AT,
  },
  {
    id: 'progression-plan',
    status: 'planning',
    title: { zh: '菲林与养成资源安排', en: 'Polychrome and progression planning', ja: 'ポリクロームと育成資源計画' },
    summary: { zh: '抽取前先记录菲林、加密母带、保底和两队缺位；不要为未公布目标暂停已有代理人的核心技、技能、音擎和驱动盘养成。', en: 'Before pulling, record Polychromes, Encrypted Master Tapes, pity, and two-team gaps. Do not pause Core Skills, skills, W-Engines, or Drive Disc work for unannounced targets.', ja: '抽選前はポリクローム、暗号化マスターテープ、天井、二編成の不足を記録します。未発表目標のために既存エージェントのコア、スキル、音動機、ドライブ育成を止めません。' },
    action: { zh: '规划资源', en: 'Plan resources', ja: '資源を計画' },
    href: '/zzz/calculator',
    source: { zh: '站内规划工具', en: 'Gachia planning tools', ja: 'サイト内計画ツール' },
    updatedAt: ZZZ_EVENT_UPDATED_AT,
  },
  {
    id: 'version-watch', status: 'action', title: ZZZ_CURRENT.title, summary: ZZZ_CURRENT.summary,
    action: { zh: '查看国服版本与预约', en: 'Open CN version and reservation', ja: '中国版現況と事前登録' },
    href: '/zzz/guides/v3-3-special-program-prep-guide',
    source: { zh: '国服官网', en: 'CN official homepage', ja: '中国公式サイト' },
    updatedAt: ZZZ_EVENT_UPDATED_AT,
  },
];

export const ZZZ_EVENT_STATUS_COPY: Record<ZzzEventStatus, Record<SupportedLocale, string>> = {
  action: { zh: '现在可做', en: 'Do now', ja: '今やる' },
  planning: { zh: '资源路线', en: 'Resource route', ja: '資源ルート' },
  watch: { zh: '等待官方确认', en: 'Await official confirmation', ja: '公式確認待ち' },
};
