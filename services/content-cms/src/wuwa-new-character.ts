import { isDeepStrictEqual } from 'node:util'
import { digest } from './legacy-intake'
import { canonical } from './record-mapping'
import { assertJSON } from './unified-content'

// Reserved public identities as of the B-step baseline. Tested against raw-characters.json.
// Kept inside the service so an installed CMS does not read a mutable website checkout.
export const wuwaExistingCharacterIDs = [
  'aalto', 'baizhi', 'calcharo', 'changli', 'chixia', 'danjin', 'encore', 'jianxin', 'jinhsi', 'jiyan',
  'lingyang', 'mortefi', 'rover-havoc', 'rover-spectro', 'sanhua', 'taoqi', 'verina', 'xiangli-yao',
  'yangyang', 'yinlin', 'yuanwu', 'zhezhi', 'shorekeeper', 'youhu', 'camellya', 'lumi', 'carlotta',
  'roccia', 'brant', 'phoebe', 'cantarella', 'zani', 'ciaccona', 'cartethyia', 'lupa', 'phrolova',
  'augusta', 'iuno', 'qiuyuan', 'galbrena', 'buling', 'chisa', 'mornye', 'lynae', 'aemeath',
  'luuk-herssen', 'sigrika', 'denia', 'hiyuki', 'lucy', 'rebecca', 'lucilla',
] as const

type Row = Record<string, any>
const foundationFields = ['id', 'name', 'rarity', 'element', 'weaponType', 'releaseVersion', 'description', 'acquisition']
const identityFields = ['stableKey', 'game', 'kind', 'legacyId', 'legacyPath', 'bodyFormat', 'sourceRecord'] as const
const sha = /^[a-f0-9]{64}$/
const fail = (message: string): never => { throw new Error(message) }
function object(value: unknown): asserts value is Row {
  assertJSON(value)
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail('Expected an object')
}
function keys(value: Row, expected: string[]) {
  if (!isDeepStrictEqual(Object.keys(value).sort(), [...expected].sort())) fail('Unexpected or missing contract fields')
}
function text(value: unknown, max = 2000): asserts value is string {
  if (typeof value !== 'string' || !value.trim() || value !== value.trim() || value.length > max
    || /[<>\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]|(?:javascript|data|vbscript):/i.test(value)) fail('Unsafe or missing plain text')
}
export const wuwaCharacterPin = (value: unknown) => digest(canonical(value))

export function validateWuWaFoundation(value: unknown) {
  object(value)
  keys(value, foundationFields)
  for (const key of foundationFields.filter(key => key !== 'rarity')) text(value[key], key === 'description' ? 2000 : 200)
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value.id) || value.id.length > 64) fail('Invalid independent character ID')
  if ((wuwaExistingCharacterIDs as readonly string[]).includes(value.id)) fail('Character ID already exists in the public baseline')
  if (![4, 5].includes(value.rarity) || !['Spectro', 'Havoc', 'Fusion', 'Glacio', 'Aero', 'Electro'].includes(value.element)
    || !['Sword', 'Broadblade', 'Pistols', 'Gauntlets', 'Rectifier'].includes(value.weaponType)
    || !/^\d{1,2}\.\d{1,2}$/.test(value.releaseVersion)) fail('Invalid WuWa foundation domain')
  return value
}

export function validateWuWaCharacterInput(input: unknown) {
  object(input); keys(input, ['foundation', 'evidence'])
  const foundation = validateWuWaFoundation(input.foundation)
  if (!Array.isArray(input.evidence) || !input.evidence.length || input.evidence.length > 10) fail('Official field evidence is required')
  const covered = new Set<string>()
  for (const evidence of input.evidence) {
    object(evidence); keys(evidence, ['url', 'title', 'checkedOn', 'snapshotSHA256', 'excerpt', 'fields'])
    text(evidence.title, 200); text(evidence.excerpt, 8000)
    if (typeof evidence.url !== 'string' || !/^https:\/\/mc\.kurogames\.com\/main\/news\/detail\/[1-9]\d*$/.test(evidence.url)) fail('Official CN WuWa article URL required')
    if (typeof evidence.snapshotSHA256 !== 'string' || !sha.test(evidence.snapshotSHA256)) fail('Official snapshot SHA-256 required')
    if (typeof evidence.checkedOn !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(evidence.checkedOn)
      || !Number.isFinite(Date.parse(evidence.checkedOn)) || new Date(evidence.checkedOn).toISOString().slice(0, 10) !== evidence.checkedOn
      || Date.parse(evidence.checkedOn) > Date.now()) fail('Valid evidence check date required')
    if (!Array.isArray(evidence.fields) || !evidence.fields.length || new Set(evidence.fields).size !== evidence.fields.length) fail('Evidence field coverage required')
    for (const field of evidence.fields) {
      if (typeof field !== 'string' || field === 'id' || !foundationFields.includes(field)) fail('Unknown evidence field')
      covered.add(field)
    }
  }
  if (foundationFields.some(field => field !== 'id' && !covered.has(field))) fail('Every factual foundation field needs official evidence')
  return { foundation, evidence: input.evidence }
}

