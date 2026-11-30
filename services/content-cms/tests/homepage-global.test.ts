import { test } from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { rm } from 'node:fs/promises'

test('real Payload global isolates drafts, reviewer approval and public access', async () => {
  process.env.CMS_LOCAL_ONLY = '1'
  process.env.CMS_LOCAL_NAMESPACE = 'homepage-global-' + randomUUID()
  process.env.PAYLOAD_SECRET = randomUUID() + randomUUID()
  const { localEnvironment } = await import('../src/local-environment')
  const { directory } = localEnvironment()
  const { getPayload } = await import('payload')
  const { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })
  try {
    const password = randomUUID() + 'Aa1!'
    const admin = await payload.create({ collection: 'users', overrideAccess: true, data: { email: 'homepage-admin@example.invalid', password, role: 'admin' } })
    const editor = await payload.create({ collection: 'users', user: admin, overrideAccess: false, data: { email: 'homepage-editor@example.invalid', password, role: 'editor' } })
    await assert.rejects(payload.findGlobal({ slug: 'homepage-settings', overrideAccess: false }))
    await payload.updateGlobal({ slug: 'homepage-settings', user: editor, overrideAccess: false, draft: true, locale: 'zh', data: { title: '编辑草稿标题' } })
    await assert.rejects(payload.updateGlobal({ slug: 'homepage-settings', user: editor, overrideAccess: false, data: { _status: 'published', title: '未经复核' } }))
    await payload.updateGlobal({ slug: 'homepage-settings', user: admin, overrideAccess: false, locale: 'zh', data: { _status: 'published', title: '正式标题' } })
    await payload.updateGlobal({ slug: 'homepage-settings', user: editor, overrideAccess: false, draft: true, locale: 'zh', data: { title: '下一稿' } })
    const published = await payload.findGlobal({ slug: 'homepage-settings', user: admin, overrideAccess: false, draft: false, locale: 'zh' })
    assert.equal(published.title, '正式标题')
  } finally { await payload.destroy(); await rm(directory, { recursive: true, force: true }) }
})
