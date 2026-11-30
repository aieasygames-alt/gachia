import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { rm } from 'node:fs/promises'
import test from 'node:test'
import { localEnvironment } from '../src/local-environment'
import { cmsEnvironment } from '../src/cms-environment'
import { wuwaCharacterEndpoints } from '../src/wuwa-character-workflow'
import { wuwaNewCharacterDraft, wuwaReviewPins } from '../src/wuwa-new-character'
import { wuwaCharacterInput } from './fixtures/wuwa-new-character'
import { contentUnit } from '../src/unified-content'
import { digest } from '../src/legacy-intake'

test('new WuWa character lifecycle uses actual Payload ACLs, transactions, locks and versions', async t => {
  const postgres = process.env.CMS_MODE === 'postgres-local'
  process.env.CMS_LOCAL_ONLY = '1'
  if (!postgres) {
    process.env.CMS_LOCAL_NAMESPACE = `wuwa-${randomUUID()}`
    process.env.PAYLOAD_SECRET = randomUUID() + randomUUID()
  }
  const runtime = postgres ? cmsEnvironment() : localEnvironment()
  const { getPayload, createLocalReq } = await import('payload')
  const { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })
  try {
    const password = randomUUID() + 'Aa1!'
    const users = await Promise.all(['admin', 'editor', 'reviewer'].map(role => payload.create({ collection: 'users', overrideAccess: true,
      data: { email: `wuwa-${role}@example.invalid`, password, role: role as 'admin' | 'editor' | 'reviewer' } })))
    const [admin, editor, reviewer] = users
    const game = await payload.create({ collection: 'games', overrideAccess: true, data: { key: 'wuwa', name: '鸣潮', region: 'cn', legacyRegistry: {} } })
    const other = await payload.create({ collection: 'games', overrideAccess: true, data: { key: 'other', name: 'Other', region: 'cn', legacyRegistry: {} } })
    async function endpoint(index: number, user: typeof admin | undefined, body: unknown, id?: number) {
      const req = await createLocalReq({ user, req: { routeParams: { id }, json: async () => body } }, payload)
      const response = await wuwaCharacterEndpoints[index].handler(req)
      return { response, result: await response.json() }
    }
    const input = wuwaCharacterInput()
    let record: any
    await t.test('unauthenticated and generic creation fail, even with JSON context-like flags', async () => {
      await assert.rejects(endpoint(0, undefined, input), /Authenticated/)
      for (const context of [{}, { wuwaCharacterCreate: true }, { unifiedContentImport: true }]) {
        await assert.rejects(payload.create({ collection: 'content-records', user: admin, overrideAccess: false, draft: true,
          context, data: wuwaNewCharacterDraft(game.id, input) as any }), /controlled WuWa/)
      }
    })
    await t.test('controlled creation yields a held structured draft with a real history snapshot', async () => {
      const created = await endpoint(0, editor, input)
      assert.equal(created.response.status, 201); assert.equal(created.result.websiteChanged, false)
      record = created.result.doc
      assert.equal(record.hold, true); assert.equal(record._status, 'draft')
      assert.equal(record.game, game.id)
      assert.deepEqual(record.structuredValue, input.foundation)
      const versions = await payload.findVersions({ collection: 'content-records', user: reviewer, overrideAccess: false, where: { parent: { equals: record.id } } })
      assert.ok(versions.totalDocs >= 1)
      assert.equal((await payload.count({ collection: 'content-records', overrideAccess: true,
        where: { and: [{ _status: { equals: 'published' } }, { hold: { equals: false } }] } })).totalDocs, 0)
    })
    await t.test('repeat and concurrent creation cannot duplicate one identity', async () => {
      await assert.rejects(endpoint(0, editor, input), /already exists/)
      const alternate = { ...input, foundation: { ...input.foundation, id: 'concurrent-fixture' } }
      const attempts = await Promise.allSettled([endpoint(0, editor, alternate), endpoint(0, reviewer, alternate)])
      assert.equal(attempts.filter(item => item.status === 'fulfilled').length, 1)
      assert.equal(attempts.filter(item => item.status === 'rejected').length, 1)
    })
    await t.test('a preexisting record from a different CMS provenance channel reserves its ID', async () => {
      const id = 'imported-fixture'
      const original = { id, name: 'Imported fixture', description: 'Original source description' }
      const imported = contentUnit({ game: 'wuwa', family: 'characters', sourcePath: 'packages/data/games/wuwa/raw-characters.json',
        sourceSHA256: digest(JSON.stringify([original])), locator: { identity: { id } }, original })
      await payload.create({ collection: 'content-records', user: admin, overrideAccess: false, draft: true,
        context: { unifiedContentImport: true }, data: { ...imported, game: game.id, bodyFormat: 'plain' } })
      await assert.rejects(endpoint(0, editor, { ...input, foundation: { ...input.foundation, id } }), /already exists/)
    })
    await t.test('the unchanged controlled importer can edit existing units but cannot import over an additive identity', async () => {
      const id = input.foundation.id
      const original = { id, name: 'Source fixture' }
      const imported = contentUnit({ game: 'wuwa', family: 'characters', sourcePath: 'packages/data/games/wuwa/raw-characters.json',
        sourceSHA256: digest(JSON.stringify([original])), locator: { identity: { id } }, original })
      await assert.rejects(payload.create({ collection: 'content-records', user: admin, overrideAccess: false, draft: true,
        context: { unifiedContentImport: true }, data: { ...imported, game: game.id, bodyFormat: 'plain' } }), /already exists/)
      const existing = (await payload.find({ collection: 'content-records', user: editor, overrideAccess: false, draft: true,
        where: { stableKey: { like: 'unified:wuwa:' } } })).docs[0]
      const value = existing.structuredValue as Record<string, any>
      const edited = { ...value, description: 'Edited imported source description' }
      const saved = await payload.update({ collection: 'content-records', id: existing.id, user: editor, overrideAccess: false, draft: true, data: { structuredValue: edited } })
      assert.deepEqual(saved.structuredValue, edited)
      await assert.rejects(payload.update({ collection: 'content-records', id: existing.id, user: editor, overrideAccess: false, draft: true,
        data: { structuredValue: { ...edited, id: 'changed-id' } } }), /Protected/)
    })
    await t.test('identity, provenance, game relationships and unsupported numerical additions are rejected', async () => {
      for (const data of [{ game: other.id }, { stableKey: 'changed' }, { sourceRecord: {} },
        { structuredValue: { ...record.structuredValue, id: 'old-id' } }, { structuredValue: { ...record.structuredValue, stats: { hp: 12345 } } }]) {
        await assert.rejects(payload.update({ collection: 'content-records', id: record.id, user: editor, overrideAccess: false, draft: true, data }), /immutable|contract fields|foundation/i)
      }
      await assert.rejects(payload.delete({ collection: 'content-records', id: record.id, user: admin, overrideAccess: false }), /withdrawal/)
    })
    await t.test('unreviewed admin publication, editor approval and forged review evidence all fail', async () => {
      await assert.rejects(payload.update({ collection: 'content-records', id: record.id, user: admin, overrideAccess: false,
        data: { _status: 'published', hold: false } }), /object|review/i)
      await assert.rejects(endpoint(1, editor, { ...wuwaReviewPins(record), note: '编辑者不能签发此审核决定。' }, record.id), /reviewer/)
      await assert.rejects(payload.update({ collection: 'content-records', id: record.id, user: admin, overrideAccess: false, draft: true,
        data: { reviewEvidence: { wuwaCharacterReview: { ...wuwaReviewPins(record), actorID: admin.id, reviewedAt: new Date().toISOString(), note: '伪造的审核证据不得通过。' } } } }), /pinned WuWa review endpoint/)
      await assert.rejects(payload.update({ collection: 'content-records', id: record.id, user: editor, overrideAccess: false, draft: true,
        data: { hold: false } }), /reviewer/)
    })
    await t.test('stale review pins fail; current reviewed content is CMS-published with a server-stamped actor', async () => {
      await assert.rejects(endpoint(1, reviewer, { ...wuwaReviewPins(record), valueSHA256: '0'.repeat(64), note: '审核内容发生变化必须重读。' }, record.id), /changed/)
      const approved = await endpoint(1, reviewer, { ...wuwaReviewPins(record), note: '已核对隔离样本与证据格式，仅用于测试。' }, record.id)
      assert.equal(approved.result.doc.hold, false)
      assert.equal(approved.result.doc._status, 'published')
      assert.equal(approved.result.doc.reviewEvidence.wuwaCharacterReview.actorID, reviewer.id)
      assert.equal(approved.result.websiteChanged, false)
    })
    await t.test('editor draft changes invalidate approval while preserving the published revision', async () => {
      const updated = await payload.update({ collection: 'content-records', id: record.id, user: editor, overrideAccess: false, draft: true,
        data: { structuredValue: { ...record.structuredValue, description: '编辑后重新等待审核的隔离角色说明。' } } })
      assert.equal(updated.hold, true); assert.equal(updated.reviewEvidence, null)
      const published = await payload.findByID({ collection: 'content-records', id: record.id, user: reviewer, overrideAccess: false, draft: false })
      assert.equal(published.hold, false)
      assert.deepEqual(published.structuredValue, record.structuredValue)
      await assert.rejects(endpoint(1, reviewer, { ...wuwaReviewPins(record), note: '旧版本审核指纹必须被拒绝。' }, record.id), /changed/)
      record = updated
    })
    await t.test('privileged review cannot overwrite another editor’s active lock', async () => {
      const lock = await payload.create({ collection: 'payload-locked-documents', user: editor, overrideAccess: false,
        data: { document: { relationTo: 'content-records', value: record.id }, user: { relationTo: 'users', value: editor.id } } })
      await assert.rejects(endpoint(1, reviewer, { ...wuwaReviewPins(record), note: '另一个编辑者持有文档锁时不得审核覆盖。' }, record.id), /locked/i)
      const snapshot = (await payload.findVersions({ collection: 'content-records', user: reviewer, overrideAccess: false,
        where: { parent: { equals: record.id } } })).docs[0]
      await assert.rejects(endpoint(2, reviewer, { ...wuwaReviewPins(record), versionID: snapshot.id, note: '另一个编辑者持锁时不得回退覆盖草稿。' }, record.id), /locked/i)
      await payload.delete({ collection: 'payload-locked-documents', id: lock.id, user: editor, overrideAccess: false })
      const versions = await payload.findVersions({ collection: 'content-records', user: reviewer, overrideAccess: false,
        where: { parent: { equals: record.id } } })
      assert.ok(versions.totalDocs >= 3)
    })
    await t.test('an earlier held snapshot can be restored as an unapproved draft without replacing the published revision', async () => {
      const versions = await payload.findVersions({ collection: 'content-records', user: reviewer, overrideAccess: false,
        sort: 'createdAt', where: { parent: { equals: record.id } } })
      const first = versions.docs.find(row => row.version._status === 'draft' && row.version.hold === true && !row.version.reviewEvidence)!
      assert(first)
      await assert.rejects(payload.restoreVersion({ collection: 'content-records', id: String(first.id), user: editor, overrideAccess: false, draft: true }), /reviewer/)
      await assert.rejects(payload.restoreVersion({ collection: 'content-records', id: String(first.id), user: reviewer, overrideAccess: false, draft: true }), /snapshot-to-draft/)
      const data = { ...wuwaReviewPins(record), versionID: first.id, note: '恢复早期草稿说明，需要重新审核，不改已发布版本。' }
      await assert.rejects(endpoint(2, editor, data, record.id), /reviewer/)
      await assert.rejects(endpoint(2, reviewer, { ...data, valueSHA256: '0'.repeat(64) }, record.id), /changed/)
      const restored = (await endpoint(2, reviewer, data, record.id)).result.doc
      assert.equal(restored.hold, true)
      assert.equal(restored._status, 'draft')
      assert.equal(restored.reviewEvidence.wuwaCharacterRestore.actorID, reviewer.id)
      assert.deepEqual(restored.structuredValue, input.foundation)
      const published = await payload.findByID({ collection: 'content-records', id: record.id, user: reviewer, overrideAccess: false, draft: false })
      assert.equal(published.hold, false)
      assert.equal(published._status, 'published')
      assert.deepEqual(published.structuredValue, input.foundation)
    })
  } finally {
    await payload.destroy()
    await rm(runtime.directory, { recursive: true, force: true })
  }
})
