import { open, readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import {
  isLiveUpdateGame,
  LIVE_PUBLICATION_BYTES,
  LIVE_UPDATE_GAMES,
  parseLivePublication,
  type LiveUpdateGameId,
} from '../src/vendor/live-cms/live-updates'
import { canonicalLiveDocs, liveDiffSummary } from '../src/live-migration'

const ALLOWED_OPTIONS = new Set([
  '--game',
  '--apply',
  '--pin',
  '--receipt',
  '--allow-empty',
  '--origin',
  '--cms-origin',
  '--require-live-diff',
])

const opts = new Map<string, string>()
for (let i = 2; i < process.argv.length; i += 2) {
  const key = process.argv[i]
  const value = process.argv[i + 1]
  if (!key || !value || !ALLOWED_OPTIONS.has(key) || opts.has(key)) {
    throw new Error(
      `Usage: live-publish.ts --game <${LIVE_UPDATE_GAMES.join('|')}> [--origin https://gachia.com] [--cms-origin http://127.0.0.1:3100] [--allow-empty true] [--require-live-diff true] [--apply true --pin <sha256> --receipt <new-abs-path>]`,
    )
  }
  opts.set(key, value)
}

const gameArg = opts.get('--game')
if (!isLiveUpdateGame(gameArg)) {
  throw new Error(`Required --game must be one of: ${LIVE_UPDATE_GAMES.join(', ')}`)
}
const gameId: LiveUpdateGameId = gameArg

async function loadPublishConfig(targetGame: LiveUpdateGameId): Promise<{ origin: string; token?: string }> {
  const candidates = process.env.LIVE_PUBLISH_CONFIG
    ? [process.env.LIVE_PUBLISH_CONFIG]
    : [
        join(homedir(), `Library/Application Support/GachiaCMS/${targetGame}-publish.json`),
        join(homedir(), 'Library/Application Support/GachiaCMS/live-publish.json'),
      ]

  let fileOrigin: string | undefined
  let fileToken: string | undefined
  for (const configFile of candidates) {
    try {
      const raw = JSON.parse(await readFile(configFile, 'utf8'))
      fileOrigin = typeof raw.origin === 'string' ? raw.origin : undefined
      fileToken = typeof (raw.publishToken || raw.token) === 'string' ? (raw.publishToken || raw.token) : undefined
      break
    } catch {
      // Try next config candidate or fall back to env/default origin.
    }
  }
  const origin = opts.get('--origin') || fileOrigin || process.env.LIVE_PUBLISH_ORIGIN || 'https://gachia.com'
  const envToken = process.env[`${targetGame.toUpperCase()}_PUBLISH_TOKEN`] || process.env.LIVE_UPDATES_PUBLISH_TOKEN
  const token = fileToken || envToken
  return { origin, ...(token ? { token } : {}) }
}

const config = await loadPublishConfig(gameId)
const targetUrl = new URL(`/api/cms/live/${gameId}`, config.origin)
if (
  targetUrl.origin !== config.origin ||
  targetUrl.username ||
  targetUrl.password ||
  !(targetUrl.protocol === 'https:' || (targetUrl.protocol === 'http:' && targetUrl.hostname === '127.0.0.1'))
) {
  throw new Error('Invalid publication origin; use HTTPS or loopback HTTP.')
}

const cmsOrigin = opts.get('--cms-origin') || process.env.LIVE_CMS_ORIGIN || 'http://127.0.0.1:3100'
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(cmsOrigin)) {
  throw new Error('Use the loopback 3100 CMS origin (http://127.0.0.1:<port>).')
}

async function request(url: string | URL, init: RequestInit = {}, limit = 2 * 1024 * 1024) {
  const response = await fetch(url, { ...init, cache: 'no-store', signal: AbortSignal.timeout(20000) })
  if (!response.ok || response.redirected) {
    throw new Error(`Request failed (${response.status}); saved CMS content is unchanged.`)
  }
  const reader = response.body?.getReader()
  if (!reader) throw new Error('Missing response body')
  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.length
    if (size > limit) {
      await reader.cancel()
      throw new Error('Response exceeds budget')
    }
    chunks.push(value)
  }
  return Buffer.concat(chunks).toString('utf8')
}

