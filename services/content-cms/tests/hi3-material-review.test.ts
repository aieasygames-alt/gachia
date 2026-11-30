import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { rm } from 'node:fs/promises'
import test from 'node:test'
import { guardHi3MaterialReview, hi3MaterialReviewContext } from '../src/hi3-material-review'
import { unifiedPlan, importUnifiedPlan } from '../src/unified-plan'
import { snapshot } from '../src/legacy-intake'

const raw = { id: 'source-prism', name: 'Old label', nameEn: 'Source Prism', nameJa: 'Old JP label', type: 'Forge material', rarity: 4,
  source: 'Old CN prose', sourceEn: 'Old EN prose', sourceJa: 'Old JP prose' }
function plan(input: any = raw) { return unifiedPlan([snapshot('hi3', 'packages/data/games/hi3/raw-materials.json', 'raw-json', JSON.stringify(Array.isArray(input) ? input : [input]))], ['hi3']) }
function row() { return { ...plan().sources[0].records[0], id: 1, game: 8, bodyFormat: 'plain', updatedAt: '2026-11-29T00:00:00Z' } }
const edit = (r: any) => ({ ...r, structuredValue: { ...r.structuredValue, name: r.structuredValue.id === 'honkai-shard' ? '三分结晶' : '根源棱镜', rarity: 0, source: 'Reviewed CN prose' }, hold: true, _status: 'draft' })

test('only a process-local exact-state grant permits acquisition prose edits', () => {
  const before = row(), next = edit(before), context = hi3MaterialReviewContext(before, next)
  assert.equal(guardHi3MaterialReview(next, before, context), true)
  assert.equal(guardHi3MaterialReview(next, before, JSON.parse(JSON.stringify(context))), false)
  assert.throws(() => guardHi3MaterialReview({ ...next, hold: false }, before, context), /differs/)
  assert.throws(() => guardHi3MaterialReview(next, { ...before, updatedAt: 'changed' }, context), /pre-state/)
})
for (const [label, mutate] of [
  ['other game', (n: any) => { n.sourceRecord = { ...n.sourceRecord, game: 'wuwa' } }],
  ['other material', (n: any) => { n.structuredValue.id = 'unreviewed-material' }],
  ['source provenance', (n: any) => { n.sourceRecord = { ...n.sourceRecord, sourceSHA256: '0'.repeat(64) } }],
  ['extra field', (n: any) => { n.structuredValue.recipe = [] }],
  ['unsafe prose', (n: any) => { n.structuredValue.source = '<script>' }],
  ['unsupported stars', (n: any) => { n.structuredValue.rarity = 5 }],
] as const) test(`rejects ${label}`, () => { const before = row(), next = edit(before); mutate(next); assert.throws(() => hi3MaterialReviewContext(before, next)) })

const shard = { ...raw, id: 'honkai-shard', name: '崩坏结晶', nameEn: 'Honkai Shard' }
test('reviewed Shard acquisition prose keeps original identity and provenance', () => {
  const before = { ...unifiedPlan([snapshot('hi3', 'packages/data/games/hi3/raw-materials.json', 'raw-json', JSON.stringify([shard]))], ['hi3']).sources[0].records[0], id: 2, game: 8, bodyFormat: 'plain' }
  const next = edit(before)
  assert.equal(guardHi3MaterialReview(next, before, hi3MaterialReviewContext(before, next)), true)
  assert.equal(next.structuredValue.name, '三分结晶')
  assert.deepEqual(next.sourceRecord, before.sourceRecord)
})
test('real Payload Prism and Shard drafts preserve old views; reviewer publishes and REST stays closed', async () => {
  process.env.CMS_LOCAL_ONLY = '1'; process.env.CMS_LOCAL_NAMESPACE = `unified-test-${randomUUID()}`
  process.env.PAYLOAD_SECRET = randomUUID() + randomUUID()
  const { localEnvironment } = await import('../src/local-environment'), directory = localEnvironment().directory
  const { getPayload } = await import('payload'), { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })
  try {
    await importUnifiedPlan(payload, plan([raw, shard]))
    const reviewer = await payload.create({ collection: 'users', overrideAccess: true, data: { email: 'material-review@example.invalid', password: randomUUID() + 'Aa1!', role: 'reviewer' } })
    const editor = await payload.create({ collection: 'users', overrideAccess: true, data: { email: 'material-editor@example.invalid', password: randomUUID() + 'Aa1!', role: 'editor' } })
    for (const input of [raw, shard]) {
    const before = (await payload.find({ collection: 'content-records', draft: true, overrideAccess: true })).docs.find((d: any) => d.structuredValue.id === input.id)!
    const next = edit(before), data: any = { structuredValue: next.structuredValue, hold: true, _status: 'draft' }
    await assert.rejects(payload.update({ collection: 'content-records', id: before.id, user: reviewer, overrideAccess: false, draft: true, data }), /Protected source/)
    await assert.rejects(payload.update({ collection: 'content-records', id: before.id, user: editor, overrideAccess: false, draft: true, context: hi3MaterialReviewContext(before, next), data }), /reviewer/)
    await payload.update({ collection: 'content-records', id: before.id, user: reviewer, overrideAccess: false, draft: true, context: hi3MaterialReviewContext(before, next), data })
    const draft = await payload.findByID({ collection: 'content-records', id: before.id, draft: true, locale: 'all', overrideAccess: true })
    const old = await payload.findByID({ collection: 'content-records', id: before.id, draft: false, locale: 'all', overrideAccess: true })
    assert.deepEqual(draft.structuredValue, next.structuredValue); assert.deepEqual(old.structuredValue, input)
    const approved = { ...draft, structuredValue: next.structuredValue, hold: false, _status: 'published' }
    await payload.update({ collection: 'content-records', id: before.id, user: reviewer, overrideAccess: false,
      context: hi3MaterialReviewContext(draft, approved), data: { structuredValue: approved.structuredValue, hold: false, _status: 'published' } })
    const published = await payload.findByID({ collection: 'content-records', id: before.id, draft: false, overrideAccess: true })
    assert.equal(published._status, 'published'); assert.equal(published.hold, false)
    assert.deepEqual(published.structuredValue, next.structuredValue); assert.deepEqual(published.sourceRecord, before.sourceRecord)
    assert((await payload.findVersions({ collection: 'content-records', overrideAccess: true, where: { parent: { equals: before.id } } })).totalDocs >= 3)
    }
  } finally { await payload.destroy(); await rm(directory, { recursive: true, force: true }) }
})
