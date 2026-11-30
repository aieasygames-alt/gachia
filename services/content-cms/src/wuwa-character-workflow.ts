import { APIError, commitTransaction, initTransaction, killTransaction, type Endpoint, type PayloadRequest } from 'payload'
import { isDeepStrictEqual } from 'node:util'
import { isWuWaNewCharacter, validateWuWaNewCharacter, validateWuWaCharacterReview, wuwaNewCharacterDraft, wuwaReviewPins } from './wuwa-new-character'

// An in-process capability, never a flag a REST client can supply.
const createToken = Object.freeze({})
const reviewToken = Object.freeze({})
const restoreToken = Object.freeze({})
const staff = (req: PayloadRequest) => req.user && ['admin', 'editor', 'reviewer'].includes(req.user.role)
const reviewer = (req: PayloadRequest) => req.user && ['admin', 'reviewer'].includes(req.user.role)

export async function assertWuWaCharacterAvailable(req: PayloadRequest, gameID: number | string, id: string, newOnly = false) {
  // Imported units encode legacyId as canonical locator JSON, not a bare character ID.
  const rows = await req.payload.find({ collection: 'content-records', req, overrideAccess: true, draft: true, depth: 0, pagination: false,
    where: { and: [{ game: { equals: gameID } }, { kind: { equals: 'characters' } },
      ...(newOnly ? [{ stableKey: { equals: `wuwa:new-character:${id}` } }] : [])] } })
  if (rows.docs.some(row => row.legacyId === id || (row.structuredValue as any)?.id === id
    || (row.sourceRecord as any)?.locator?.identity?.id === id || (row.sourceRecord as any)?.original?.id === id)) {
    throw new APIError('WuWa character ID already exists.', 409)
  }
}

export async function guardWuWaCharacterWrite({ data, originalDoc, operation, req }: {
  data: Record<string, any>; originalDoc?: Record<string, any>; operation: string; req: PayloadRequest
}) {
  const next = { ...originalDoc, ...data }
  if (!isWuWaNewCharacter(next) && !isWuWaNewCharacter(originalDoc)) return false
  if (!staff(req)) throw new APIError('Authenticated WuWa editorial staff required.', 403)
  if (operation === 'create' && req.context.wuwaCharacterCreate !== createToken) throw new APIError('Use the controlled WuWa character draft endpoint.', 403)
  try { validateWuWaNewCharacter(next, operation === 'create' ? undefined : originalDoc) }
  catch (error) { throw new APIError((error as Error).message, 400) }
  const gameID = typeof next.game === 'object' ? next.game?.id : next.game
  const game = await req.payload.findByID({ collection: 'games', id: gameID, depth: 0, req, overrideAccess: false })
  if (game.key !== 'wuwa') throw new APIError('WuWa character game relationship mismatch.', 400)
  if (operation === 'create') {
    await assertWuWaCharacterAvailable(req, gameID, next.legacyId)
    if (next.hold !== true || next._status !== 'draft' || next.reviewEvidence != null) throw new APIError('New characters must start as held, unreviewed drafts.', 400)
  }
  const reviewed = req.context.wuwaCharacterReview === reviewToken
  const restored = req.context.wuwaCharacterRestore === restoreToken
  if (data.hold === false && originalDoc?.hold !== false && !reviewer(req)) throw new APIError('Only a reviewer can clear a WuWa character hold.', 403)
  if (!reviewed && !restored && data.reviewEvidence != null && !isDeepStrictEqual(data.reviewEvidence, originalDoc?.reviewEvidence)) throw new APIError('Use the pinned WuWa review endpoint.', 403)
  const changed = originalDoc && !isDeepStrictEqual(next.structuredValue, originalDoc.structuredValue)
  if (restored && (next.hold !== true || next._status !== 'draft' || !reviewer(req))) throw new APIError('Snapshot restoration must create a held reviewer draft.', 403)
  if (originalDoc && !reviewed && !restored && (changed || next._status === 'draft')) {
    data.hold = true; data.reviewEvidence = null
    next.hold = true; next.reviewEvidence = null
  }
  if (next.hold === false || next._status === 'published') {
    if (!reviewer(req) && (changed || next._status !== originalDoc?._status || next.hold !== originalDoc?.hold)) throw new APIError('Only a reviewer can approve WuWa character content.', 403)
    try { validateWuWaCharacterReview(next) }
    catch (error) { throw new APIError((error as Error).message, 400) }
  }
  return true
}

async function body(req: PayloadRequest) {
  try {
    const input = await req.json!()
    if (Buffer.byteLength(JSON.stringify(input)) > 64000) throw new Error('budget')
    return input
  } catch { throw new APIError('A JSON request of at most 64KB is required.', 400) }
}

