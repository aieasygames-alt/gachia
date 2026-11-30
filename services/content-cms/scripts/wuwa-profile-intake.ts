/** Bounded additive profile intake using the installed Payload contract, no runtime/schema upgrade. */
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
const [candidate, expectedPin, backup, output] = process.argv.slice(2)
assert(candidate && /^[a-f0-9]{64}$/.test(expectedPin) && path.isAbsolute(output))
const bytes = readFileSync(candidate), sha = (v: Uint8Array | string) => createHash('sha256').update(v).digest('hex')
assert.equal(sha(bytes), expectedPin)
const profiles = JSON.parse(bytes.toString()); assert.equal(profiles.length, 1); assert.equal(profiles[0].id, 'lili')
assert(existsSync(path.join(backup, 'manifest.json')), 'Fresh combined backup required')
assert(!existsSync(output) && !existsSync(output + '.intent.json'), 'Reconcile prior intent before retry')
const root = path.join(os.homedir(), 'Library/Application Support/GachiaCMS')
assert(output.startsWith(root + '/operations/'))
const settings = JSON.parse(readFileSync(path.join(root, 'settings.json'), 'utf8'))
Object.assign(process.env, settings.environment)
assert.equal(process.env.CMS_MODE, 'desktop'); assert(!process.env.CMS_PG_SCHEMA_PUSH)
const app = settings.app, load = (file: string) => import(pathToFileURL(path.join(app, file)).href)
const requireInstalled = createRequire(path.join(app, 'package.json'))
const { getPayload } = await import(pathToFileURL(requireInstalled.resolve('payload')).href)
const { default: config } = await load('src/payload.config.ts')
const { contentUnit } = await load('src/unified-content.ts')
const value = profiles[0]
const unit = contentUnit({game: 'wuwa', family: 'character-profiles', sourcePath: 'packages/data/games/wuwa/raw-character-profiles.json',
  sourceSHA256: expectedPin, locator: {identity: {id: 'lili'}}, original: value})
const payload = await getPayload({config})
try {
 const existing = await payload.find({collection:'content-records',limit:1,depth:0,where:{stableKey:{equals:unit.stableKey}}})
 assert.equal(existing.totalDocs, 0, 'Profile already imported')
 const game = await payload.find({collection:'games',limit:1,depth:0,where:{key:{equals:'wuwa'}}}); assert.equal(game.docs[0]?.id,15)
 const foundation = await payload.findByID({collection:'content-records',id:2972,depth:0,draft:true,locale:'all'})
 assert.equal(foundation.structuredValue.id,'lili');assert.equal(foundation._status,'published');assert.equal(foundation.hold,false)
 writeFileSync(output+'.intent.json',JSON.stringify({sourceSHA256:expectedPin,stableKey:unit.stableKey,backup,at:new Date().toISOString()}),{flag:'wx',mode:0o600})
 const row = await payload.create({collection:'content-records',overrideAccess:true,draft:true,context:{unifiedContentImport:true},
  data:{...unit,game:15,bodyFormat:'plain',reviewEvidence:{intake:'wuwa-profile-v1',sourceSHA256:expectedPin,editorialOnly:true,websiteChanged:false}}})
 assert.equal(row._status,'draft');assert.equal(row.hold,true)
 writeFileSync(output,JSON.stringify(row,null,2)+'\n',{flag:'wx',mode:0o600})
 console.log(JSON.stringify({id:row.id,stableKey:row.stableKey,status:row._status,hold:row.hold,foundationUnchanged:true}))
} finally {await payload.destroy()}
