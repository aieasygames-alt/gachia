import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { exportWuWaCharacter, wuwaCharacterExportPaths, wuwaExportRecordPin, wuwaExportSHA } from '../src/wuwa-character-export'
import { wuwaNewCharacterDraft, wuwaReviewPins } from '../src/wuwa-new-character'
import { wuwaCharacterInput } from './fixtures/wuwa-new-character'
import { searchProjection } from '../../../packages/data/scripts/game-public-projections.mjs'

const baseline = () => new Map<string, string>(wuwaCharacterExportPaths.map(file => [file, readFileSync(new URL('../../../' + file, import.meta.url), 'utf8')]))
const snapshot = Buffer.from('{"isolatedTestEvidence":true}')
function fixture(reviewed = false) {
  const input = wuwaCharacterInput()
  input.evidence[0]!.snapshotSHA256 = wuwaExportSHA(snapshot)
  const record: Record<string, any> = { ...wuwaNewCharacterDraft(15, input), id: 2972, updatedAt: '2026-11-28T00:00:00.000Z' }
  if (reviewed) {
    record.hold = false; record._status = 'published'
    record.reviewEvidence = { wuwaCharacterReview: { ...wuwaReviewPins(record), actorID: 1,
      reviewedAt: '2026-11-28T00:00:00.000Z', note: '仅用于隔离数据导出合同测试的审核说明。' } }
  }
  return { mode: (reviewed ? 'reviewed' : 'preview') as 'preview' | 'reviewed', record,
    game: { id: 15, key: 'wuwa' }, expectedPins: wuwaReviewPins(record), baseline: baseline(),
    evidenceSnapshots: new Map([[wuwaExportSHA(snapshot), snapshot]]) }
}

test('preview adds one foundation with no invented translations, image, numerical data or release status', () => {
  const input = fixture(), result = exportWuWaCharacter(input)
  assert.equal(result.character.element, 'spectro')
  assert.equal(result.character.weaponType, 'Pistols')
  assert.equal(result.character.status, 'foundation-only')
  assert.equal(result.character.acquisition, input.record.structuredValue.acquisition)
  assert.equal(result.character.foundationSource?.region, 'CN')
  for (const key of ['nameEn', 'nameJa', 'descriptionEn', 'image', 'stats', 'skills', 'tierRank', 'ascensionMaterials', 'skillMaterials']) {
    assert.equal(key in result.character, false)
  }
  assert.equal(result.manifest.websitePublishReady, false)
  const baselineCount = JSON.parse(input.baseline.get(wuwaCharacterExportPaths[0])!).length
  assert.deepEqual(result.manifest.characterCount, { before: baselineCount, candidate: baselineCount + 1 })
  assert.equal(result.manifest.record.hold, true)
  assert.match(result.manifest.blockers.join(' '), /regenerated in reviewed mode/)
})

test('all existing characters, route IDs, other games and non-character search categories remain identical', () => {
  const input = fixture(), before = structuredClone(input.record), result = exportWuWaCharacter(input)
  assert.deepEqual(input.record, before)
  assert.equal(result.files.get(wuwaCharacterExportPaths[0]), result.files.get(wuwaCharacterExportPaths[1]))
  for (const file of wuwaCharacterExportPaths) {
    assert.equal(wuwaExportSHA(result.files.get(file)!), result.manifest.outputFiles[file])
    const old = JSON.parse(input.baseline.get(file)!), next = JSON.parse(result.files.get(file)!)
    if (file.endsWith('raw-characters.json')) {
      assert.deepEqual(next.slice(0, -1), old)
      assert.deepEqual(next.at(-1), result.character)
    } else if (file.endsWith('games.json')) {
      assert.equal(next.games.wuwa.characters.pop(), result.character.id)
      assert.deepEqual(next, old)
    } else {
      const locale = /search-(zh|en|ja)/.exec(file)![1]!
      assert.deepEqual(next.wuwa.characters.pop(), searchProjection([result.character], locale)[0])
      assert.deepEqual(next, old)
    }
  }
})

test('missing localized names use source Chinese in each search candidate without claiming an English alias', () => {
  const result = exportWuWaCharacter(fixture())
  for (const locale of ['zh', 'en', 'ja']) {
    const row = JSON.parse(result.files.get(`apps/web/public/data-manifest/search-${locale}.json`)!).wuwa.characters.at(-1)
    assert.equal(row.name, result.character.name)
    assert.equal(row.nameAlt, locale === 'zh' ? '' : result.character.name)
  }
})

