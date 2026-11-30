import { test } from 'node:test'
import assert from 'node:assert/strict'
import { approvedHomepageSettings, assertIndexableCanonical, recordHomeEntries } from '../src/homepage-publication'

const value = () => ({ id: 'banner-schedule-guide', title: '鸣潮3.8', summary: '已核验国服信息。', content: '已审核正文。'.repeat(25), updatedAt: '2026-11-27' })
const record = () => ({ id: 2532, _status: 'published', hold: false, sourceRecord: { game: 'wuwa', family: 'guides' }, structuredValue: value() })
test('CMS approval does not bypass exact public content verification', () => {
  assert.throws(() => recordHomeEntries({ ...record(), _status: 'draft' }, 'wuwa', [value()]))
  assert.throws(() => recordHomeEntries({ ...record(), hold: true }, 'wuwa', [value()]))
  assert.throws(() => recordHomeEntries(record(), 'wuwa', [{ ...value(), summary: 'old public text' }]))
  const entries = recordHomeEntries(record(), 'wuwa', [value()], new Date('2026-11-30T00:00:00Z'))
  assert.equal(entries.length, 1)
  assert.equal(entries[0].locale, 'zh')
  assert.equal(entries[0].publishedAt, undefined)
  assert.equal(entries[0].verifiedAt, '2026-11-27')
})
test('homepage settings must be approved and canonical pages must allow indexing', () => {
  assert.throws(() => approvedHomepageSettings({ _status: 'draft', featured: [] }))
  assert.deepEqual(approvedHomepageSettings({ _status: 'published', featured: [] }), { featured: [] })
  const url = 'https://gachia.com/zh/wuwa/guides/banner-schedule-guide'
  assertIndexableCanonical(`<link rel="canonical" href="${url}"><meta name="robots" content="index, follow">`, url)
  assert.throws(() => assertIndexableCanonical(`<link rel="canonical" href="${url}"><meta name="robots" content="noindex, follow">`, url))
  assert.throws(() => assertIndexableCanonical('', url))
})