export const wuwaCharacterEndpoints: Endpoint[] = [
  { path: '/wuwa-character-drafts', method: 'post', handler: async req => {
    if (!staff(req)) throw new APIError('Authenticated WuWa editorial staff required.', 403)
    const input = await body(req)
    let draft: ReturnType<typeof wuwaNewCharacterDraft>
    const game = (await req.payload.find({ collection: 'games', req, overrideAccess: false, limit: 1, where: { key: { equals: 'wuwa' } } })).docs[0]
    if (!game) throw new APIError('Register the WuWa game before creating a character.', 409)
    try { draft = wuwaNewCharacterDraft(game.id, input) }
    catch (error) { throw new APIError((error as Error).message, 400) }
    const doc = await req.payload.create({ collection: 'content-records', req, user: req.user, overrideAccess: false, draft: true, depth: 0,
      context: { wuwaCharacterCreate: createToken }, data: draft as any })
    return Response.json({ doc, pins: wuwaReviewPins(doc), websiteChanged: false }, { status: 201 })
  } },
  { path: '/:id/wuwa-character-review', method: 'post', handler: async req => {
    if (!reviewer(req)) throw new APIError('Only a reviewer can approve WuWa character content.', 403)
    const input = await body(req)
    if (!input || typeof input !== 'object' || Array.isArray(input)
      || !isDeepStrictEqual(Object.keys(input).sort(), ['note', 'sourceSHA256', 'valueSHA256'])
      || typeof input.note !== 'string' || input.note.trim().length < 10 || input.note.length > 2000) throw new APIError('Exact source/content pins and a substantive review note are required.', 400)
    const started = await initTransaction(req)
    try {
      if (!(await req.transactionID)) throw new APIError('Character review requires a database transaction.', 503)
      const doc = await req.payload.findByID({ collection: 'content-records', id: String(req.routeParams?.id), req, overrideAccess: false, draft: true, depth: 0 })
      if (!isWuWaNewCharacter(doc)) throw new APIError('This review endpoint only accepts new WuWa characters.', 400)
      const pins = wuwaReviewPins(doc)
      if (pins.sourceSHA256 !== input.sourceSHA256 || pins.valueSHA256 !== input.valueSHA256) throw new APIError('Character content changed; reread and review the current draft.', 409)
      const result = await req.payload.update({ collection: 'content-records', id: doc.id, req, user: req.user, overrideAccess: false, depth: 0,
        context: { wuwaCharacterReview: reviewToken }, data: { hold: false, _status: 'published',
          reviewEvidence: { wuwaCharacterReview: { ...pins, note: input.note.trim(), actorID: req.user!.id, reviewedAt: new Date().toISOString() } } } })
      if (started) await commitTransaction(req)
      return Response.json({ doc: result, pins, websiteChanged: false })
    } catch (error) { if (started) await killTransaction(req); throw error }
  } },
  { path: '/:id/wuwa-character-restore', method: 'post', handler: async req => {
    if (!reviewer(req)) throw new APIError('Only a reviewer can restore WuWa character snapshots.', 403)
    const input = await body(req)
    if (!input || typeof input !== 'object' || Array.isArray(input)
      || !isDeepStrictEqual(Object.keys(input).sort(), ['note', 'sourceSHA256', 'valueSHA256', 'versionID'])
      || !/^[1-9]\d*$/.test(String(input.versionID)) || typeof input.note !== 'string'
      || input.note.trim().length < 10 || input.note.length > 2000 || /[<>\u0000-\u001f]/.test(input.note)) throw new APIError('Exact snapshot ID, current pins and a substantive plain-text note are required.', 400)
    const started = await initTransaction(req)
    try {
      if (!(await req.transactionID)) throw new APIError('Snapshot restoration requires a database transaction.', 503)
      const current = await req.payload.findByID({ collection: 'content-records', id: String(req.routeParams?.id), req, overrideAccess: false, draft: true, depth: 0 })
      if (!isWuWaNewCharacter(current)) throw new APIError('This restore endpoint only accepts new WuWa characters.', 400)
      const pins = wuwaReviewPins(current)
      if (pins.sourceSHA256 !== input.sourceSHA256 || pins.valueSHA256 !== input.valueSHA256) throw new APIError('Character draft changed; reread before restoring.', 409)
      const snapshot = await req.payload.findVersionByID({ collection: 'content-records', id: String(input.versionID), req, overrideAccess: false, depth: 0 })
      const parent = snapshot.parent
      if (parent !== current.id) throw new APIError('Snapshot belongs to another character.', 400)
      try { validateWuWaNewCharacter(snapshot.version, current) }
      catch (error) { throw new APIError((error as Error).message, 400) }
      const result = await req.payload.update({ collection: 'content-records', id: current.id, req, user: req.user, overrideAccess: false, draft: true, depth: 0,
        context: { wuwaCharacterRestore: restoreToken }, data: { structuredValue: snapshot.version.structuredValue,
          _status: 'draft', hold: true, reviewEvidence: { wuwaCharacterRestore: { versionID: snapshot.id,
            actorID: req.user!.id, restoredAt: new Date().toISOString(), note: input.note.trim(), previousPins: pins } } } })
      if (started) await commitTransaction(req)
      return Response.json({ doc: result, pins: wuwaReviewPins(result), restoredFromVersion: snapshot.id, websiteChanged: false })
    } catch (error) { if (started) await killTransaction(req); throw error }
  } },
]
