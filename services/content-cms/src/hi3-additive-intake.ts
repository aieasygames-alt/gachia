import assert from 'node:assert/strict'
import { isDeepStrictEqual } from 'node:util'
import { digest, snapshot } from './legacy-intake'
import { canonical } from './record-mapping'
import { assertJSON, type JSONValue } from './unified-content'
import { unifiedPlan, verifyUnifiedPlan } from './unified-plan'

// First bounded HI3 additive intake. These are staged source snapshots, not a
// claim that the new rows already exist in the published raw files. The generic
// importer supplies transactional draft creation; only this contract selects
// the new identities. Existing imported provenance is never re-imported.
const identities = { 'astral-ops': 'vita', characters: 'vita-astralop', weapons: 'fuyu-terminal' } as const
export type Hi3IntakeFamily = keyof typeof identities
type Row = Record<string, JSONValue>
export type Hi3IntakeInput = {
  baseline: Record<Hi3IntakeFamily, string>
  additions: Record<Hi3IntakeFamily, Row[]>
  evidence: { url: string; text: string; sha256: string }[]
  media: { path: string; url: string; sha256: string }[]
  review: { actor: 'Codex'; checkedAt: string; rationale: string }
}
const common = ['id', 'name', 'nameEn', 'nameJa', 'description', 'descriptionEn', 'descriptionJa', 'releaseVersion', 'status']
const fields: Record<Hi3IntakeFamily, string[]> = {
  'astral-ops': [...common, 'role', 'roleEn', 'roleJa', 'sourceImage'],
  characters: [...common, 'rank', 'type', 'typeEn', 'damageType', 'damageTypeEn', 'weaponType', 'weaponTypeEn', 'skills', 'sourceImage'],
  weapons: [...common, 'rank', 'weaponType', 'weaponTypeEn', 'sourceImage'],
}
const images = { 'astral-ops': '/images/hi3/astral-ops/vita-cn-9-2.png', characters: '/images/hi3/astral-ops/vita-cn-9-2.png', weapons: '/images/hi3/weapons/fuyu-terminal-cn-9-2-schedule.png' }

