import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { prepareHi3GearIntake, type Hi3GearIntakeInput } from '../src/hi3-cn92-gear-intake'
import { importUnifiedPlan } from '../src/unified-plan'
import { digest } from '../src/legacy-intake'
import { canonical } from '../src/record-mapping'

const [action, packetFile, beforeFile, outputFile, intentFile] = process.argv.slice(2)
assert(['prepare', 'create'].includes(action) && packetFile && beforeFile && outputFile)
const input: Hi3GearIntakeInput = JSON.parse(fs.readFileSync(packetFile, 'utf8'))
const before = JSON.parse(fs.readFileSync(beforeFile, 'utf8'))
assert.equal(before.games.find((game: any) => game.key === 'hi3')?.id, 8)
const existing = before.draft.filter((row: any) => row.game === 8)
const prepared = prepareHi3GearIntake(input, existing)
const repo = path.resolve(import.meta.dirname, '../../..')
for (const [file, sha] of Object.entries(prepared.evidence.baselineSHA256)) assert.equal(digest(fs.readFileSync(path.join(repo, file), 'utf8')), sha)
if (action === 'prepare') {
  assert(!intentFile)
  fs.writeFileSync(outputFile, JSON.stringify(prepared, null, 2) + '\n', { flag: 'wx' })
  console.log(JSON.stringify({ status: 'prepared', pin: prepared.pin, newRecords: 2, CMSWrites: false }))
} else {
  assert(intentFile && process.env.CMS_MODE === 'desktop' && process.env.HI3_INSTALLED_APP)
  assert.equal(process.env.CMS_PG_SCHEMA_PUSH, undefined)
  const saved = JSON.parse(fs.readFileSync(outputFile, 'utf8'))
  assert.equal(canonical(saved), canonical(prepared), 'Reconcile a changed intake packet before creation')
  // The config and collection schema match the installed server. Load config
  // from the same module tree as Payload to avoid duplicate runtime modules.
  // Schema push remains disabled; no server installation is changed.
  const { getPayload } = await import('payload')
  console.log('Payload module loaded')
  const { default: config } = await import('../src/payload.config')
  console.log('Matching desktop config loaded; schema push disabled')
  const payload = await getPayload({ config })
  console.log('Desktop database connected')
  try {
    const read = async (draft: boolean) => {
      const rows = []
      let page = 1
      while (true) {
        const result = await payload.find({ collection: 'content-records', overrideAccess: true, draft, locale: 'all', depth: 0, limit: 100, page })
        rows.push(...result.docs)
        if (!result.hasNextPage) break
        page++
      }
      console.log(`Inventory read: draft=${draft}, rows=${rows.length}`)
      return JSON.parse(JSON.stringify(rows.sort((a, b) => Number(a.id) - Number(b.id))))
    }
    const sameRows = (actual: any[], expected: any[], label: string) => {
      assert.equal(actual.length, expected.length, `${label}: record count changed`)
      for (let i = 0; i < expected.length; i++) {
        // Report only the differing ID; rendering an entire multi-MB inventory
        // as an assertion diff can exhaust memory and expose unrelated content.
        assert(isDeepStrictEqual(actual[i], expected[i]), `${label}: record ${expected[i].id} changed fields: ${[...new Set([...Object.keys(actual[i]), ...Object.keys(expected[i])])].filter(key => !isDeepStrictEqual(actual[i][key], expected[i][key])).join(',')}`)
      }
    }
    sameRows(await read(true), before.draft, 'CMS draft inventory')
    sameRows(await read(false), before.publishedView, 'CMS published-view inventory')
    const readGames = async () => JSON.parse(JSON.stringify((await payload.find({ collection: 'games', overrideAccess: true, locale: 'all', fallbackLocale: false, depth: 0, pagination: false })).docs.sort((a, b) => Number(a.id) - Number(b.id))))
    const games = await readGames()
    // The REST baseline omitted localized names (no locale selected). Preserve
    // its exact identity/registry fields, and additionally capture all local
    // names for a strict before/after comparison around the transaction.
    const normalizedGames = JSON.parse(JSON.stringify(games)).map((game: any) => {
      if (!Object.hasOwn(before.games.find((old: any) => old.id === game.id) ?? {}, 'name')) delete game.name
      return game
    })
    sameRows(normalizedGames, before.games, 'Game inventory')
    fs.writeFileSync(intentFile, JSON.stringify({ at: new Date().toISOString(), pin: prepared.pin, expectedNewRecords: 2 }) + '\n', { flag: 'wx', mode: 0o600 })
    const result = await importUnifiedPlan(payload, prepared.plan)
    assert.equal(result.created, 2); assert.equal(result.unchanged, 0)
    sameRows(await readGames(), games, 'All-locale game inventory after creation')
    const after = await read(true), keys = new Set(prepared.plan.sources.flatMap(s => s.records.map(row => row.stableKey)))
    sameRows(after.filter((row: any) => !keys.has(row.stableKey)), before.draft, 'Original draft inventory')
    const selected = after.filter((row: any) => keys.has(row.stableKey))
    assert.equal(selected.length, 2)
    assert(selected.every((row: any) => row.hold === true && row._status === 'draft' && row.game === 8))
    fs.writeFileSync(path.join(path.dirname(intentFile), 'created-drafts.json'), JSON.stringify(selected, null, 2) + '\n', { flag: 'wx', mode: 0o600 })
    console.log(JSON.stringify({ status: 'drafts_created', pin: prepared.pin, created: selected.map((row: any) => ({ id: row.id, kind: row.kind, legacyId: row.legacyId })), otherRecordsUnchanged: before.draft.length }))
  } finally { await payload.destroy() }
}
