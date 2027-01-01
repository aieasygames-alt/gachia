import { createHash } from 'node:crypto'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { parseStarRailPublication } from './vendor/starrail-cms/starrail-publication'
import { STARRAIL_PUBLICATION_BYTES } from './vendor/starrail-cms/starrail-limits'
import { parseStarRailUpdate, type StarRailUpdate } from './vendor/starrail-cms/starrail-updates'

export const DEFAULT_LEGACY_STARRAIL_SQLITE =
  process.env.STARRAIL_LEGACY_SQLITE_PATH ||
  join(homedir(), 'Library/Application Support/GachiaCMS/backups/legacy-4320-starrail-20270101/payload.db')

export function starrailContentKey(doc: Pick<StarRailUpdate, 'gameId' | 'locale' | 'slug'>): string {
  return `${doc.gameId}:${doc.locale}:${doc.slug}`
}

export function starrailDocsDigest(docs: StarRailUpdate[]): string {
  return createHash('sha256').update(JSON.stringify(docs)).digest('hex')
}

export function canonicalStarRailDocs(input: unknown[]): { docs: StarRailUpdate[]; digest: string; bytes: number } {
  const normalized: StarRailUpdate[] = []
  for (const row of input) {
    const parsed = parseStarRailUpdate(row)
    if (!parsed) {
      const hint = row && typeof row === 'object' ? String((row as Record<string, unknown>).contentKey ?? (row as Record<string, unknown>).slug ?? 'unknown') : 'invalid'
      throw new Error(`Invalid Star Rail published record: ${hint}`)
    }
    normalized.push(parsed)
  }
  normalized.sort((a, b) => starrailContentKey(a).localeCompare(starrailContentKey(b)))
  const publication = parseStarRailPublication({ revision: 1, docs: normalized })
  if (!publication) throw new Error('Invalid complete Star Rail publication collection (duplicate keys or limit exceeded).')
  const bytes = Buffer.byteLength(JSON.stringify({ revision: 1, docs: publication.docs }), 'utf8')
  if (bytes > STARRAIL_PUBLICATION_BYTES) {
    throw new Error(`Complete Star Rail publication exceeds ${STARRAIL_PUBLICATION_BYTES} bytes (${bytes} bytes).`)
  }
  return { docs: publication.docs, digest: starrailDocsDigest(publication.docs), bytes }
}

interface SqliteUpdateRow {
  id: number
  content_key: string | null
  game_id: string | null
  locale: string | null
  slug: string | null
  kind: string | null
  title: string | null
  summary: string | null
  region: string | null
  checked_at: string | null
  current_version: string | null
  release_date: string | null
  boundary: string | null
  _status: string | null
  character_data: string | null
  event_schedule: string | null
}

function parseOptionalJson(value: string | null, label: string): unknown {
  if (value == null || value.trim() === '') return undefined
  try {
    return JSON.parse(value)
  } catch (error) {
    throw new Error(`Invalid JSON in ${label}: ${error instanceof Error ? error.message : String(error)}`)
  }
}

/**
 * Strictly read-only reader for the legacy 4320 SQLite database (tools/payload-cms/.data/payload.db).
 * Returns canonical published Star Rail updates sorted by contentKey with a deterministic SHA-256 digest.
 */
export function readLegacyStarRailSqlite(sqlitePath = DEFAULT_LEGACY_STARRAIL_SQLITE): {
  docs: StarRailUpdate[]
  digest: string
  bytes: number
} {
  const db = new DatabaseSync(sqlitePath, { readOnly: true })
  try {
    const rows = db.prepare(`
      SELECT id, content_key, game_id, locale, slug, kind, title, summary, region,
             checked_at, current_version, release_date, boundary, _status,
             character_data, event_schedule
      FROM game_updates
      WHERE _status = 'published'
      ORDER BY content_key ASC
    `).all() as unknown as SqliteUpdateRow[]

    const factsStmt = db.prepare('SELECT text FROM game_updates_facts WHERE _parent_id = ? ORDER BY _order ASC')
    const sourcesStmt = db.prepare('SELECT url FROM game_updates_sources WHERE _parent_id = ? ORDER BY _order ASC')

    const docs = rows.map(row => {
      const facts = (factsStmt.all(row.id) as unknown as Array<{ text: string }>).map(f => ({ text: f.text }))
      const sources = (sourcesStmt.all(row.id) as unknown as Array<{ url: string }>).map(s => ({ url: s.url }))
      const candidate: Record<string, unknown> = {
        contentKey: row.content_key,
        gameId: row.game_id,
        locale: row.locale,
        slug: row.slug,
        kind: row.kind,
        title: row.title,
        summary: row.summary,
        region: row.region,
        checkedAt: row.checked_at,
        boundary: row.boundary,
        facts,
        sources,
        _status: row._status,
      }
      if (row.current_version != null) candidate.currentVersion = row.current_version
      if (row.release_date != null) candidate.releaseDate = row.release_date
      const characterData = parseOptionalJson(row.character_data, `${row.content_key}.character_data`)
      if (characterData !== undefined) candidate.characterData = characterData
      const eventSchedule = parseOptionalJson(row.event_schedule, `${row.content_key}.event_schedule`)
      if (eventSchedule !== undefined) candidate.eventSchedule = eventSchedule
      return candidate
    })

    return canonicalStarRailDocs(docs)
  } finally {
    db.close()
  }
}

export function starrailDiffSummary(source: StarRailUpdate[], target: StarRailUpdate[]) {
  const targetByKey = new Map(target.map(doc => [starrailContentKey(doc), JSON.stringify(doc)]))
  const sourceKeys = new Set(source.map(starrailContentKey))
  const toCreate: string[] = []
  const changed: string[] = []
  const unchanged: string[] = []
  for (const doc of source) {
    const key = starrailContentKey(doc)
    const prev = targetByKey.get(key)
    if (prev === undefined) toCreate.push(key)
    else if (prev !== JSON.stringify(doc)) changed.push(key)
    else unchanged.push(key)
  }
  const removed = target.map(starrailContentKey).filter(key => !sourceKeys.has(key))
  return { toCreate, changed, unchanged, removed }
}