export function prepareHi3AdditiveIntake(input: Hi3IntakeInput, existing: { kind: string; structuredValue?: unknown }[]) {
  assert.deepEqual(Object.keys(input.baseline).sort(), Object.keys(identities).sort())
  assert.deepEqual(Object.keys(input.additions).sort(), Object.keys(identities).sort())
  assert.equal(input.review.actor, 'Codex')
  assert(Number.isFinite(Date.parse(input.review.checkedAt)) && input.review.rationale.length > 30, 'Explicit source and translation review required')
  assert.equal(input.evidence.length, 3)
  assert.deepEqual(input.evidence.map(e => e.url).sort(), ['167468', '167436', '167423'].map(id => `https://bh3.mihoyo.com/news/694/${id}`).sort())
  for (const evidence of input.evidence) assert(evidence.text.length > 100 && digest(evidence.text) === evidence.sha256, 'Official snapshot integrity failure')
  assert.deepEqual(input.media.map(m => m.path).sort(), [...new Set(Object.values(images))].sort())
  for (const media of input.media) assert(/^https:\/\/fastcdn\.mihoyo\.com\/content-v2\/bh3\/(167436|167423)\/[a-f0-9]+_\d+\.png$/.test(media.url)
    && /^[a-f0-9]{64}$/.test(media.sha256), 'Official media source and fingerprint required')
  const candidates: Record<string, string> = {}, baselines: Record<string, string> = {}
  const sources = []
  for (const family of Object.keys(identities) as Hi3IntakeFamily[]) {
    const original = JSON.parse(input.baseline[family]) as Row[]
    assert(Array.isArray(original) && original.every(row => typeof row.id === 'string'), 'Invalid raw baseline')
    assert.equal(new Set(original.map(row => row.id)).size, original.length, 'Duplicate baseline identity')
    const rows = input.additions[family]
    assert.equal(rows.length, 1, 'This reviewed slice creates exactly one row per family')
    const row = rows[0]
    assertJSON(row)
    assert.deepEqual(Object.keys(row).sort(), fields[family].sort(), 'Unreviewed fields in HI3 addition')
    assert.equal(row.id, identities[family], 'Identity outside reviewed HI3 slice')
    assert(!original.some(old => old.id === row.id), 'Identity already exists in raw source')
    assert(!existing.some(old => old.kind === family && (old.structuredValue as Row)?.id === row.id), 'Identity already exists in CMS')
    for (const [key, value] of Object.entries(row)) if (key !== 'skills') {
      assert(typeof value === 'string' && value.trim() && !/[<>\u0000-\u0008]/.test(value), 'Expected safe nonempty HI3 text')
    }
    assert.equal(row.releaseVersion, '9.2')
    assert.equal(row.status, 'officially-announced')
    assert.equal(row.sourceImage, images[family])
    for (const key of ['description', 'descriptionEn', 'descriptionJa']) assert(String(row[key]).includes('9.2'), 'CN version scope required')
    if (family === 'characters') {
      assert.equal(row.rank, 'S'); assert.equal(row.typeEn, 'AstralOp'); assert.equal(row.weaponTypeEn, 'AstralOp')
      assert.equal(row.damageType, 'ice'); assert.equal(row.damageTypeEn, 'Ice')
      assert(Array.isArray(row.skills) && row.skills.length === 1)
      const skill = row.skills[0] as Row
      assert.deepEqual(Object.keys(skill).sort(), ['name', 'nameEn', 'nameJa', 'description', 'descriptionEn', 'descriptionJa'].sort())
      for (const key of ['description', 'descriptionEn', 'descriptionJa']) assert.equal(skill[key], row[key])
    }
    if (family === 'weapons') { assert.equal(row.rank, '4-star'); assert.equal(row.weaponTypeEn, 'Drive Core') }
    const sourcePath = `packages/data/games/hi3/raw-${family}.json`
    const text = JSON.stringify([...original, row], null, 2) + '\n'
    candidates[sourcePath] = text; baselines[sourcePath] = digest(input.baseline[family])
    sources.push(snapshot('hi3', sourcePath, 'raw-json', text))
  }
  for (const key of ['name', 'nameEn', 'nameJa', 'description', 'descriptionEn', 'descriptionJa', 'sourceImage']) {
    assert.equal(input.additions.characters[0][key], input.additions['astral-ops'][0][key], 'Vita projections disagree')
  }
  const full = unifiedPlan(sources, ['hi3'])
  const selected = full.sources.map(source => ({ ...source, records: source.records.filter(row => row.structuredValue &&
    (row.structuredValue as Row).id === identities[row.kind as Hi3IntakeFamily]) }))
  const { planSHA256: _old, ...manifest } = full
  manifest.sources = selected
  manifest.scopeCoverage = [{ game: 'hi3', sourceCount: 3, recordCount: 3, delegated: [] }]
  const plan = { ...manifest, planSHA256: digest(canonical(manifest)) }
  verifyUnifiedPlan(plan)
  assert.equal(plan.sources.flatMap(source => source.records).length, 3)
  const evidence = { contract: 'hi3-cn92-additive-intake-v1', baselineSHA256: baselines,
    candidates: Object.fromEntries(Object.entries(candidates).map(([file, text]) => [file, digest(text)])),
    officialEvidence: input.evidence.map(({ url, sha256 }) => ({ url, sha256 })), media: input.media, review: input.review, planSHA256: plan.planSHA256 }
  return { plan, candidates, evidence, pin: digest(canonical(evidence)) }
}

export function exportHi3AdditiveIntake(prepared: ReturnType<typeof prepareHi3AdditiveIntake>, baseline: Record<string, string>,
  records: { stableKey: string; game: unknown; structuredValue?: unknown; hold?: boolean | null; _status?: string | null; sourceRecord?: unknown; reviewEvidence?: any }[], gameID: number) {
  assert.equal(prepared.pin, digest(canonical(prepared.evidence)), 'Intake proof changed')
  const expected = prepared.plan.sources.flatMap(source => source.records)
  assert.equal(records.length, expected.length)
  assert.equal(new Set(records.map(row => row.stableKey)).size, expected.length)
  for (const row of expected) {
    const actual = records.find(record => record.stableKey === row.stableKey)
    assert(actual && actual.game === gameID && actual._status === 'published' && actual.hold === false, 'Published, released HI3 selection required')
    assert(isDeepStrictEqual(actual.sourceRecord, row.sourceRecord) && isDeepStrictEqual(actual.structuredValue, row.structuredValue), 'Reviewed HI3 content/provenance drift')
    assert.equal(actual.reviewEvidence?.hi3IntakePin, prepared.pin, 'Pinned intake review required')
  }
  for (const [file, sha] of Object.entries(prepared.evidence.baselineSHA256)) assert.equal(digest(baseline[file]), sha, 'Raw baseline changed')
  return prepared.candidates
}
