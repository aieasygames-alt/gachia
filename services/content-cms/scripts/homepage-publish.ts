import { readFile, open } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { approvedHomepageSettings, approvedHomeSource, assertIndexableCanonical, homepageDigest, recordHomeEntries } from '../src/homepage-publication'
import { publicGame } from '../../../packages/core/game-registry'
import { HOME_FEED_MAX_BYTES } from '../../../packages/core/home-feed'

// Explicit publish, never a save hook: content promotion must finish before its summary is eligible.
const opts = new Map<string, string>()
for (let i = 2; i < process.argv.length; i += 2) {
  const key = process.argv[i], value = process.argv[i + 1]
  if (!key || !value || !['--apply', '--pin', '--receipt', '--allow-empty', '--origin'].includes(key) || opts.has(key)) throw new Error('Use unique --option value pairs')
  opts.set(key, value)
}
const configFile = process.env.HOME_FEED_PUBLISH_CONFIG || join(homedir(), 'Library/Application Support/GachiaCMS/homepage-publish.json')
const config = JSON.parse(await readFile(configFile, 'utf8'))
const origin = new URL(opts.get('--origin') || config.origin)
if (origin.origin !== (opts.get('--origin') || config.origin) || origin.username || origin.password
  || !(origin.protocol === 'https:' || origin.protocol === 'http:' && origin.hostname === '127.0.0.1')) throw new Error('Use a public HTTPS or isolated loopback publication origin')
const cmsOrigin = process.env.HOMEPAGE_CMS_ORIGIN || 'http://127.0.0.1:3100'
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(cmsOrigin)) throw new Error('Use the resident loopback CMS')

async function request(url: string | URL, init: RequestInit = {}, limit = 2 * 1024 * 1024) {
  const response = await fetch(url, { ...init, cache: 'no-store', signal: AbortSignal.timeout(20000) })
  if (!response.ok || response.redirected) throw new Error(`Publication request failed (${response.status}); saved CMS content is unchanged`)
  const reader = response.body?.getReader(); if (!reader) throw new Error('Missing response body')
  const chunks: Uint8Array[] = []; let size = 0
  for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.length
    if (size > limit) { await reader.cancel(); throw new Error('Response exceeds budget') }; chunks.push(value) }
  return { text: Buffer.concat(chunks).toString('utf8'), headers: response.headers }
}

