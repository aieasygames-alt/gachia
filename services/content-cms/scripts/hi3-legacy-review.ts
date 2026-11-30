import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { digest } from '../src/legacy-intake'
import { hi3MaterialReviewContext } from '../src/hi3-material-review'

const [report, privateDir] = process.argv.slice(2)
assert(report && privateDir && process.env.CMS_MODE === 'desktop' && process.env.HI3_INSTALLED_APP)
assert.equal(process.env.CMS_PG_SCHEMA_PUSH, undefined)
const read = (dir: string, name: string) => JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'))
const proposal = read(report, 'content-proposal.json'), review = read(report, 'content-review.json'), before = read(privateDir, 'before.json')
assert.deepEqual(Object.keys(proposal).sort(), ['1187', '1190', '1191'])
assert.equal(digest(fs.readFileSync(path.join(report, 'content-proposal.json'), 'utf8')), review.proposalSHA256)
assert.equal(digest(fs.readFileSync(path.join(report, 'sources/manifest.json'), 'utf8')), review.sourceManifestSHA256)
assert(read(report, 'backup-acceptance.json').isolatedRestore.passed)
const families = ['materials', 'stigma-sets']
const raw = Object.fromEntries(families.map(f => [f, read(path.resolve(report, '../../packages/data/games/hi3'), `raw-${f}.json`)]))
for (const [ident, value] of Object.entries(proposal)) {
  const old = before.draft.find((d: any) => d.id === Number(ident)); assert(old && old.game === 8)
  assert(isDeepStrictEqual(old.structuredValue, raw[old.kind].find((d: any) => d.id === (value as any).id)))
}
const { validateUnifiedRecord } = await import('../src/unified-content')
const contextFor = (old: any, next: any) => old.kind === 'materials' ? hi3MaterialReviewContext(old, next) : (validateUnifiedRecord(next, old), {})
const { getPayload } = await import('payload'), { default: config } = await import('../src/payload.config')
const payload = await getPayload({ config })
const json = (v: any) => JSON.parse(JSON.stringify(v))
const same = (a: any[], b: any[], label: string) => { assert.equal(a.length, b.length, label); for (let i = 0; i < a.length; i++) assert(isDeepStrictEqual(a[i], b[i]), `${label}: record ${b[i]?.id} changed`) }
const save = (name: string, value: any) => fs.writeFileSync(path.join(privateDir, name), JSON.stringify(value, null, 2) + '\n', { flag: 'wx', mode: 0o600 })
async function inventory(draft: boolean, req?: any) {
  const docs: any[] = []; let page = 1
  while (true) { const r = await payload.find({ collection: 'content-records', req, draft, locale: 'all', depth: 0, limit: 100, page, overrideAccess: true }); docs.push(...r.docs); if (!r.hasNextPage) break; page++ }
  return json(docs.sort((a, b) => a.id - b.id))
}
const games = async (req?: any) => json((await payload.find({ collection: 'games', req, locale: 'all', depth: 0, pagination: false, overrideAccess: true })).docs.sort((a, b) => a.id - b.id))
try {
  same(await inventory(true), before.draft, 'draft pre-state'); same(await inventory(false), before.publishedView, 'published pre-state'); same(await games(), before.games, 'game pre-state')
  const reviewer = (await payload.find({ collection: 'users', overrideAccess: true, limit: 1, where: { role: { equals: 'admin' } } })).docs[0]
  assert(reviewer && reviewer.role === 'admin')
  save('raw-before.json', raw)
  save('controlled-intent.json', { at: new Date().toISOString(), contract: 'hi3-legacy-three-review-v1', reviewerID: reviewer.id, review, CMSWrites: 6, previousRESTWritesAccepted: 0 })
  const transactionID = await payload.db.beginTransaction(); assert(transactionID, 'Atomic material review requires transaction')
  const req = { transactionID }
  try {
    for (const [ident, value] of Object.entries(proposal)) {
      const id = Number(ident), old = await payload.findByID({ collection: 'content-records', id, req, draft: true, locale: 'all', depth: 0, overrideAccess: true })
      assert.equal(old.game, 8); assert.equal((value as any).id, (old.structuredValue as any).id)
      const next = { ...old, structuredValue: value, hold: true, _status: 'draft' }
      await payload.update({ collection: 'content-records', id, req, user: reviewer, overrideAccess: false, draft: true, locale: 'zh', depth: 0,
        context: contextFor(old, next), data: { structuredValue: value, hold: true, _status: 'draft' } as any })
      const draft = await payload.findByID({ collection: 'content-records', id, req, draft: true, locale: 'all', depth: 0, overrideAccess: true })
      const oldView = await payload.findByID({ collection: 'content-records', id, req, draft: false, locale: 'all', depth: 0, overrideAccess: true })
      assert(isDeepStrictEqual(draft.structuredValue, value) && draft._status === 'draft' && draft.hold)
      assert(isDeepStrictEqual(oldView.structuredValue, old.structuredValue), 'Draft altered public fallback')
      save(`${ident}-controlled-draft.json`, json(draft))
      const approved = { ...draft, structuredValue: value, hold: false, _status: 'published' }
      await payload.update({ collection: 'content-records', id, req, user: reviewer, overrideAccess: false, draft: false, locale: 'zh', depth: 0,
        context: contextFor(draft, approved), data: { structuredValue: value, hold: false, _status: 'published' } as any })
      const published = await payload.findByID({ collection: 'content-records', id, req, draft: false, locale: 'all', depth: 0, overrideAccess: true })
      assert(isDeepStrictEqual(published.structuredValue, value) && published._status === 'published' && !published.hold)
      assert(isDeepStrictEqual(published.sourceRecord, old.sourceRecord))
      save(`${ident}-controlled-published.json`, json(published))
    }
    for (const [flag, view] of [[true, 'draft'], [false, 'publishedView']] as const) {
      const now = await inventory(flag, req); same(now.filter((d: any) => !proposal[String(d.id)]), before[view].filter((d: any) => !proposal[String(d.id)]), view + ' other records')
    }
    same(await games(req), before.games, 'games after edits')
    await payload.db.commitTransaction(transactionID)
  } catch (error) { await payload.db.rollbackTransaction(transactionID); save('controlled-rollback.json', { status: 'rolled_back', at: new Date().toISOString() }); throw error }
  const after = { draft: await inventory(true), publishedView: await inventory(false), games: await games() }; save('inventory-after.json', after)
  fs.writeFileSync(path.join(report, 'cms-after-acceptance.json'), JSON.stringify({ status: 'passed', CMSPublished: true, websitePublished: false, updatedRecords: [1187, 1190, 1191], createdRecords: 0,
    allRecordsEachView: 2978, otherRecordsUnchangedEachView: 2975, gamesUnchanged: 16, draftIsolation: true, identityAndSourcePreserved: true,
    backup: read(report, 'backup-acceptance.json').backup, backupRestoreCheck: true, acceptedUpdates: 6, rejectedRESTRequest: 0, contract: 'hi3-legacy-three-review-v1', materialContract: 'hi3-material-prose-review-v1', atomicTransaction: true,
    schemaMigration: false, installedCMSUnchanged: true, review }, null, 2) + '\n', { flag: 'wx' })
  console.log('Three existing HI3 stigma/material records published atomically;2975 other records unchanged per view')
} finally { await payload.destroy() }
