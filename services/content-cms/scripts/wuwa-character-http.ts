import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { readFile, rm, writeFile } from 'node:fs/promises'
import { once } from 'node:events'
import path from 'node:path'
import { localEnvironment, projectRoot } from '../src/local-environment'
import { digest } from '../src/legacy-intake'
import { wuwaCharacterInput } from '../tests/fixtures/wuwa-new-character'
import { validateWuWaCharacterInput, wuwaNewCharacterDraft, wuwaReviewPins } from '../src/wuwa-new-character'

const args = process.argv.slice(2)
assert(args.length === 0 || args.length === 6 && args[0] === '--input' && args[2] === '--pin' && args[4] === '--receipt', 'Use no arguments, or --input PATH --pin SHA256 --receipt PATH')
const input = args.length ? await readFile(args[1]).then(bytes => {
  assert(Buffer.from(bytes.toString('utf8')).equals(bytes), 'Exact UTF-8 bytes required')
  assert.equal(digest(bytes.toString('utf8')), args[3], 'Pinned acceptance input required')
  return JSON.parse(bytes.toString('utf8'))
}) : wuwaCharacterInput()
validateWuWaCharacterInput(input)
assert(!process.env.CMS_MODE || process.env.CMS_MODE === 'sqlite-local', 'HTTP acceptance only supports a disposable SQLite database')
process.env.CMS_LOCAL_ONLY = '1'
process.env.CMS_LOCAL_NAMESPACE = `wuwa-http-${randomUUID()}`
process.env.PAYLOAD_SECRET = randomUUID() + randomUUID()
const local = localEnvironment()
const base = 'http://127.0.0.1:3116'
try {
  await fetch(base, { signal: AbortSignal.timeout(1000) })
  throw new Error('Port 3116 already responds; refusing an unrelated server')
} catch (error) { if (!(error instanceof TypeError)) throw error }
const { getPayload } = await import('payload')
const { default: config } = await import('../src/payload.config')
const payload = await getPayload({ config })
const password = randomUUID() + 'Aa1!'
let gameID = 0
try {
  for (const role of ['admin', 'editor', 'reviewer'] as const) await payload.create({ collection: 'users', overrideAccess: true,
    data: { email: `wuwa-http-${role}@example.invalid`, password, role } })
  gameID = (await payload.create({ collection: 'games', overrideAccess: true,
    data: { key: 'wuwa', name: '鸣潮隔离验收', region: 'cn', legacyRegistry: {} } })).id
} finally { await payload.destroy() }

