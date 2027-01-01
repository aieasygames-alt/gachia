import { createHash } from 'node:crypto'
import {
  parseLiveUpdate,
  type LiveUpdate,
  type LiveUpdateGameId,
} from './vendor/live-cms/live-updates'

export function canonicalLiveDocs(gameId: LiveUpdateGameId, rawDocs: unknown[]) {
  const docs: LiveUpdate[] = []
  const seen = new Set<string>()
  for (const raw of rawDocs) {
    const parsed = parseLiveUpdate(raw)
    if (!parsed) {
      throw new Error(`Invalid published live update record encountered for ${gameId}.`)
    }
    if (parsed.gameId !== gameId) {
      throw new Error(`Live update gameId mismatch: expected ${gameId}, got ${parsed.gameId}.`)
    }
    const key = `${parsed.locale}:${parsed.slug}`
    if (seen.has(key)) {
      throw new Error(`Duplicate live update key: ${key}`)
    }
    seen.add(key)
    docs.push(parsed)
  }
  docs.sort((a, b) => `${a.locale}:${a.slug}`.localeCompare(`${b.locale}:${b.slug}`))
  const canonicalJson = JSON.stringify(docs)
  const bytes = Buffer.byteLength(canonicalJson, 'utf8')
  const digest = createHash('sha256').update(canonicalJson).digest('hex')
  return { docs, bytes, digest }
}

export function liveDiffSummary(localDocs: LiveUpdate[], remoteDocs: LiveUpdate[]) {
  const remoteMap = new Map(remoteDocs.map(doc => [`${doc.locale}:${doc.slug}`, JSON.stringify(doc)]))
  const localKeys = new Set<string>()
  const toCreate: string[] = []
  const changed: string[] = []
  const unchanged: string[] = []
  for (const doc of localDocs) {
    const key = `${doc.locale}:${doc.slug}`
    localKeys.add(key)
    const remoteJson = remoteMap.get(key)
    if (remoteJson === undefined) toCreate.push(key)
    else if (remoteJson !== JSON.stringify(doc)) changed.push(key)
    else unchanged.push(key)
  }
  const removed = [...remoteMap.keys()].filter(key => !localKeys.has(key))
  return { toCreate, changed, unchanged, removed }
}
