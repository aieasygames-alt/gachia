import { APIError, type Access, type CollectionConfig } from 'payload'
import {
  isAllowedLiveSource,
  isLiveContentDate,
  isLiveUpdateGame,
  parseLiveUpdate,
} from './vendor/live-cms/live-updates'

const hasRole = (user: unknown, roles: string[]) => {
  if (!user || typeof user !== 'object' || !('role' in user)) return false
  return typeof user.role === 'string' && roles.includes(user.role)
}

const admin: Access = ({ req }) => hasRole(req.user, ['admin'])
const staff: Access = ({ req }) => hasRole(req.user, ['admin', 'editor', 'reviewer'])

export function gameLiveUpdatesCollection(): CollectionConfig {
  return {
    slug: 'game-live-updates',
    labels: { singular: '游戏动态更新', plural: '游戏动态更新' },
    admin: {
      useAsTitle: 'title',
      defaultColumns: ['title', 'gameId', 'locale', 'kind', '_status', 'checkedAt'],
      description: '通用 D1 动态更新集合（覆盖全部 15 款动态通道游戏，与 starrail / petit-planet 共同构成全站 17/17）。保存草稿和后台 Publish 均不会自动推送线上；运行 live:publish 或 cms:publish 并核对回执后才算上线。',
    },
    versions: { drafts: true, maxPerDoc: 30 },
    lockDocuments: { duration: 300 },
    access: {
      read: staff,
      create: staff,
      update: staff,
      delete: admin,
      readVersions: staff,
    },
    hooks: {
      beforeOperation: [async ({ operation, args, req }) => {
        if (operation === 'update' && args.draft !== true && !hasRole(req.user, ['admin', 'reviewer'])) {
          throw new APIError('只有审核员或管理员可以发布或更新已发布动态条目；编辑请保存草稿（draft=true）。', 403)
        }
        if (operation === 'restoreVersion' && !hasRole(req.user, ['admin', 'reviewer'])) {
          throw new APIError('只有审核员或管理员可以恢复历史版本。', 403)
        }
        return args
      }],
      beforeValidate: [({ data, originalDoc, operation }) => {
        if (!data) return data
        const merged = { ...originalDoc, ...data }
        if (
          operation === 'update' &&
          originalDoc &&
          (merged.gameId !== originalDoc.gameId || merged.locale !== originalDoc.locale || merged.slug !== originalDoc.slug)
        ) {
          throw new APIError('游戏、语言和标识创建后不可更改，请新建条目。', 400)
        }
        data.contentKey = `${merged.gameId}:${merged.locale}:${merged.slug}`
        return data
      }],
      beforeChange: [({ data, originalDoc, req }) => {
        const nextStatus = data._status ?? originalDoc?._status
        if (data._status === 'published' && !hasRole(req.user, ['admin', 'reviewer'])) {
          throw new APIError('只有审核员或管理员可以将动态条目设为已发布。', 403)
        }
        if (nextStatus === 'published' && !parseLiveUpdate({ ...originalDoc, ...data })) {
          throw new APIError('发布前请补齐资料来源、核验日期、地区、事实和资料边界；版本条目还需版本号和发布日期；兑换码条目还需完整 codeData。', 400)
        }
        return data
      }],
    },
    fields: [
      { name: 'contentKey', type: 'text', unique: true, index: true, admin: { hidden: true } },
      {
        name: 'gameId',
        label: '游戏',
        type: 'select',
        required: true,
        options: [
          { label: '绝区零 (zzz)', value: 'zzz' },
          { label: '鸣潮 (wuwa)', value: 'wuwa' },
          { label: '终末地 (endfield)', value: 'endfield' },
          { label: '崩坏3 (hi3)', value: 'hi3' },
          { label: '伊莫 (aniimo)', value: 'aniimo' },
          { label: '无限大 (ananta)', value: 'ananta' },
          { label: '归环 (guihuan)', value: 'guihuan' },
          { label: '洛克王国：世界 Global (roco)', value: 'roco' },
          { label: '洛克王国：世界 国服 (roco-cn)', value: 'roco-cn' },
          { label: '遗忘之海 (sea)', value: 'sea' },
          { label: '失控进化 (skjh)', value: 'skjh' },
          { label: '原神 (genshin)', value: 'genshin' },
          { label: '异环 (nte)', value: 'nte' },
          { label: '绿梦：时空之声 (lvmeng)', value: 'lvmeng' },
          { label: '蓝色星原：旅谣 (azur-promilia)', value: 'azur-promilia' },
        ],
      },
      {
        name: 'locale',
        label: '语言',
        type: 'select',
        required: true,
        defaultValue: 'zh',
        options: ['zh', 'en', 'ja'],
      },
      {
        name: 'slug',
        label: '标识（创建后固定）',
        type: 'text',
        required: true,
        maxLength: 100,
        validate: (v: unknown) =>
          (typeof v === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v)) || '使用小写英文、数字和连字符。',
      },
      {
        name: 'kind',
        label: '更新类型',
        type: 'select',
        required: true,
        options: [
          { label: '版本状态', value: 'version' },
          { label: '卡池日程', value: 'banner' },
          { label: '活动公告', value: 'event' },
          { label: '兑换码', value: 'redeem-code' },
        ],
      },
      { name: 'title', label: '标题', type: 'text', required: true, maxLength: 200 },
      { name: 'summary', label: '摘要', type: 'textarea', required: true, maxLength: 2000 },
      { name: 'region', label: '适用区服', type: 'text', required: true, defaultValue: '国服；其他区服请独立核验', maxLength: 200 },
      {
        name: 'checkedAt',
        label: '来源核验日（YYYY-MM-DD）',
        type: 'text',
        required: true,
        validate: (v: unknown) => isLiveContentDate(v) || '请输入有效的 YYYY-MM-DD 日期。',
      },
      { name: 'currentVersion', label: '版本号 / 名称', type: 'text', maxLength: 100, admin: { condition: d => d.kind === 'version' } },
      {
        name: 'releaseDate',
        label: '官方发布日期（YYYY-MM-DD）',
        type: 'text',
        admin: { condition: d => d.kind === 'version' },
        validate: (v: unknown) => v === undefined || v === null || v === '' || isLiveContentDate(v) || '请输入有效的 YYYY-MM-DD 日期。',
      },
      {
        name: 'codeData',
        label: '兑换码结构化数据',
        type: 'json',
        admin: {
          condition: d => d.kind === 'redeem-code',
          description: '必填 JSON：{ code, status: "active" | "expired" | "unverified", rewards, expiresAt? }。',
        },
      },
      {
        name: 'window',
        label: '活动 / 卡池时间窗口',
        type: 'json',
        admin: {
          condition: d => d.kind !== 'redeem-code',
          description: '可选 JSON：{ startsAt?, endsAt?, timezoneNote? }。',
        },
      },
      {
        name: 'facts',
        label: '已核验事实',
        type: 'array',
        required: true,
        minRows: 1,
        maxRows: 20,
        fields: [{ name: 'text', label: '事实', type: 'textarea', required: true, maxLength: 4000 }],
      },
      { name: 'boundary', label: '未核验项 / 时间与地区边界', type: 'textarea', required: true, maxLength: 2000 },
      {
        name: 'sources',
        label: '官方资料来源',
        type: 'array',
        required: true,
        minRows: 1,
        maxRows: 10,
        fields: [{
          name: 'url',
          label: 'HTTPS 官方链接',
          type: 'text',
          required: true,
          validate: (v: unknown, { siblingData, data }: { siblingData?: unknown; data?: Record<string, unknown> }) => {
            void siblingData
            const gameId = data?.gameId
            if (!isLiveUpdateGame(gameId)) return '请先选择有效的游戏。'
            return isAllowedLiveSource(gameId, v) || '请使用该游戏白名单内的官方 HTTPS 链接。'
          },
        }],
      },
    ],
  }
}
