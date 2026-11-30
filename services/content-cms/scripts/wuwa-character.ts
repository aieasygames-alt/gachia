import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { digest } from '../src/legacy-intake'
import { validateWuWaCharacterInput, wuwaCharacterPin } from '../src/wuwa-new-character'

// No database access or automatic login. The same input bytes can be planned, reviewed and submitted.
const [action, ...flags] = process.argv.slice(2)
assert(['plan', 'create', 'review', 'restore'].includes(action), 'Expected plan, create, review or restore')
const options = new Map<string, string>()
const allowed = action === 'plan' ? ['--input', '--pin'] : action === 'create' ? ['--input', '--pin', '--origin'] : ['--input', '--pin', '--origin', '--id']
for (let i = 0; i < flags.length; i += 2) {
  const [key, value] = flags.slice(i, i + 2)
  assert(allowed.includes(key) && value && !options.has(key), 'Unknown, duplicate or missing argument')
  options.set(key, value)
}
assert(allowed.every(key => options.has(key)), 'Required arguments missing')
const bytes = readFileSync(options.get('--input')!)
const inputText = bytes.toString('utf8')
assert(Buffer.from(inputText).equals(bytes) && bytes.length <= 64000 && digest(inputText) === options.get('--pin'), 'Exact UTF-8 input bytes SHA-256 required (max 64KB)')
const input = JSON.parse(inputText)
if (action === 'plan' || action === 'create') validateWuWaCharacterInput(input)
if (action === 'plan') {
  console.log(JSON.stringify({ contract: 'wuwa-new-character-v1', stableKey: `wuwa:new-character:${input.foundation.id}`,
    inputSHA256: digest(inputText), foundationSHA256: wuwaCharacterPin(input.foundation), input,
    initialStatus: 'draft', hold: true, websiteChanged: false, factVerification: 'Reviewer must check cited snapshot and every factual field.' }, null, 2))
} else {
  assert(/^http:\/\/127\.0\.0\.1:(3100|3116)$/.test(options.get('--origin')!), 'Only the resident CMS or isolated acceptance origin is supported')
  assert(process.env.CMS_WUWA_JWT, 'Provide CMS_WUWA_JWT for an authenticated editorial session')
  const id = options.get('--id')
  if (action !== 'create') assert(id && /^[1-9]\d*$/.test(id), 'Exact CMS record ID required')
  const response = await fetch(`${options.get('--origin')}/api/content-records/${action === 'create' ? 'wuwa-character-drafts' : `${id}/wuwa-character-${action}`}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `JWT ${process.env.CMS_WUWA_JWT}`, Origin: 'http://127.0.0.1:3100' },
    body: bytes, signal: AbortSignal.timeout(30000),
  })
  const result = await response.json()
  assert(response.ok, JSON.stringify({ status: response.status, errors: result.errors }))
  console.log(JSON.stringify({ id: result.doc.id, stableKey: result.doc.stableKey, status: result.doc._status,
    hold: result.doc.hold, pins: result.pins, websiteChanged: result.websiteChanged }, null, 2))
}
