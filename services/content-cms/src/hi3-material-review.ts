import assert from 'node:assert/strict'
import { isDeepStrictEqual } from 'node:util'
import { assertJSON, validateUnifiedRecord } from './unified-content'
import { editingProjection } from './published-editing-guard'

// Material acquisition prose happens to be called "source". The general
// provenance guard must remain closed to REST requests and other games.
const authority = Symbol('reviewed HI3 material prose transaction')
const identities = new Set(['source-prism', 'ether-fuel', 'weeping-philosopher-stigma-option', 'honkai-shard'])
const prose = ['source', 'sourceEn', 'sourceJa']
const editable = new Set(['name', 'nameEn', 'nameJa', 'rarity', ...prose])

export function validateHi3MaterialReview(next: any, original: any) {
  assert(original && next.sourceRecord?.game === 'hi3' && next.sourceRecord?.family === 'materials', 'HI3 material scope required')
  assert(identities.has(next.structuredValue?.id), 'Unreviewed HI3 material identity')
  assertJSON(next.structuredValue)
  const before = original.structuredValue, after = next.structuredValue
  assert.deepEqual(Object.keys(after).sort(), Object.keys(before).sort(), 'Material field shape changed')
  for (const key of Object.keys(before)) {
    assert.equal(typeof after[key], typeof before[key], 'Material field type changed')
    if (!editable.has(key)) assert.deepEqual(after[key], before[key], 'Unreviewed material field')
    if (typeof after[key] === 'string') assert(after[key].trim() && !/[<\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(after[key]) && !/(?:javascript|vbscript|data)\s*:/i.test(after[key]), 'Unsafe material prose')
  }
  assert.equal(after.rarity, 0, 'This review records unknown star count only')
  // Validate immutable sourceRecord/identity and all other generic restrictions.
  // Only the three acquisition-prose leaves use this reviewed exception.
  const normalized = { ...after }
  for (const key of prose) normalized[key] = next.sourceRecord.original[key]
  validateUnifiedRecord({ ...next, structuredValue: normalized }, original)
  assert.deepEqual(next.reviewEvidence, original.reviewEvidence, 'Review provenance changed')
}

export function hi3MaterialReviewContext(original: any, next: any) {
  validateHi3MaterialReview(next, original)
  return { [authority]: { before: { id: original.id, updatedAt: original.updatedAt, ...editingProjection(original) }, after: editingProjection(next) } }
}

export function guardHi3MaterialReview(next: any, original: any, context: any) {
  const grant = context?.[authority]
  if (!grant) return false
  assert(isDeepStrictEqual(grant.before, { id: original?.id, updatedAt: original?.updatedAt, ...editingProjection(original) }), 'Material pre-state changed')
  assert(isDeepStrictEqual(grant.after, editingProjection(next)), 'Material write differs from reviewed proposal')
  validateHi3MaterialReview(next, original)
  return true
}