export function wuwaNewCharacterDraft(gameID: number | string, input: unknown) {
  const { foundation, evidence } = validateWuWaCharacterInput(input)
  return { stableKey: `wuwa:new-character:${foundation.id}`, game: gameID, kind: 'characters', legacyId: foundation.id,
    legacyPath: `/wuwa/characters/${foundation.id}`, bodyFormat: 'plain' as const,
    sourceRecord: { wuwaNewCharacter: 1, game: 'wuwa', foundation, evidence }, structuredValue: structuredClone(foundation),
    hold: true, _status: 'draft' as const }
}

export function isWuWaNewCharacter(record: unknown): record is Row {
  if (!record || typeof record !== 'object') return false
  const row = record as Row
  return typeof row.stableKey === 'string' && row.stableKey.startsWith('wuwa:new-character:')
    || Boolean(row.sourceRecord && typeof row.sourceRecord === 'object' && 'wuwaNewCharacter' in row.sourceRecord)
}

export function validateWuWaNewCharacter(record: Row, previous?: Row) {
  object(record.sourceRecord)
  keys(record.sourceRecord, ['wuwaNewCharacter', 'game', 'foundation', 'evidence'])
  if (record.sourceRecord.wuwaNewCharacter !== 1 || record.sourceRecord.game !== 'wuwa') fail('Invalid new-character provenance')
  const input = validateWuWaCharacterInput({ foundation: record.sourceRecord.foundation, evidence: record.sourceRecord.evidence })
  const template = wuwaNewCharacterDraft(record.game, input)
  for (const key of identityFields) {
    if (!isDeepStrictEqual(record[key], template[key]) || previous && !isDeepStrictEqual(record[key], previous[key])) fail('New-character identity and provenance are immutable')
  }
  const value = validateWuWaFoundation(record.structuredValue)
  // B permits copy editing of the Chinese description. Identity and factual fields require a later evidence revision contract.
  for (const field of foundationFields.filter(field => field !== 'description')) {
    if (!isDeepStrictEqual(value[field], input.foundation[field])) fail('Protected foundation field')
  }
  for (const key of ['title', 'body']) if (record[key] != null && record[key] !== ''
    && !(typeof record[key] === 'object' && Object.values(record[key]).every(value => value == null || value === ''))) fail('Use the structured character editor')
}

export function wuwaReviewPins(record: Row) {
  return { sourceSHA256: wuwaCharacterPin(record.sourceRecord), valueSHA256: wuwaCharacterPin(record.structuredValue) }
}

export function validateWuWaCharacterReview(record: Row) {
  object(record.reviewEvidence); keys(record.reviewEvidence, ['wuwaCharacterReview'])
  const review = record.reviewEvidence.wuwaCharacterReview
  object(review); keys(review, ['sourceSHA256', 'valueSHA256', 'actorID', 'reviewedAt', 'note'])
  const pins = wuwaReviewPins(record)
  if (review.sourceSHA256 !== pins.sourceSHA256 || review.valueSHA256 !== pins.valueSHA256) fail('Review does not match current character content')
  if (!['number', 'string'].includes(typeof review.actorID) || !Number.isFinite(Date.parse(review.reviewedAt))) fail('Reviewer audit identity required')
  text(review.note, 2000)
  if (review.note.length < 10) fail('Substantive review note required')
}
