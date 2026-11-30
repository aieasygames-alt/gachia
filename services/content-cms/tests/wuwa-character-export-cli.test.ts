import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { mkdtempSync, mkdirSync, readFileSync, realpathSync, writeFileSync, existsSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { wuwaCharacterExportPaths, wuwaExportSHA } from '../src/wuwa-character-export'
import { wuwaNewCharacterDraft, wuwaReviewPins } from '../src/wuwa-new-character'
import { wuwaCharacterInput } from './fixtures/wuwa-new-character'

test('standalone export client binds authenticated reads, pinned files, revision races and exclusive output', async t => {
  const root = realpathSync(mkdtempSync(path.join(tmpdir(), 'wuwa-export-cli-')))
  const input = wuwaCharacterInput(), snapshot = Buffer.from('{"isolatedCLIProof":true}')
  input.evidence[0]!.snapshotSHA256 = wuwaExportSHA(snapshot)
  const draft = { ...wuwaNewCharacterDraft(15, input), id: 2972, updatedAt: '2026-11-28T00:00:00.000Z' }
  const reviewed = { ...draft, _status: 'published', hold: false, reviewEvidence: { wuwaCharacterReview: {
    ...wuwaReviewPins(draft), actorID: 1, reviewedAt: draft.updatedAt, note: '仅用于命令行隔离HTTP测试的审核说明。' } } }
  const baselineFiles: Record<string, string> = {}
  for (const file of wuwaCharacterExportPaths) {
    const bytes = readFileSync(new URL('../../../' + file, import.meta.url))
    const target = path.join(root, file); mkdirSync(path.dirname(target), { recursive: true }); writeFileSync(target, bytes)
    baselineFiles[file] = wuwaExportSHA(bytes)
  }
  mkdirSync(path.join(root, 'reports'))
  writeFileSync(path.join(root, 'reports/evidence.json'), snapshot)
  const recipe = { schemaVersion: 1, origin: 'http://127.0.0.1:3116', id: 2972, ...wuwaReviewPins(draft), baselineFiles,
    snapshots: [{ path: 'reports/evidence.json', sha256: wuwaExportSHA(snapshot) }] }
  const recipeFile = path.join(root, 'recipe.json')
  writeFileSync(recipeFile, JSON.stringify(recipe))
  const recipePin = wuwaExportSHA(readFileSync(recipeFile))
  let mode = 'draft', reads = 0
  const methods: string[] = []
  const server = createServer((req, res) => {
    methods.push(req.method!)
    assert.equal(req.headers.authorization, 'JWT isolated-cli-token')
    res.setHeader('Content-Type', 'application/json')
    if (mode === 'redirect') { res.writeHead(302, { Location: 'http://127.0.0.1:3116/never-follow' }); res.end(); return }
    if (req.url === '/api/games/15?depth=0') { res.end(JSON.stringify({ id: 15, key: 'wuwa' })); return }
    assert(req.url?.startsWith('/api/content-records/2972?'))
    reads++
    let record = mode === 'reviewed' ? reviewed : draft
    if (mode === 'newer-draft') record = req.url?.includes('draft=false') ? reviewed : draft
    if (mode === 'race' && reads > 1) record = { ...draft, updatedAt: '2026-11-28T00:00:01.000Z' }
    res.end(JSON.stringify(record))
  })
  await new Promise<void>((resolve, reject) => { server.once('error', reject); server.listen(3116, '127.0.0.1', resolve) })
  const cli = fileURLToPath(new URL('../scripts/wuwa-character-export.ts', import.meta.url))
  const invoke = (action: string, output: string, inputPath = recipeFile, pin = recipePin) => new Promise<{ code: number; text: string }>(resolve => {
    execFile(process.execPath, ['--import', 'tsx', cli, action, '--input', inputPath, '--pin', pin, '--repo', root, '--output', output],
      { cwd: fileURLToPath(new URL('..', import.meta.url)), env: { ...process.env, CMS_WUWA_JWT: 'isolated-cli-token' }, timeout: 20000 },
      (error, stdout, stderr) => resolve({ code: error ? 1 : 0, text: stdout + stderr }))
  })
  try {
    await t.test('real CLI preview creates a complete pinned package using GET only', async () => {
      const output = path.join(root, 'reports/preview')
      const result = await invoke('preview', output)
      assert.equal(result.code, 0, result.text)
      const manifest = JSON.parse(readFileSync(path.join(output, 'manifest.json'), 'utf8'))
      assert.equal(manifest.websitePublishReady, false); assert.equal(manifest.cmsContentWrites, 0)
      for (const [file, pin] of Object.entries(manifest.outputFiles)) assert.equal(wuwaExportSHA(readFileSync(path.join(output, 'files', file))), pin)
      assert.deepEqual([...new Set(methods)], ['GET'])
    })
    await t.test('held draft cannot qualify for reviewed export and produces no directory', async () => {
      const output = path.join(root, 'reports/blocked-draft')
      assert.equal((await invoke('reviewed', output)).code, 1); assert.equal(existsSync(output), false)
    })
    await t.test('reviewed CLI reads both published and current revisions and still marks website acceptance pending', async () => {
      mode = 'reviewed'; const output = path.join(root, 'reports/reviewed')
      const result = await invoke('reviewed', output)
      assert.equal(result.code, 0, result.text)
      assert.equal(JSON.parse(readFileSync(path.join(output, 'manifest.json'), 'utf8')).websitePublishReady, false)
    })
    await t.test('a newer held draft blocks exporting an older published revision', async () => {
      mode = 'newer-draft'; const output = path.join(root, 'reports/blocked-newer-draft')
      assert.match((await invoke('reviewed', output)).text, /newer draft exists/); assert.equal(existsSync(output), false)
    })
    await t.test('editorial changes during the second read invalidate the export without partial output', async () => {
      mode = 'race'; reads = 0; const output = path.join(root, 'reports/blocked-race')
      assert.match((await invoke('preview', output)).text, /revision changed during export/); assert.equal(existsSync(output), false)
    })
    await t.test('existing output, website directories and symlink traversal are refused before HTTP', async () => {
      const before = methods.length
      assert.equal((await invoke('preview', path.join(root, 'reports/preview'))).code, 1)
      assert.equal((await invoke('preview', path.join(root, 'apps/web/public/should-not-exist'))).code, 1)
      symlinkSync(path.join(root, 'reports'), path.join(root, 'reports/link'))
      assert.equal((await invoke('preview', path.join(root, 'reports/link/should-not-exist'))).code, 1)
      assert.equal(methods.length, before)
    })
    await t.test('baseline drift fails before HTTP and preserves the caller files', async () => {
      const file = path.join(root, wuwaCharacterExportPaths[0]), original = readFileSync(file), before = methods.length
      try {
        writeFileSync(file, '[]\n')
        assert.match((await invoke('preview', path.join(root, 'reports/blocked-baseline'))).text, /Pinned file bytes changed/)
        assert.equal(methods.length, before)
      } finally { writeFileSync(file, original) }
    })
    await t.test('HTTP redirects are never followed with the editorial JWT', async () => {
      mode = 'redirect'; const before = methods.length
      assert.equal((await invoke('preview', path.join(root, 'reports/blocked-redirect'))).code, 1)
      assert.equal(methods.length, before + 1)
    })
    for (const file of wuwaCharacterExportPaths) assert.equal(wuwaExportSHA(readFileSync(path.join(root, file))), baselineFiles[file])
  } finally {
    server.closeAllConnections()
    await new Promise<void>(resolve => server.close(() => resolve()))
    rmSync(root, { recursive: true, force: true })
  }
})
