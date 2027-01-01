import { APIError, type Access, type CollectionConfig } from 'payload'
import { isContentDate, isStarRailSource, parseStarRailUpdate } from './vendor/starrail-cms/starrail-updates'

const hasRole = (user: unknown, roles: string[]) => {
  if (!user || typeof user !== 'object' || !('role' in user)) return false
  return typeof user.role === 'string' && roles.includes(user.role)
}

const admin: Access = ({ req }) => hasRole(req.user, ['admin'])
const staff: Access = ({ req }) => hasRole(req.user, ['admin', 'editor', 'reviewer'])

export function starrailUpdatesCollection(): CollectionConfig {
  return {
    slug: 'starrail-updates',
    labels: { singular: '星铁动态更新', plural: '星铁动态更新' },
    admin: {
      useAsTitle: 'title',
      defaultColumns: ['title', 'locale', 'kind', '_status', 'checkedAt'],
      description: '星穹铁道动态更新（原 4320 独立后台已并入）。保存草稿和后台 Publish 均不会自动推送线上；运行 starrail:publish 并核对回执后才算上线。',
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
          throw new APIError('只有审核员或管理员可以发布或更新已发布星铁条目；编辑请保存草稿（draft=true）。', 403)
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
          throw new APIError('只有审核员或管理员可以将星铁条目设为已发布。', 403)
        }
        if (nextStatus === 'published' && !parseStarRailUpdate({ ...originalDoc, ...data })) {
          throw new APIError('发布前请补齐资料来源、核验日期、地区、事实和资料边界；版本条目还需版本号和发布日期。', 400)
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
        defaultValue: 'starrail',
        options: [{ label: '崩坏：星穹铁道', value: 'starrail' }],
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
          { label: '跃迁', value: 'banner' },
          { label: '活动', value: 'event' },
          { label: '角色资料', value: 'character' },
          { label: '已核验攻略', value: 'guide' },
          { label: '光锥与遗器', value: 'equipment' },
          { label: '已核验材料', value: 'material' },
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
        validate: (v: unknown) => isContentDate(v) || '请输入有效的 YYYY-MM-DD 日期。',
      },
      { name: 'currentVersion', label: '版本号 / 名称', type: 'text', maxLength: 100, admin: { condition: d => d.kind === 'version' } },
      { name: 'releaseDate', label: '官方发布日期（YYYY-MM-DD）', type: 'text', admin: { condition: d => d.kind === 'version' } },
      {
        name: 'characterData',
        label: '角色倍率与材料数据',
        type: 'json',
        admin: {
          condition: d => d.kind === 'character',
          description: '独立角色页与材料计算器共用。技能按已注册角色结构校验：普通角色四项、欢愉角色五项；六次晋阶和十三个节点须完整。无数据的角色资料可留空。',
        },
      },
      {
        name: 'eventSchedule',
        label: '国服结构化活动日历',
        type: 'json',
        admin: {
          condition: d => d.kind === 'event',
          description: '日历与正文一起发布。按国服公告填写日期、条件和来源；更新后开放、版本期间和未公告截止分别记录，不猜测维护完成时间或时区。留空的条目只显示正文。',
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
        label: '资料来源',
        type: 'array',
        required: true,
        minRows: 1,
        maxRows: 10,
        fields: [{
          name: 'url',
          label: 'HTTPS 链接',
          type: 'text',
          required: true,
          admin: { description: '官方文章须核对官方作者。已审核的社区详情页会在主站标为第三方资料；正文须写明版本、等级范围和冲突项。' },
          validate: (v: unknown) => isStarRailSource(v) || '请使用有效星铁官方链接或已审核允许的第三方详情页 HTTPS 链接。',
        }],
      },
    ],
  }
}
