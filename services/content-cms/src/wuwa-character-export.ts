import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'
import type { WuWaCharacter } from '../../../packages/data/games/wuwa/types'
import { searchProjection } from '../../../packages/data/scripts/game-public-projections.mjs'
import { canonical } from './record-mapping'
import { validateWuWaNewCharacter, validateWuWaCharacterReview, wuwaReviewPins } from './wuwa-new-character'

export const wuwaCharacterExportPaths = [
  'packages/data/games/wuwa/raw-characters.json',
  'apps/web/public/data/wuwa/raw-characters.json',
  'apps/web/public/data-manifest/games.json',
  'apps/web/public/data-manifest/search-zh.json',
  'apps/web/public/data-manifest/search-en.json',
  'apps/web/public/data-manifest/search-ja.json',
] as const
export type WuWaCharacterExportMode = 'preview' | 'reviewed'
type Row = Record<string, any>
export const wuwaExportSHA = (bytes: string | Uint8Array) => createHash('sha256').update(bytes).digest('hex')
const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'

// Includes editorial state and revision time, so editing while an export runs invalidates it.
export function wuwaExportRecordPin(record: Row) {
  const keys = ['id', 'stableKey', 'game', 'kind', 'legacyId', 'legacyPath', 'bodyFormat', 'sourceRecord',
    'structuredValue', 'hold', '_status', 'reviewEvidence', 'updatedAt']
  return wuwaExportSHA(canonical(Object.fromEntries(keys.map(key => [key, record[key] ?? null]))))
}

/** A data candidate, never a deployment authorization. The caller reads records from the authenticated CMS. */
export function exportWuWaCharacter({ mode, record, game, expectedPins, baseline, evidenceSnapshots }: {
  mode: WuWaCharacterExportMode
  record: Row
  game: { id: number | string; key: string }
  expectedPins: { sourceSHA256: string; valueSHA256: string }
  baseline: ReadonlyMap<string, string>
  evidenceSnapshots: ReadonlyMap<string, Uint8Array>
}) {
  assert(mode === 'preview' || mode === 'reviewed', 'Explicit preview or reviewed mode required')
  assert(game.key === 'wuwa' && record.game === game.id, 'CMS game relationship mismatch')
  assert(/^[1-9]\d*$/.test(String(record.id)) && typeof record.updatedAt === 'string'
    && Number.isFinite(Date.parse(record.updatedAt)), 'CMS record ID and revision time required')
  validateWuWaNewCharacter(record)
  assert.deepEqual(wuwaReviewPins(record), expectedPins, 'CMS source/content pins changed')
  assert(['draft', 'published'].includes(record._status) && typeof record.hold === 'boolean', 'Invalid editorial state')
  if (mode === 'reviewed') {
    assert(record._status === 'published' && record.hold === false, 'Reviewed export requires CMS publication without a hold')
    validateWuWaCharacterReview(record)
  }
  for (const evidence of record.sourceRecord.evidence) {
    const bytes = evidenceSnapshots.get(evidence.snapshotSHA256)
    assert(bytes && wuwaExportSHA(bytes) === evidence.snapshotSHA256, 'Pinned official snapshot bytes required')
  }
  assert.deepEqual([...baseline.keys()].sort(), [...wuwaCharacterExportPaths].sort(), 'Exact six-file website baseline required')
  const raw = baseline.get(wuwaCharacterExportPaths[0])!
  assert.equal(raw, baseline.get(wuwaCharacterExportPaths[1]), 'Character mirrors differ before export')
  const existing = JSON.parse(raw)
  assert(Array.isArray(existing) && existing.length > 0, 'Existing character array required')
  const ids = existing.map(row => row?.id)
  assert(ids.every(id => typeof id === 'string' && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id))
    && new Set(ids).size === ids.length, 'Invalid or duplicate baseline character IDs')
  const value = record.structuredValue
  assert(!ids.includes(value.id), 'Additive character already exists in the website baseline')
  const character: WuWaCharacter = {
    id: value.id, name: value.name, rarity: value.rarity, element: value.element.toLowerCase(), weaponType: value.weaponType,
    description: value.description, releaseVersion: value.releaseVersion, status: 'foundation-only', acquisition: value.acquisition,
    foundationSource: { region: 'CN', checkedOn: record.sourceRecord.evidence.map((e: Row) => e.checkedOn).sort()[0],
      sources: [...new Set<string>(record.sourceRecord.evidence.map((e: Row) => e.url))] },
  }
  const files = new Map<string, string>()
  for (const path of wuwaCharacterExportPaths.slice(0, 2)) files.set(path, json([...existing, character]))
  const games = JSON.parse(baseline.get(wuwaCharacterExportPaths[2])!)
  assert(games.version === 1 && games.games?.wuwa && isDeepStrictEqual(games.games.wuwa.characters, ids), 'Route manifest differs from character baseline')
  games.games.wuwa.characters.push(character.id)
  files.set(wuwaCharacterExportPaths[2], json(games))
  for (const locale of ['zh', 'en', 'ja'] as const) {
    const path = `apps/web/public/data-manifest/search-${locale}.json`
    const search = JSON.parse(baseline.get(path)!)
    assert(isDeepStrictEqual(search.wuwa?.characters, searchProjection(existing, locale)), `Search ${locale} differs from character baseline`)
    search.wuwa.characters.push(...searchProjection([character], locale))
    files.set(path, json(search))
  }
  return { character, files, manifest: {
    contract: 'wuwa-character-data-candidate-v1', mode, websitePublishReady: false,
    record: { id: record.id, stableKey: record.stableKey, updatedAt: record.updatedAt, ...expectedPins,
      recordSHA256: wuwaExportRecordPin(record), status: record._status, hold: record.hold },
    baselineFiles: Object.fromEntries([...baseline].map(([path, bytes]) => [path, wuwaExportSHA(bytes)])),
    outputFiles: Object.fromEntries([...files].map(([path, bytes]) => [path, wuwaExportSHA(bytes)])),
    characterSHA256: wuwaExportSHA(json(character)),
    characterCount: { before: existing.length, candidate: existing.length + 1 },
    unchangedExistingCharacters: existing.length,
    routes: ['zh', 'en', 'ja'].map(locale => `/${locale}/wuwa/characters/${character.id}`),
    localization: 'Unverified localized names/descriptions omitted; display and search fall back to source Chinese.',
    blockers: ['Official image intake', 'Full website build, route and UI acceptance', 'Preview and production release acceptance',
      ...(mode === 'preview' ? ['Preview data must be regenerated in reviewed mode after CMS review'] : [])],
    factVerification: 'Snapshot hashes prove byte identity; a human must verify the source and every factual field.',
  } }
}
