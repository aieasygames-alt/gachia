import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { wuwaCharacterInput } from './fixtures/wuwa-new-character'
import { isWuWaNewCharacter, validateWuWaNewCharacter, validateWuWaCharacterInput, wuwaNewCharacterDraft, wuwaExistingCharacterIDs, wuwaReviewPins } from '../src/wuwa-new-character'
import { exportUnifiedContent } from '../src/unified-export'
import { exportDesktopGuides } from '../src/desktop-export'

test('reserved identities cover the legacy baseline while additive identities remain valid CMS inputs', () => {
  const rows = JSON.parse(readFileSync(new URL('../../../packages/data/games/wuwa/raw-characters.json', import.meta.url), 'utf8'))
  assert.deepEqual([...wuwaExistingCharacterIDs].sort(), rows.filter((row: any) => !row.foundationSource).map((row: { id: string }) => row.id).sort())
  assert.equal(new Set(rows.map((row: any) => row.id)).size, rows.length)
  for (const row of rows.filter((row: any) => row.foundationSource)) {
    assert(!(wuwaExistingCharacterIDs as readonly string[]).includes(row.id))
    const input = wuwaCharacterInput()
    validateWuWaCharacterInput({ ...input, foundation: { ...input.foundation, id: row.id } })
  }
})

test('new WuWa characters use independent additive provenance and never invent stats or translations', () => {
  const draft = wuwaNewCharacterDraft(15, wuwaCharacterInput())
  validateWuWaNewCharacter(draft)
  assert.equal(isWuWaNewCharacter(draft), true)
  assert.equal(draft.hold, true); assert.equal(draft._status, 'draft')
  assert.equal(draft.stableKey, 'wuwa:new-character:wuwa-contract-fixture')
  for (const key of ['stats', 'image', 'nameEn', 'skills', 'ascensionMaterials']) assert.equal(key in draft.structuredValue, false)
  for (const key of ['sourcePath', 'sourceSHA256', 'locator', 'unifiedContent']) assert.equal(key in draft.sourceRecord, false)
  const pins = wuwaReviewPins(draft)
  assert.match(pins.sourceSHA256, /^[a-f0-9]{64}$/)
  assert.notEqual(wuwaReviewPins({ ...draft, structuredValue: { ...draft.structuredValue, description: '修订的隔离角色说明。' } }).valueSHA256, pins.valueSHA256)
})

test('missing evidence, unsupported fields, unsafe text, URL spoofing and reused public identities fail', () => {
  const input = wuwaCharacterInput()
  const badInputs = [
    { ...input, evidence: [] }, { ...input, publish: true },
    { ...input, foundation: { ...input.foundation, id: 'verina' } },
    { ...input, foundation: { ...input.foundation, id: '../escape' } },
    { ...input, foundation: { ...input.foundation, stats: { hp: 12345 } } },
    { ...input, foundation: { ...input.foundation, element: 'Unknown' } },
    { ...input, foundation: { ...input.foundation, description: '<script>alert(1)</script>' } },
    ...['https://mc.kurogames.com.evil.test/main/news/detail/5779', 'https://mc.kurogames.com@evil.test/main/news/detail/5779', 'http://mc.kurogames.com/main/news/detail/5779'].map(url => ({ ...input, evidence: [{ ...input.evidence[0], url }] })),
    { ...input, evidence: [{ ...input.evidence[0], checkedOn: '2026-02-31' }] },
    { ...input, evidence: [{ ...input.evidence[0], checkedOn: '2099-01-01' }] },
    { ...input, evidence: [{ ...input.evidence[0], snapshotSHA256: '' }] },
    { ...input, evidence: [{ ...input.evidence[0], fields: ['name'] }] },
  ]
  for (const bad of badInputs) assert.throws(() => validateWuWaCharacterInput(bad))
})

test('identity/provenance and factual fields are immutable; only safe description copy edits are permitted in B', () => {
  const draft = wuwaNewCharacterDraft(15, wuwaCharacterInput())
  validateWuWaNewCharacter({ ...draft, structuredValue: { ...draft.structuredValue, description: '修订的隔离角色说明。' } }, draft)
  for (const patch of [{ game: 1 }, { stableKey: 'unified:wuwa:forged' }, { legacyId: 'other' }, { legacyPath: '/genshin/characters/other' },
    { sourceRecord: { ...draft.sourceRecord, evidence: [] } }, { structuredValue: { ...draft.structuredValue, name: '另一个角色' } }, { title: '绕过结构编辑器' }]) {
    assert.throws(() => validateWuWaNewCharacter({ ...draft, ...patch }, draft))
  }
})

test('both existing export channels reject additive character records, including CMS-reviewed records', () => {
  const draft = wuwaNewCharacterDraft(15, wuwaCharacterInput())
  for (const row of [draft, { ...draft, hold: false, _status: 'published' }]) {
    for (const preview of [true, false]) {
      assert.throws(() => exportUnifiedContent([row as any], [], [], preview))
      assert.throws(() => exportDesktopGuides('[]', 'wuwa', [row], preview))
    }
  }
})