let jwt = process.env.LIVE_CMS_JWT
if (!jwt) {
  const auth = await readFile(join(homedir(), 'Library/Application Support/GachiaCMS/initial-admin.txt'), 'utf8')
  const email = auth.match(/^Email: (.+)$/m)?.[1]
  const password = auth.match(/^Password: (.+)$/m)?.[1]
  if (!email || !password) throw new Error('Missing CMS credentials in initial-admin.txt or LIVE_CMS_JWT')
  const login = JSON.parse(await request(`${cmsOrigin}/api/users/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: cmsOrigin },
    body: JSON.stringify({ email, password }),
  }))
  jwt = login.token
}

const exportedDocs: unknown[] = []
let page = 1
for (;;) {
  const query = new URLSearchParams({
    'where[gameId][equals]': gameId,
    'where[_status][equals]': 'published',
    draft: 'false',
    limit: '100',
    page: String(page),
    depth: '0',
    sort: 'contentKey',
  })
  const result = JSON.parse(await request(`${cmsOrigin}/api/game-live-updates?${query}`, {
    headers: { authorization: `JWT ${jwt}` },
  }))
  if (!Array.isArray(result.docs)) throw new Error('Incomplete CMS export.')
  exportedDocs.push(...result.docs)
  if (!result.hasNextPage) break
  page += 1
  if (page > 20) throw new Error('Export pagination limit exceeded.')
}

if (!exportedDocs.length && opts.get('--allow-empty') !== 'true') {
  throw new Error(`Refusing empty ${gameId} live publication without explicit --allow-empty true.`)
}

const local = canonicalLiveDocs(gameId, exportedDocs)
const revision = Date.now()
const publication = parseLivePublication(gameId, {
  schemaVersion: 1,
  gameId,
  revision,
  docs: local.docs,
})
if (!publication) throw new Error('Invalid complete published collection; nothing sent.')
const body = JSON.stringify(publication)
const bodyBytes = Buffer.byteLength(body, 'utf8')
if (bodyBytes > LIVE_PUBLICATION_BYTES) {
  throw new Error(`Complete publication exceeds ${LIVE_PUBLICATION_BYTES} bytes (${bodyBytes} bytes); nothing sent.`)
}

let currentRevision: number | null = null
let currentDocs = [] as typeof local.docs
let liveFetchError: string | undefined
const locales = ['zh', 'en', 'ja'] as const
try {
  const remoteDocs: unknown[] = []
  for (const locale of locales) {
    const current = JSON.parse(await request(new URL(`/api/cms/live/${gameId}?locale=${locale}`, config.origin), {
      headers: { 'user-agent': 'GachiaCMS/1.0' },
    }))
    if (currentRevision === null && typeof current.revision === 'number') {
      currentRevision = current.revision
    }
    if (Array.isArray(current.docs)) {
      remoteDocs.push(...current.docs)
    }
  }
  currentDocs = canonicalLiveDocs(gameId, remoteDocs).docs
} catch (error) {
  liveFetchError = error instanceof Error ? error.message : String(error)
  if (opts.get('--require-live-diff') === 'true') {
    throw new Error(`Failed to fetch live ${gameId} publication for diff: ${liveFetchError}`)
  }
}

const diff = liveDiffSummary(local.docs, currentDocs)
const pin = local.digest

if (opts.get('--apply') !== 'true') {
  console.log(JSON.stringify({
    status: 'plan',
    gameId,
    cmsOrigin,
    target: targetUrl.toString(),
    localCount: local.docs.length,
    bodyBytes,
    currentRevision,
    ...(liveFetchError ? { liveFetchError } : {}),
    diff: {
      toCreate: diff.toCreate.length,
      changed: diff.changed.length,
      unchanged: diff.unchanged.length,
      removed: diff.removed.length,
    },
    pin,
    websiteChanged: false,
  }, null, 2))
} else {
  if (!config.token) {
    throw new Error(`Apply requires ${gameId.toUpperCase()}_PUBLISH_TOKEN or LIVE_UPDATES_PUBLISH_TOKEN in publish config or env.`)
  }
  const receiptPath = opts.get('--receipt')
  if (opts.get('--pin') !== pin || !receiptPath) {
    throw new Error('Apply requires exact --pin <sha256> and a new --receipt <absolute-path>.')
  }
  const file = await open(resolve(receiptPath), 'wx', 0o600)
  let failure: string | undefined
  let verifiedRevision: number | undefined
  let verifiedCount: number | undefined
  try {
    await request(targetUrl, {
      method: 'PUT',
      headers: {
        authorization: `Bearer ${config.token}`,
        'content-type': 'application/json',
        'user-agent': 'GachiaCMS/1.0',
      },
      body,
    })
    let totalVerified = 0
    for (const locale of locales) {
      const check = JSON.parse(await request(new URL(`/api/cms/live/${gameId}?locale=${locale}`, config.origin), {
        headers: { 'user-agent': 'GachiaCMS/1.0' },
      }))
      verifiedRevision = check.revision
      if (verifiedRevision !== revision) {
        throw new Error(`Public revision verification failed for ${locale} (expected ${revision}, got ${verifiedRevision}).`)
      }
      if (Array.isArray(check.docs)) totalVerified += check.docs.length
    }
    verifiedCount = totalVerified
  } catch (error) {
    failure = error instanceof Error ? error.message : 'Unknown publication error'
  }
  const receipt = {
    status: failure ? 'live_sync_pending' : 'public_publication_verified',
    gameId,
    pin,
    revision,
    verifiedRevision,
    localCount: local.docs.length,
    verifiedCount,
    bodyBytes,
    error: failure,
    verifiedAt: new Date().toISOString(),
  }
  await file.writeFile(JSON.stringify(receipt, null, 2) + '\n')
  await file.close()
  console.log(JSON.stringify(receipt, null, 2))
  if (failure) process.exitCode = 1
}