test('reviewed data requires published/hold=false plus current server review pins; preview is never publish-ready', () => {
  const draft = fixture()
  assert.throws(() => exportWuWaCharacter({ ...draft, mode: 'reviewed' }), /CMS publication/)
  const input = fixture(true)
  const result = exportWuWaCharacter(input)
  assert.equal(result.manifest.mode, 'reviewed'); assert.equal(result.manifest.websitePublishReady, false)
  for (const patch of [
    { hold: true }, { _status: 'draft' }, { reviewEvidence: null },
    { structuredValue: { ...input.record.structuredValue, description: '审核后已变更的说明。' } },
    { reviewEvidence: { wuwaCharacterReview: { ...input.record.reviewEvidence.wuwaCharacterReview, actorID: null } } },
  ]) {
    const record = { ...input.record, ...patch }
    assert.throws(() => exportWuWaCharacter({ ...input, record, expectedPins: wuwaReviewPins(record) }))
  }
})

test('wrong game, source/content pins, mutated identity and unsupported facts fail before producing data', () => {
  const input = fixture()
  for (const change of [
    { game: { id: 1, key: 'wuwa' } }, { game: { id: 15, key: 'genshin' } },
    { expectedPins: { ...input.expectedPins, valueSHA256: '0'.repeat(64) } },
    { expectedPins: { ...input.expectedPins, sourceSHA256: '0'.repeat(64) } },
    { record: { ...input.record, legacyPath: '/wuwa/characters/other' } },
    { record: { ...input.record, updatedAt: '' } },
    { record: { ...input.record, structuredValue: { ...input.record.structuredValue, image: '/images/test.webp' } } },
  ]) assert.throws(() => exportWuWaCharacter({ ...input, ...change }))
})

test('exact official snapshot bytes are mandatory; SHA formatting alone cannot qualify evidence', () => {
  const input = fixture()
  assert.throws(() => exportWuWaCharacter({ ...input, evidenceSnapshots: new Map() }), /snapshot bytes/)
  assert.throws(() => exportWuWaCharacter({ ...input, evidenceSnapshots: new Map([[wuwaExportSHA(snapshot), Buffer.from('changed')]]) }), /snapshot bytes/)
})

test('mirror, route, search, duplicate and missing-baseline drift all fail closed', () => {
  const input = fixture()
  for (const mutate of [
    (files: Map<string, string>) => files.delete(wuwaCharacterExportPaths[0]),
    (files: Map<string, string>) => files.set('apps/web/public/data/wuwa/raw-characters.json', '[]'),
    (files: Map<string, string>) => files.set('apps/web/public/data-manifest/games.json', '{"version":1,"games":{"wuwa":{"characters":[]}}}'),
    ...['zh', 'en', 'ja'].map(locale => (files: Map<string, string>) => {
      const file = `apps/web/public/data-manifest/search-${locale}.json`, value = JSON.parse(files.get(file)!)
      value.wuwa.characters[0].name = 'stale'; files.set(file, JSON.stringify(value))
    }),
    (files: Map<string, string>) => {
      const rows = JSON.parse(files.get(wuwaCharacterExportPaths[0])!); rows.push(rows[0])
      for (const file of wuwaCharacterExportPaths.slice(0, 2)) files.set(file, JSON.stringify(rows))
    },
    (files: Map<string, string>) => {
      const rows = JSON.parse(files.get(wuwaCharacterExportPaths[0])!); rows.push(input.record.structuredValue)
      for (const file of wuwaCharacterExportPaths.slice(0, 2)) files.set(file, JSON.stringify(rows))
    },
  ]) {
    const files = baseline(); mutate(files)
    assert.throws(() => exportWuWaCharacter({ ...input, baseline: files }))
  }
})

test('candidate bytes are deterministic and revision pins include review, editorial state and update time', () => {
  const input = fixture()
  assert.deepEqual(exportWuWaCharacter(input), exportWuWaCharacter(input))
  const pin = wuwaExportRecordPin(input.record)
  for (const patch of [{ updatedAt: '2026-11-28T00:00:01.000Z' }, { hold: false }, { _status: 'published' },
    { reviewEvidence: { changed: true } }, { game: 1 }]) assert.notEqual(wuwaExportRecordPin({ ...input.record, ...patch }), pin)
  assert.equal(wuwaExportRecordPin({ ...input.record, unrelatedAdminDisplay: 'ignored' }), pin)
})
