import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { rm } from 'node:fs/promises'
import test from 'node:test'
import { prepareHi3AdditiveIntake, exportHi3AdditiveIntake, type Hi3IntakeInput } from '../src/hi3-additive-intake'
import { digest } from '../src/legacy-intake'
import { importUnifiedPlan } from '../src/unified-plan'

function fixture(): Hi3IntakeInput {
  const common = { name: '薇塔', nameEn: 'Vita', nameJa: '薇塔', description: '中国9.2条件', descriptionEn: 'CN9.2 condition', descriptionJa: '中国9.2条件', releaseVersion: '9.2', status: 'officially-announced', sourceImage: '/images/hi3/astral-ops/vita-cn-9-2.png' }
  return { baseline: { 'astral-ops': '[{"id":"old-op"}]', characters: '[{"id":"old-character"}]', weapons: '[{"id":"old-weapon"}]' },
    additions: {
      'astral-ops': [{ ...common, id: 'vita', role: '协同者', roleEn: 'AstralOp', roleJa: '協同者' }],
      characters: [{ ...common, id: 'vita-astralop', rank: 'S', type: '协同者', typeEn: 'AstralOp', damageType: 'ice', damageTypeEn: 'Ice', weaponType: '协同者', weaponTypeEn: 'AstralOp', skills: [{ name: '定位', nameEn: 'Role', nameJa: '役割', description: common.description, descriptionEn: common.descriptionEn, descriptionJa: common.descriptionJa }] }],
      weapons: [{ ...common, id: 'fuyu-terminal', name: '覆羽终端', rank: '4-star', weaponType: '驱动核心', weaponTypeEn: 'Drive Core', sourceImage: '/images/hi3/weapons/fuyu-terminal-cn-9-2-schedule.png' }],
    }, evidence: ['167468', '167436', '167423'].map(id => ({ url: `https://bh3.mihoyo.com/news/694/${id}`, text: 'Fixture evidence, not a factual approval. '.repeat(5), sha256: digest('Fixture evidence, not a factual approval. '.repeat(5)) })),
    media: [
      { path: common.sourceImage, url: 'https://fastcdn.mihoyo.com/content-v2/bh3/167436/aaa_123.png', sha256: 'a'.repeat(64) },
      { path: '/images/hi3/weapons/fuyu-terminal-cn-9-2-schedule.png', url: 'https://fastcdn.mihoyo.com/content-v2/bh3/167423/bbb_123.png', sha256: 'b'.repeat(64) },
    ], review: { actor: 'Codex', checkedAt: '2026-11-29T00:00:00Z', rationale: 'Fixture exercises bounded transaction and export integrity; not factual verification.' } }
}

test('additive selection creates three held identities and preserves prior source rows', () => {
  const prepared = prepareHi3AdditiveIntake(fixture(), [])
  assert.equal(prepared.plan.sources.flatMap(s => s.records).length, 3)
  for (const source of prepared.plan.sources) {
    assert.equal(source.records.length, 1); assert(source.records[0].hold); assert.equal(source.records[0]._status, 'draft')
    assert.equal(JSON.parse(prepared.candidates[source.sourcePath]).length, 2)
  }
})

for (const [label, mutate] of [
  ['duplicate CMS identity', (x: Hi3IntakeInput) => x],
  ['reused raw identity', (x: Hi3IntakeInput) => { x.baseline.characters = '[{"id":"vita-astralop"}]' }],
  ['unchecked structure', (x: Hi3IntakeInput) => { x.additions.characters[0].baseATK = 999 }],
  ['unapproved identity', (x: Hi3IntakeInput) => { x.additions.weapons[0].id = 'another' }],
  ['changed evidence', (x: Hi3IntakeInput) => { x.evidence[0].text += 'drift' }],
  ['untrusted media', (x: Hi3IntakeInput) => { x.media[0].url = 'https://untrusted.invalid/portrait.png' }],
  ['inconsistent projections', (x: Hi3IntakeInput) => { x.additions['astral-ops'][0].descriptionEn = 'different CN9.2 statement' }],
] as const) test(`rejects ${label}`, () => {
  const input = fixture(); mutate(input)
  const existing = label === 'duplicate CMS identity' ? [{ kind: 'characters', structuredValue: { id: 'vita-astralop' } }] : []
  assert.throws(() => prepareHi3AdditiveIntake(input, existing))
})

test('export requires exact approved content, game, published state, review pin and raw baseline', () => {
  const input = fixture(), p = prepareHi3AdditiveIntake(input, [])
  const baseline = Object.fromEntries(Object.entries(input.baseline).map(([family, text]) => [`packages/data/games/hi3/raw-${family}.json`, text]))
  const records = p.plan.sources.flatMap(s => s.records).map(row => ({ ...row, game: 8, _status: 'published', hold: false, reviewEvidence: { hi3IntakePin: p.pin } }))
  assert.deepEqual(exportHi3AdditiveIntake(p, baseline, records, 8), p.candidates)
  for (const patch of [{ game: 9 }, { _status: 'draft' }, { hold: true }, { reviewEvidence: {} }, { structuredValue: {} }]) {
    assert.throws(() => exportHi3AdditiveIntake(p, baseline, [{ ...records[0], ...patch }, ...records.slice(1)], 8))
  }
  assert.throws(() => exportHi3AdditiveIntake(p, { ...baseline, [Object.keys(baseline)[0]]: '[]' }, records, 8))
})

test('bounded intake uses real Payload draft creation, immutable provenance and version history', async () => {
  process.env.CMS_LOCAL_ONLY = '1'; process.env.CMS_LOCAL_NAMESPACE = `unified-test-${randomUUID()}`
  process.env.PAYLOAD_SECRET = randomUUID() + randomUUID()
  const { localEnvironment } = await import('../src/local-environment')
  const directory = localEnvironment().directory
  const { getPayload } = await import('payload'), { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })
  try {
    const prepared = prepareHi3AdditiveIntake(fixture(), [])
    assert.deepEqual(await importUnifiedPlan(payload, prepared.plan), { created: 3, unchanged: 0, total: 3, websiteChanged: false, productionReady: false })
    const docs = (await payload.find({ collection: 'content-records', overrideAccess: true, draft: true, pagination: false })).docs
    assert.equal(docs.length, 3)
    for (const row of docs) {
      assert.equal(row._status, 'draft'); assert.equal(row.hold, true)
      const versions = await payload.findVersions({ collection: 'content-records', overrideAccess: true, where: { parent: { equals: row.id } } })
      assert(versions.totalDocs >= 1)
    }
    const admin = await payload.create({ collection: 'users', overrideAccess: true, data: { email: 'hi3-fixture@example.invalid', password: randomUUID() + 'Aa1!', role: 'admin' } })
    await assert.rejects(payload.update({ collection: 'content-records', id: docs[0].id, user: admin, overrideAccess: false, draft: true, data: { sourceRecord: {} } }), /provenance|source/i)
  } finally { await payload.destroy(); await rm(directory, { recursive: true, force: true }) }
})
