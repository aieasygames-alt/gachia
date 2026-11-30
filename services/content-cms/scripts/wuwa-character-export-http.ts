import assert from 'node:assert/strict'
import { spawn, execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { localEnvironment, projectRoot } from '../src/local-environment'
import { wuwaCharacterInput } from '../tests/fixtures/wuwa-new-character'
import { wuwaCharacterExportPaths, wuwaExportSHA } from '../src/wuwa-character-export'

const [report] = process.argv.slice(2)
const repo = path.resolve(projectRoot, '../..')
assert(process.argv.length === 3 && report && path.isAbsolute(report)
  && report.startsWith(path.join(repo, 'reports') + path.sep), 'One existing absolute repository report directory required')
assert(!process.env.CMS_MODE || process.env.CMS_MODE === 'sqlite-local', 'Disposable SQLite mode only')
for (const key of ['DATABASE_URL', 'D1_DATABASE_ID', 'R2_BUCKET', 'PAYLOAD_PUBLIC_SERVER_URL']) assert(!process.env[key], 'Remote configuration forbidden')
const buildID = (await readFile(path.join(projectRoot, '.next/BUILD_ID'), 'utf8')).trim()
process.env.CMS_LOCAL_ONLY = '1'
process.env.CMS_LOCAL_NAMESPACE = 'wuwa-export-http-' + randomUUID()
process.env.PAYLOAD_SECRET = randomUUID() + randomUUID()
const local = localEnvironment(), base = 'http://127.0.0.1:3116'
try {
  await fetch(base, { signal: AbortSignal.timeout(1000) })
  throw new Error('Port 3116 is occupied; refusing an unrelated server')
} catch (error) { if (!(error instanceof TypeError)) throw error }
const scratch = await mkdtemp(path.join(report, '.http-export-'))
let server: ReturnType<typeof spawn> | undefined
let logs = ''
try {
  const { getPayload } = await import('payload')
  const { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })
  const password = randomUUID() + 'Aa1!'
  try {
    await payload.create({ collection: 'users', overrideAccess: true, data: { email: 'export-http@example.invalid', password, role: 'admin' } })
    await payload.create({ collection: 'games', overrideAccess: true, data: { key: 'wuwa', name: '隔离导出验收', region: 'cn', legacyRegistry: {} } })
  } finally { await payload.destroy() }
  server = spawn(process.execPath, [path.join(projectRoot, 'node_modules/next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', '3116'],
    { cwd: projectRoot, env: { ...process.env, NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'pipe', 'pipe'] })
  server.stdout!.on('data', chunk => { logs = (logs + chunk).slice(-12000) })
  server.stderr!.on('data', chunk => { logs = (logs + chunk).slice(-12000) })
  let ready = false
  for (let i = 0; i < 80; i++) {
    assert.equal(server.exitCode, null)
    try { ready = (await fetch(base + '/admin/login', { signal: AbortSignal.timeout(1000) })).status === 200 } catch { /* wait */ }
    if (ready) break
    await new Promise(resolve => setTimeout(resolve, 250))
  }
  assert(ready, 'Built CMS login must be available')
  let token: string | undefined
  const checks: { label: string; status: number }[] = []
  async function request(label: string, endpoint: string, body?: unknown) {
    const response = await fetch(base + endpoint, { method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json', Origin: 'http://127.0.0.1:3100', ...(token ? { Authorization: `JWT ${token}` } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(15000) })
    assert(response.ok, `${label}: ${response.status}`)
    checks.push({ label, status: response.status })
    return response.json()
  }
  token = (await request('isolated admin login', '/api/users/login', { email: 'export-http@example.invalid', password })).token
  const input = wuwaCharacterInput(), snapshot = Buffer.from('{"isolatedHTTPExportEvidence":true}')
  input.evidence[0]!.snapshotSHA256 = wuwaExportSHA(snapshot)
  const snapshotFile = path.join(scratch, 'evidence.json'); await writeFile(snapshotFile, snapshot)
  const { doc, pins } = await request('controlled isolated draft creation', '/api/content-records/wuwa-character-drafts', input)
  const baselineFiles: Record<string, string> = {}
  for (const file of wuwaCharacterExportPaths) baselineFiles[file] = wuwaExportSHA(await readFile(path.join(repo, file)))
  const recipeFile = path.join(scratch, 'recipe.json')
  await writeFile(recipeFile, JSON.stringify({ schemaVersion: 1, origin: base, id: doc.id, ...pins, baselineFiles,
    snapshots: [{ path: path.relative(repo, snapshotFile), sha256: wuwaExportSHA(snapshot) }] }))
  const recipePin = wuwaExportSHA(await readFile(recipeFile))
  async function cli(mode: string, name: string) {
    const output = path.join(scratch, name)
    const result = await new Promise<{ code: number; text: string }>(resolve => {
      execFile(process.execPath, ['--import', 'tsx', path.join(projectRoot, 'scripts/wuwa-character-export.ts'), mode,
        '--input', recipeFile, '--pin', recipePin, '--repo', repo, '--output', output],
        { cwd: projectRoot, env: { ...process.env, CMS_WUWA_JWT: token }, timeout: 30000 },
        (error, stdout, stderr) => resolve({ code: error ? 1 : 0, text: stdout + stderr }))
    })
    return { ...result, output }
  }
  const preview = await cli('preview', 'preview'); assert.equal(preview.code, 0, preview.text)
  checks.push({ label: 'real built HTTP draft -> CLI preview package', status: 0 })
  await request('isolated reviewer approval', `/api/content-records/${doc.id}/wuwa-character-review`,
    { ...pins, note: '隔离数据导出验收；测试来源不是可发布事实，不影响常驻库。' })
  const reviewed = await cli('reviewed', 'reviewed'); assert.equal(reviewed.code, 0, reviewed.text)
  const manifest = JSON.parse(await readFile(path.join(reviewed.output, 'manifest.json'), 'utf8'))
  assert.equal(manifest.mode, 'reviewed'); assert.equal(manifest.websitePublishReady, false)
  checks.push({ label: 'real built HTTP approved publication -> CLI reviewed package', status: 0 })
  const edited = await fetch(base + `/api/content-records/${doc.id}?draft=true`, { method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Authorization: `JWT ${token}`, Origin: 'http://127.0.0.1:3100' },
    body: JSON.stringify({ structuredValue: { ...input.foundation, description: input.foundation.description + ' 隔离修改。' } }) })
  assert.equal(edited.status, 200); checks.push({ label: 'isolated newer held draft saved', status: 200 })
  const rejected = await cli('reviewed', 'must-not-exist')
  assert.equal(rejected.code, 1); assert.match(rejected.text, /newer draft exists/)
  checks.push({ label: 'real newer draft blocks old reviewed publication export', status: 1 })
  for (const file of wuwaCharacterExportPaths) assert.equal(wuwaExportSHA(await readFile(path.join(repo, file))), baselineFiles[file])
  await writeFile(path.join(report, 'built-export-http.json'), JSON.stringify({ status: 'passed', buildID, origin: base,
    runtime: 'existing B-step Next build; new exporter is a standalone authenticated CLI',
    checks, checkCount: checks.length, cmsDatabase: 'disposable SQLite only', residentCMSContentWrites: 0,
    websiteWrites: 0, scratchAndDatabaseRemovedOnExit: true, fixtureIsNotFactVerification: true }, null, 2) + '\n')
  console.log(JSON.stringify({ status: 'passed', checks: checks.length, residentCMSContentWrites: 0, websiteWrites: 0 }))
} catch (error) { console.error(logs); throw error }
finally {
  if (server && server.exitCode === null) {
    server.kill('SIGTERM')
    await Promise.race([once(server, 'exit'), new Promise<void>(resolve => setTimeout(resolve, 5000))])
    if (server.exitCode === null) { server.kill('SIGKILL'); await once(server, 'exit') }
  }
  await rm(local.directory, { recursive: true, force: true })
  await rm(scratch, { recursive: true, force: true })
}
