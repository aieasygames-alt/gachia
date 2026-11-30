import type { GlobalConfig } from 'payload'
import { APIError } from 'payload'

const staff = (user: { role?: unknown } | null | undefined) => Boolean(user && ['admin', 'editor', 'reviewer'].includes(String(user.role)))
const reviewer = (user: { role?: unknown } | null | undefined) => Boolean(user && ['admin', 'reviewer'].includes(String(user.role)))

export const homepageSettings: GlobalConfig = {
  slug: 'homepage-settings', label: '首页推荐与摘要',
  admin: { description: '只编排已审核内容。保存草稿和后台 Publish 均不会切换云端首页；运行 homepage:publish 并核对回执后才算公开验收完成。星铁与星布谷地自动读取各自正式发布记录。' },
  access: { read: ({ req }) => staff(req.user), update: ({ req }) => staff(req.user), readVersions: ({ req }) => staff(req.user) },
  versions: { drafts: true, max: 30 },
  hooks: { beforeChange: [({ data, req }) => {
    if (data._status === 'published' && !reviewer(req.user)) throw new APIError('首页设置须由审核员批准；编辑可保存草稿。', 403)
    return data
  }] },
  fields: [
    { name: 'title', label: '更新流标题', type: 'text', localized: true, maxLength: 120 },
    { name: 'featured', label: '编辑精选（每个语言最多展示3条）', type: 'array', maxRows: 30, fields: [
      { name: 'contentId', label: '正式摘要 contentId', type: 'text', required: true, maxLength: 220,
        admin: { description: '从公开 /api/cms/home-feed?locale=zh 返回的正式摘要复制稳定 contentId；撤回或过期的目标不会展示。' } },
      { name: 'locale', type: 'select', required: true, options: ['zh', 'en', 'ja'] },
      { name: 'order', type: 'number', required: true, min: 0, max: 100, defaultValue: 0 },
      { name: 'reason', label: '推荐理由', type: 'textarea', required: true, maxLength: 300 },
      { name: 'startsAt', label: '投放开始', type: 'date' },
      { name: 'endsAt', label: '投放结束（此时刻起退出）', type: 'date' },
    ] },
    { name: 'summaries', label: '从正式内容生成摘要', type: 'array', maxRows: 12, fields: [
      { name: 'gameKey', label: '游戏 ID', type: 'text', required: true, maxLength: 80,
        admin: { description: '试点为 wuwa。星铁、星布谷地、原神、异环使用云端 owner 自动摘要，无须在这里重复选择。' } },
      { name: 'records', label: '审核记录', type: 'relationship', relationTo: 'content-records', hasMany: true, maxRows: 40,
        admin: { description: '摘要只读取 published、hold=false 的当前结构化内容；发布工具还会逐项核对公网 raw JSON 和 canonical/noindex。' } },
    ] },
  ],
}
