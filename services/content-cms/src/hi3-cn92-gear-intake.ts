import assert from 'node:assert/strict'
import { digest, snapshot } from './legacy-intake'
import { canonical } from './record-mapping'
import { assertJSON, type JSONValue } from './unified-content'
import { unifiedPlan, verifyUnifiedPlan } from './unified-plan'
import { exportHi3AdditiveIntake, type Hi3IntakeInput } from './hi3-additive-intake'

type Family = 'weapons' | 'stigma-sets'
export type Hi3GearIntakeInput = Omit<Hi3IntakeInput, 'baseline' | 'additions'> & {
  baseline: Record<Family, string>
  additions: Record<Family, Record<string, JSONValue>[]>
}
const identities = { weapons: 'fuyu-terminal-pri-arm', 'stigma-sets': 'william-herschel' } as const
const common = ['id', 'name', 'nameEn', 'nameJa', 'description', 'descriptionEn', 'descriptionJa', 'releaseVersion', 'status']
const image = { path: '/images/hi3/weapons/fuyu-terminal-cn-9-2-schedule.png',
  url: 'https://fastcdn.mihoyo.com/content-v2/bh3/167423/00bdf3faeecad231e79494c5e2a1c521_4669876530876532526.png',
  sha256: '2fa080d5c1c69937a14a032e8211a120b3c99301497c9e68d75056a76a20fbd2' }

// A second bounded intake, independent of the earlier Vita/base-weapon slice.
// The official schedule is already approved media and depicts the base weapon
// and stigma pool. It is evidence, never presented as PRI-ARM artwork.
export function prepareHi3GearIntake(input: Hi3GearIntakeInput, existing: { kind: string; structuredValue?: unknown }[]) {
  assert.deepEqual(Object.keys(input.baseline).sort(), Object.keys(identities).sort())
  assert.deepEqual(Object.keys(input.additions).sort(), Object.keys(identities).sort())
  assert.equal(input.review.actor, 'Codex')
  assert(Number.isFinite(Date.parse(input.review.checkedAt)) && input.review.rationale.length > 30)
  assert.equal(input.evidence.length, 3)
  assert.deepEqual(input.evidence.map(e => e.url).sort(), ['167468', '167423', '167420'].map(id => `https://bh3.mihoyo.com/news/694/${id}`).sort())
  for (const item of input.evidence) assert(item.text.length > 100 && digest(item.text) === item.sha256, 'Official snapshot changed')
  assert.deepEqual(input.media, [image], 'Only the previously approved official schedule may be referenced')
  const candidates: Record<string, string> = {}, baselines: Record<string, string> = {}
  const sources = []
  for (const family of Object.keys(identities) as Family[]) {
    const original = JSON.parse(input.baseline[family])
    assert(Array.isArray(original) && original.every(row => typeof row.id === 'string'))
    assert.equal(new Set(original.map(row => row.id)).size, original.length)
    assert.equal(input.additions[family].length, 1, 'Exactly one new row per reviewed family')
    const row = input.additions[family][0]; assertJSON(row)
    assert.deepEqual(Object.keys(row).sort(), [...common, ...(family === 'weapons' ? ['rank', 'weaponType', 'weaponTypeEn'] : [])].sort(), 'Unreviewed shape')
    assert.equal(row.id, identities[family], 'Identity outside the reviewed gear slice')
    assert(!original.some(old => old.id === row.id), 'Identity exists in raw')
    assert(!existing.some(old => old.kind === family && (old.structuredValue as any)?.id === row.id), 'Identity exists in CMS')
    for (const value of Object.values(row)) assert(typeof value === 'string' && value.trim() && !/[<>\u0000-\u0008]/.test(value), 'Safe nonempty text required')
    assert.equal(row.releaseVersion, '9.2'); assert.equal(row.status, 'officially-announced')
    for (const key of ['description', 'descriptionEn', 'descriptionJa']) assert(String(row[key]).includes('9.2'))
    if (family === 'weapons') {
      assert.equal(row.rank, 'unverified', 'Do not infer a PRI-ARM star count from the base weapon')
      assert.equal(row.weaponTypeEn, 'Drive Core')
      assert.equal(row.name, '覆羽终端·掌中度星')
    } else assert.equal(row.name, '威廉·赫歇尔（星空的谱乐师）')
    const sourcePath = `packages/data/games/hi3/raw-${family}.json`
    const text = JSON.stringify([...original, row], null, 2) + '\n'
    candidates[sourcePath] = text; baselines[sourcePath] = digest(input.baseline[family])
    sources.push(snapshot('hi3', sourcePath, 'raw-json', text))
  }
  const full = unifiedPlan(sources, ['hi3'])
  const { planSHA256: _old, ...manifest } = full
  manifest.sources = full.sources.map(source => ({ ...source, records: source.records.filter(row => (row.structuredValue as any)?.id === identities[row.kind as Family]) }))
  manifest.scopeCoverage = [{ game: 'hi3', sourceCount: 2, recordCount: 2, delegated: [] }]
  const plan = { ...manifest, planSHA256: digest(canonical(manifest)) }; verifyUnifiedPlan(plan)
  assert.equal(plan.sources.flatMap(source => source.records).length, 2)
  const evidence = { contract: 'hi3-cn92-gear-intake-v1', baselineSHA256: baselines,
    candidates: Object.fromEntries(Object.entries(candidates).map(([file, text]) => [file, digest(text)])),
    officialEvidence: input.evidence.map(({ url, sha256 }) => ({ url, sha256 })), media: input.media, review: input.review, planSHA256: plan.planSHA256 }
  return { plan, candidates, evidence, pin: digest(canonical(evidence)) }
}

export function exportHi3GearIntake(prepared: ReturnType<typeof prepareHi3GearIntake>, baseline: Record<string, string>,
  records: Parameters<typeof exportHi3AdditiveIntake>[2], gameID: number) {
  assert.equal(prepared.evidence.contract, 'hi3-cn92-gear-intake-v1')
  verifyUnifiedPlan(prepared.plan)
  assert.equal(prepared.plan.sources.flatMap(source => source.records).length, 2)
  return exportHi3AdditiveIntake(prepared, baseline, records, gameID)
}
