import assert from 'node:assert/strict'
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, rmdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { exportWuWaCharacter, wuwaCharacterExportPaths, wuwaExportRecordPin, wuwaExportSHA } from '../src/wuwa-character-export'

// Standalone read-only client: the sealed resident app does not need another installation.
process.umask(0o077)
const [mode, ...flags] = process.argv.slice(2)
assert(mode === 'preview' || mode === 'reviewed', 'Expected preview or reviewed; neither mode writes website files')
const options = new Map<string, string>()
for (let i = 0; i < flags.length; i += 2) {
  const [key, value] = flags.slice(i, i + 2)
  assert(['--input', '--pin', '--repo', '--output'].includes(key) && value && !options.has(key), 'Unknown, duplicate or missing argument')
  options.set(key, value)
}
assert(options.size === 4, 'Required: --input --pin --repo --output')
const sha = /^[a-f0-9]{64}$/
function readPinned(file: string, pin: string, limit = 16 * 1024 * 1024) {
  assert(sha.test(pin), 'SHA-256 required')
  assert(realpathSync(file) === path.resolve(file) && lstatSync(file).isFile() && lstatSync(file).size <= limit, 'Regular file without symlink traversal and within byte budget required')
  const bytes = readFileSync(file)
  assert(wuwaExportSHA(bytes) === pin, 'Pinned file bytes changed')
  return bytes
}
const inputPath = path.resolve(options.get('--input')!)
const inputPin = options.get('--pin')!
const inputBytes = readPinned(inputPath, inputPin, 64000)
assert(Buffer.from(inputBytes.toString('utf8')).equals(inputBytes), 'UTF-8 input required')
const input = JSON.parse(inputBytes.toString('utf8'))
assert(input && isDeepStrictEqual(Object.keys(input).sort(), ['baselineFiles', 'id', 'origin', 'schemaVersion', 'snapshots', 'sourceSHA256', 'valueSHA256']), 'Exact export recipe fields required')
assert(input.schemaVersion === 1 && typeof input.origin === 'string' && /^http:\/\/127\.0\.0\.1:(3100|3116)$/.test(input.origin)
  && /^[1-9]\d*$/.test(String(input.id)) && sha.test(input.sourceSHA256) && sha.test(input.valueSHA256), 'Invalid CMS identity or pins')
assert(input.baselineFiles && isDeepStrictEqual(Object.keys(input.baselineFiles).sort(), [...wuwaCharacterExportPaths].sort()), 'Exact baseline pins required')
assert(Array.isArray(input.snapshots) && input.snapshots.length > 0 && input.snapshots.length <= 10, 'Pinned evidence snapshots required')
const repo = realpathSync(options.get('--repo')!)
function insideRepo(relative: string) {
  assert(typeof relative === 'string' && !path.isAbsolute(relative) && relative.split('/').every(part => part && part !== '.' && part !== '..'), 'Repository-relative regular path required')
  return path.join(repo, relative)
}
const output = path.resolve(options.get('--output')!)
assert(output.startsWith(path.join(repo, 'reports') + path.sep) && !existsSync(output)
  && realpathSync(path.dirname(output)) === path.dirname(output), 'Fresh output directory inside repository reports required')
const baseline = new Map(wuwaCharacterExportPaths.map(file => {
  const bytes = readPinned(insideRepo(file), input.baselineFiles[file])
  assert(Buffer.from(bytes.toString('utf8')).equals(bytes), 'UTF-8 baseline required')
  return [file, bytes.toString('utf8')] as const
}))
const snapshots = new Map<string, Uint8Array>()
for (const snapshot of input.snapshots) {
  assert(snapshot && isDeepStrictEqual(Object.keys(snapshot).sort(), ['path', 'sha256']) && !snapshots.has(snapshot.sha256), 'Unique exact snapshot recipe required')
  snapshots.set(snapshot.sha256, readPinned(insideRepo(snapshot.path), snapshot.sha256, 4 * 1024 * 1024))
}
assert(process.env.CMS_WUWA_JWT, 'CMS_WUWA_JWT required; no automatic login or CMS mutation')
async function get(endpoint: string) {
  const response = await fetch(input.origin + endpoint, { headers: { Authorization: `JWT ${process.env.CMS_WUWA_JWT}` },
    redirect: 'error', signal: AbortSignal.timeout(30000) })
  assert(response.ok, `CMS read failed: ${response.status}`)
  const bytes = Buffer.from(await response.arrayBuffer())
  assert(bytes.length <= 2 * 1024 * 1024, 'CMS response exceeds byte budget')
  return JSON.parse(bytes.toString('utf8'))
}
async function selectedRecord() {
  const draft = await get(`/api/content-records/${input.id}?draft=true&depth=0`)
  if (mode === 'preview') return draft
  const published = await get(`/api/content-records/${input.id}?draft=false&depth=0`)
  assert(wuwaExportRecordPin(draft) === wuwaExportRecordPin(published), 'A newer draft exists; reread and review before exporting')
  return published
}
const record = await selectedRecord()
const game = await get(`/api/games/${encodeURIComponent(record.game)}?depth=0`)
const result = exportWuWaCharacter({ mode, record, game, expectedPins: { sourceSHA256: input.sourceSHA256, valueSHA256: input.valueSHA256 }, baseline, evidenceSnapshots: snapshots })
// A second read binds the output to the same editorial revision and the same baseline bytes.
assert(wuwaExportRecordPin(await selectedRecord()) === wuwaExportRecordPin(record), 'CMS revision changed during export')
const currentGame = await get(`/api/games/${encodeURIComponent(record.game)}?depth=0`)
assert(currentGame.id === game.id && currentGame.key === game.key, 'CMS game changed during export')
for (const file of wuwaCharacterExportPaths) readPinned(insideRepo(file), input.baselineFiles[file])
for (const snapshot of input.snapshots) readPinned(insideRepo(snapshot.path), snapshot.sha256, 4 * 1024 * 1024)
readPinned(inputPath, inputPin, 64000)
const staging = mkdtempSync(path.join(path.dirname(output), '.wuwa-export-'))
let reserved = false
try {
  for (const [file, bytes] of result.files) {
    const target = path.join(staging, 'files', file)
    mkdirSync(path.dirname(target), { recursive: true })
    writeFileSync(target, bytes, { flag: 'wx' })
  }
  writeFileSync(path.join(staging, 'character.json'), JSON.stringify(result.character, null, 2) + '\n', { flag: 'wx' })
  writeFileSync(path.join(staging, 'manifest.json'), JSON.stringify({ ...result.manifest, recipeSHA256: inputPin,
    origin: input.origin, cmsContentWrites: 0, websiteWrites: 0 }, null, 2) + '\n', { flag: 'wx' })
  // Reserve exclusively, then replace only our empty reservation with the complete directory.
  mkdirSync(output); reserved = true
  renameSync(staging, output); reserved = false
} finally {
  rmSync(staging, { recursive: true, force: true })
  if (reserved) rmdirSync(output)
}
console.log(JSON.stringify({ status: 'passed', mode, output, characterID: result.character.id,
  candidateCharacters: result.manifest.characterCount.candidate, websitePublishReady: false, cmsContentWrites: 0, websiteWrites: 0 }, null, 2))