let jwt = process.env.HOMEPAGE_CMS_JWT
if (!jwt) {
  const auth = await readFile(join(homedir(), 'Library/Application Support/GachiaCMS/initial-admin.txt'), 'utf8')
  const body = { email: auth.match(/^Email: (.+)$/m)?.[1], password: auth.match(/^Password: (.+)$/m)?.[1] }
  const login = await request(cmsOrigin + '/api/users/login', { method: 'POST', headers: { 'content-type': 'application/json', origin: cmsOrigin }, body: JSON.stringify(body) })
  jwt = JSON.parse(login.text).token
}
const cms = async (path: string) => JSON.parse((await request(cmsOrigin + path, { headers: { authorization: 'JWT ' + jwt } })).text)
const cloudHeaders = { authorization: 'Bearer ' + config.publishToken, 'content-type': 'application/json' }
const current = JSON.parse((await request(new URL('/api/cms/home-feed?view=publication', origin), { headers: cloudHeaders })).text)
const settingsDoc = await cms('/api/globals/homepage-settings?locale=all&draft=false&depth=0')
const settings = approvedHomepageSettings(settingsDoc)
const sourceRevision = Date.parse(settingsDoc.updatedAt)
if (!Number.isSafeInteger(sourceRevision) || sourceRevision <= 0) throw new Error('Missing approved settings revision')
const writes: Array<{ source: string; baseRevision: number; sourceRevision: number; value: unknown }> = []
const rawCache = new Map<string, unknown[]>()
const seen = new Set<string>()
for (const selection of settingsDoc.summaries ?? []) {
  const game = selection.gameKey
  if (typeof game !== 'string' || !publicGame(game) || seen.has(game) || ['starrail', 'petit-planet', 'genshin', 'nte'].includes(game)) throw new Error('Use one complete selection per Main content owner; live owners are automatic')
  seen.add(game)
  const docs = []; let latest = sourceRevision
  for (const id of selection.records ?? []) {
    if (!(typeof id === 'number' || typeof id === 'string' && /^\d+$/.test(id))) throw new Error('Use unpopulated content-record IDs')
    const record = await cms(`/api/content-records/${id}?locale=all&draft=false&depth=0`)
    const path = record.sourceRecord?.sourcePath
    if (typeof path !== 'string' || !new RegExp(`^packages/data/games/${game}/raw-[a-z0-9-]+\\.json$`).test(path)) throw new Error('Only registered public raw-content exports are supported')
    if (!rawCache.has(path)) {
      const value = JSON.parse((await request(new URL('/data/' + path.slice('packages/data/games/'.length), origin), {}, 16 * 1024 * 1024)).text)
      if (!Array.isArray(value)) throw new Error('Public raw content must be an array')
      rawCache.set(path, value)
    }
    const entries = recordHomeEntries(record, game, rawCache.get(path)!)
    for (const entry of entries) {
      const page = await request(new URL(entry.canonicalPath, origin))
      if (/\bnoindex\b/i.test(page.headers.get('x-robots-tag') ?? '')) throw new Error('Public page is noindex')
      assertIndexableCanonical(page.text, 'https://gachia.com' + entry.canonicalPath)
      docs.push(entry)
    }
    latest = Math.max(latest, Date.parse(record.updatedAt))
  }
  const old = current.sources.find((row: any) => row.value.gameId === game)
  if (!docs.length && old?.value.docs.length && opts.get('--allow-empty') !== 'true') throw new Error('Complete source withdrawal requires --allow-empty true')
  const value = approvedHomeSource(game, latest, docs)
  if (!old || homepageDigest(old.value.docs) !== homepageDigest(value.docs)) writes.push({ source: game, baseRevision: old?.revision ?? 0, sourceRevision: latest, value })
}
for (const previous of current.sources) {
  if (!seen.has(previous.value.gameId) && previous.value.docs.length) {
    if (opts.get('--allow-empty') !== 'true') throw new Error('Removing a complete game selection requires --allow-empty true')
    writes.push({ source: previous.value.gameId, baseRevision: previous.revision, sourceRevision, value: approvedHomeSource(previous.value.gameId, sourceRevision, []) })
  }
}
if (homepageDigest(settings) !== homepageDigest(current.settings)) writes.push({ source: '@settings', baseRevision: current.settingsRevision, sourceRevision, value: settings })
const pin = homepageDigest(writes)
if (opts.get('--apply') !== 'true') {
  console.log(JSON.stringify({ status: 'plan', pin, writes: writes.map(row => ({ source: row.source, baseRevision: row.baseRevision, sourceRevision: row.sourceRevision })), contentPromoted: false, websiteChanged: false }, null, 2))
} else {
  if (opts.get('--pin') !== pin || !opts.get('--receipt')) throw new Error('Apply requires the exact plan pin and a new receipt path')
  const file = await open(resolve(opts.get('--receipt')!), 'wx', 0o600)
  const results: unknown[] = []
  let failure: string | undefined
  try {
    for (const write of writes) {
      const body = JSON.stringify(write)
      if (Buffer.byteLength(body) > HOME_FEED_MAX_BYTES) throw new Error('Summary publication exceeds budget')
      results.push(JSON.parse((await request(new URL('/api/cms/home-feed', origin), { method: 'PUT', headers: cloudHeaders, body })).text))
    }
    const verified = JSON.parse((await request(new URL('/api/cms/home-feed?view=publication', origin), { headers: cloudHeaders })).text)
    for (const write of writes) {
      const value = write.source === '@settings' ? verified.settings : verified.sources.find((row: any) => row.value.gameId === write.source)?.value
      if (homepageDigest(value) !== homepageDigest(write.value)) throw new Error('Cloud readback differs from approved projection')
    }
  } catch (error) { failure = error instanceof Error ? error.message : 'Unknown publication failure' }
  const receipt = { status: failure ? 'homepage_sync_pending' : 'public_projection_verified', pin, results, error: failure, verifiedAt: new Date().toISOString(),
    retry: failure ? 'Reread the cloud revision, create a fresh plan, then retry only the pending projection.' : undefined }
  await file.writeFile(JSON.stringify(receipt, null, 2) + '\n'); await file.close()
  console.log(JSON.stringify(receipt, null, 2))
  if (failure) process.exitCode = 1
}