const server = spawn(process.execPath, [path.join(projectRoot, 'node_modules/next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', '3116'], {
  cwd: projectRoot, env: { ...process.env, NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'pipe', 'pipe'],
})
let logs = ''
server.stdout.on('data', chunk => { logs = (logs + chunk).slice(-12000) })
server.stderr.on('data', chunk => { logs = (logs + chunk).slice(-12000) })
const checks: { label: string; status: number }[] = []
let receipt: Record<string, unknown> | undefined
async function request(url: string, options: RequestInit = {}) {
  return fetch(base + url, { ...options, signal: AbortSignal.timeout(15000) })
}
async function check(label: string, url: string, status: number, token?: string, method = 'GET', data?: unknown) {
  const response = await request(url, { method, headers: { 'Content-Type': 'application/json', Origin: 'http://127.0.0.1:3100',
    ...(token ? { Authorization: `JWT ${token}` } : {}) }, ...(data === undefined ? {} : { body: JSON.stringify(data) }) })
  const text = await response.text()
  assert.equal(response.status, status, `${label}: ${text.slice(0, 500)}`)
  checks.push({ label, status })
  return JSON.parse(text)
}
try {
  let ready = false
  for (let i = 0; i < 80; i++) {
    assert.equal(server.exitCode, null, 'Isolated server exited early')
    try { ready = (await request('/admin/login')).status === 200 } catch { /* wait for our process */ }
    if (ready) break
    await new Promise(resolve => setTimeout(resolve, 500))
  }
  assert(ready, 'Built isolated CMS must serve the login page')
  await check('anonymous create denied', '/api/content-records/wuwa-character-drafts', 403, undefined, 'POST', input)
  const tokens: Record<string, string> = {}
  for (const role of ['admin', 'editor', 'reviewer']) tokens[role] = (await check(`${role} login`, '/api/users/login', 200, undefined, 'POST', { email: `wuwa-http-${role}@example.invalid`, password })).token
  const pathName = '/api/content-records/wuwa-character-drafts'
  await check('missing evidence denied', pathName, 400, tokens.editor, 'POST', { ...input, evidence: [] })
  await check('reused public identity denied', pathName, 400, tokens.editor, 'POST', { ...input, foundation: { ...input.foundation, id: 'verina' } })
  await check('generic REST creation denied', '/api/content-records?draft=true', 403, tokens.admin, 'POST', wuwaNewCharacterDraft(gameID, input))
  const { doc, pins } = await check('controlled creation', pathName, 201, tokens.editor, 'POST', input)
  assert.equal(doc.hold, true); assert.equal(doc._status, 'draft'); assert.equal(doc.game, gameID)
  assert.deepEqual(doc.structuredValue, input.foundation)
  await check('duplicate creation denied', pathName, 409, tokens.editor, 'POST', input)
  const approvedBefore = await check('draft not publicly eligible', '/api/content-records?draft=false&where[_status][equals]=published&where[hold][equals]=false', 200, tokens.reviewer)
  assert.equal(approvedBefore.totalDocs, 0)
  const reviewURL = `/api/content-records/${doc.id}/wuwa-character-review`
  const approval = { ...pins, note: '已核对本批官方公告摘录和基础字段；隔离验收，不对外发布。' }
  await check('editor review denied', reviewURL, 403, tokens.editor, 'POST', approval)
  await check('stale review denied', reviewURL, 409, tokens.reviewer, 'POST', { ...approval, valueSHA256: '0'.repeat(64) })
  await check('direct unreviewed publication denied', `/api/content-records/${doc.id}`, 400, tokens.admin, 'PATCH', { _status: 'published', hold: false })
  const approved = await check('pinned reviewer approval', reviewURL, 200, tokens.reviewer, 'POST', approval)
  assert.equal(approved.doc.hold, false); assert.equal(approved.doc._status, 'published')
  assert.equal(approved.websiteChanged, false)
  const updated = await check('editor saves next held draft', `/api/content-records/${doc.id}?draft=true`, 200, tokens.editor, 'PATCH', {
    structuredValue: { ...input.foundation, description: input.foundation.description + ' 本句仅用于隔离验收。' },
  })
  assert.equal(updated.doc.hold, true); assert.equal(updated.doc.reviewEvidence, null)
  const published = await check('published revision remains intact', `/api/content-records/${doc.id}?draft=false&depth=0`, 200, tokens.reviewer)
  assert.deepEqual(published.structuredValue, input.foundation)
  assert.deepEqual(wuwaReviewPins(published), pins)
  await check('old pins cannot approve new draft', reviewURL, 409, tokens.reviewer, 'POST', approval)
  await check('withdrawal contract enforced', `/api/content-records/${doc.id}`, 409, tokens.admin, 'DELETE')
  const versions = await check('auditable version snapshots', `/api/content-records/versions?where[parent][equals]=${doc.id}`, 200, tokens.reviewer)
  assert(versions.totalDocs >= 3)
  const snapshot = versions.docs.find((row: any) => row.version._status === 'draft' && row.version.hold === true && !row.version.reviewEvidence
    && row.version.structuredValue.description === input.foundation.description)
  assert(snapshot)
  await check('native snapshot restore denied', `/api/content-records/versions/${snapshot.id}?draft=true`, 409, tokens.reviewer, 'POST', {})
  const restoreURL = `/api/content-records/${doc.id}/wuwa-character-restore`
  const restore = { ...wuwaReviewPins(updated.doc), versionID: snapshot.id, note: '恢复早期说明为挂起草稿，已发布角色版本保持。' }
  await check('editor snapshot restore denied', restoreURL, 403, tokens.editor, 'POST', restore)
  await check('stale snapshot restore denied', restoreURL, 409, tokens.reviewer, 'POST', { ...restore, valueSHA256: '0'.repeat(64) })
  const restored = await check('controlled snapshot-to-draft', restoreURL, 200, tokens.reviewer, 'POST', restore)
  assert.equal(restored.doc.hold, true); assert.equal(restored.doc._status, 'draft')
  assert.deepEqual(restored.doc.structuredValue, input.foundation)
  assert.equal(restored.doc.reviewEvidence.wuwaCharacterRestore.versionID, snapshot.id)
  const afterRestore = await check('published revision survives restoration', `/api/content-records/${doc.id}?draft=false&depth=0`, 200, tokens.reviewer)
  assert.equal(afterRestore.hold, false); assert.equal(afterRestore._status, 'published')
  assert.deepEqual(afterRestore.structuredValue, input.foundation)
  receipt = { status: 'passed', origin: base, build: 'next start', inputSHA256: args.length ? args[3] : digest(JSON.stringify(input)),
    stableKey: doc.stableKey, creationPins: pins, checks, checkCount: checks.length, versionSnapshots: versions.totalDocs,
    isolatedDatabaseOnly: true, residentCMSContentWrites: 0, publicWrites: 0, databaseRemovedOnExit: true }
} catch (error) {
  console.error(logs)
  throw error
} finally {
  if (server.exitCode === null) {
    server.kill('SIGTERM')
    await Promise.race([once(server, 'exit'), new Promise<void>(resolve => setTimeout(resolve, 5000))])
    if (server.exitCode === null) { server.kill('SIGKILL'); await once(server, 'exit') }
  }
  await rm(local.directory, { recursive: true, force: true })
}
assert(receipt)
if (args.length) await writeFile(args[5], JSON.stringify(receipt, null, 2) + '\n')
console.log(JSON.stringify(receipt, null, 2))
