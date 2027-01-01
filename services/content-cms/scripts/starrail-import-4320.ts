import { readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import {
  DEFAULT_LEGACY_STARRAIL_SQLITE,
  canonicalStarRailDocs,
  readLegacyStarRailSqlite,
  starrailContentKey,
} from '../src/starrail-migration'

const opts = new Map<string, string>()
for (let i = 2; i < process.argv.length; i += 2) {
  const key = process.argv[i]
  const value = process.argv[i + 1]
  if (!key || !value || !['--sqlite', '--cms-origin', '--apply', '--pin'].includes(key) || opts.has(key)) {
    throw new Error('Usage: starrail-import-4320.ts [--sqlite <path>] [--cms-origin http://127.0.0.1:3100] [--apply true --pin <sha256>]')
  }
  opts.set(key, value)
}

const sqlitePath = opts.get('--sqlite') || DEFAULT_LEGACY_STARRAIL_SQLITE
const cmsOrigin = opts.get('--cms-origin') || process.env.STARRAIL_CMS_ORIGIN || 'http://127.0.0.1:3100'
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(cmsOrigin)) {
  throw new Error('Use the loopback 3100 CMS origin (http://127.0.0.1:<port>).')
}

async function request(url: string, init: RequestInit = {}) {
  const response = await fetch(url, { ...init, cache: 'no-store', signal: AbortSignal.timeout(20000) })
  if (!response.ok || response.redirected) {
    throw new Error(`CMS request failed (${response.status}) for ${url}`)
  }
  return response.json()
}

let jwt = process.env.STARRAIL_CMS_JWT
if (!jwt) {
  const auth = await readFile(join(homedir(), 'Library/Application Support/GachiaCMS/initial-admin.txt'), 'utf8')
  const email = auth.match(/^Email: (.+)$/m)?.[1]
  const password = auth.match(/^Password: (.+)$/m)?.[1]
  if (!email || !password) throw new Error('Missing CMS credentials in initial-admin.txt or STARRAIL_CMS_JWT')
  const login = await request(`${cmsOrigin}/api/users/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: cmsOrigin },
    body: JSON.stringify({ email, password }),
  })
  jwt = login.token
}

const headers = { authorization: `JWT ${jwt}`, 'content-type': 'application/json' }

async function fetchAllPublished(): Promise<unknown[]> {
  const docs: unknown[] = []
  let page = 1
  for (;;) {
    const query = new URLSearchParams({
      draft: 'false',
      depth: '0',
      limit: '100',
      page: String(page),
      sort: 'contentKey',
      'where[_status][equals]': 'published',
    })
    const result = await request(`${cmsOrigin}/api/starrail-updates?${query}`, { headers })
    if (!Array.isArray(result.docs)) throw new Error('Unexpected CMS export response shape.')
    docs.push(...result.docs)
    if (!result.hasNextPage) break
    page += 1
    if (page > 20) throw new Error('Export pagination limit exceeded.')
  }
  return docs
}

const source = readLegacyStarRailSqlite(sqlitePath)
const existingRaw = await fetchAllPublished()
const existing = canonicalStarRailDocs(existingRaw)
const existingKeys = new Set(existing.docs.map(starrailContentKey))
const toCreate = source.docs.filter(doc => !existingKeys.has(starrailContentKey(doc)))
const alreadyPresent = source.docs.filter(doc => existingKeys.has(starrailContentKey(doc)))
const pin = source.digest

if (opts.get('--apply') !== 'true') {
  console.log(JSON.stringify({
    status: 'plan',
    sqlitePath,
    cmsOrigin,
    sourceCount: source.docs.length,
    sourceBytes: source.bytes,
    existingCount: existing.docs.length,
    toCreateCount: toCreate.length,
    alreadyPresentCount: alreadyPresent.length,
    pin,
  }, null, 2))
} else {
  if (opts.get('--pin') !== pin) {
    throw new Error(`Apply requires exact --pin ${pin}. Nothing written.`)
  }
  const createdKeys: string[] = []
  for (const doc of toCreate) {
    await request(`${cmsOrigin}/api/starrail-updates`, {
      method: 'POST',
      headers,
      body: JSON.stringify(doc),
    })
    createdKeys.push(starrailContentKey(doc))
  }
  const after = canonicalStarRailDocs(await fetchAllPublished())
  if (after.digest !== source.digest) {
    throw new Error(`Post-import digest mismatch! expected=${source.digest} actual=${after.digest} (created=${createdKeys.length})`)
  }
  console.log(JSON.stringify({
    status: 'imported_and_verified',
    createdCount: createdKeys.length,
    totalCount: after.docs.length,
    digest: after.digest,
    bytes: after.bytes,
  }, null, 2))
}
