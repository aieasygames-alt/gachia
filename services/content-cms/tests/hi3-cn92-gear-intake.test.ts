import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { rm } from 'node:fs/promises'
import test from 'node:test'
import { prepareHi3GearIntake, exportHi3GearIntake, type Hi3GearIntakeInput } from '../src/hi3-cn92-gear-intake'
import { digest } from '../src/legacy-intake'
import { importUnifiedPlan } from '../src/unified-plan'

function fixture(): Hi3GearIntakeInput {
 const common = { nameEn: 'CN name', nameJa: '中国版名称', description: '国服9.2资料', descriptionEn: 'CN9.2 record', descriptionJa: '中国9.2資料', releaseVersion: '9.2', status: 'officially-announced' }
 const text = 'Fixture evidence is not factual verification. '.repeat(5)
 return { baseline: { weapons: '[{"id":"old-weapon"}]', 'stigma-sets': '[{"id":"old-stigma"}]' }, additions: {
  weapons: [{...common,id:'fuyu-terminal-pri-arm',name:'覆羽终端·掌中度星',rank:'unverified',weaponType:'超限驱动核心',weaponTypeEn:'Drive Core'}],
  'stigma-sets': [{...common,id:'william-herschel',name:'威廉·赫歇尔（星空的谱乐师）'}],
 }, evidence:['167468','167423','167420'].map(id=>({url:`https://bh3.mihoyo.com/news/694/${id}`,text,sha256:digest(text)})),
 media:[{path:'/images/hi3/weapons/fuyu-terminal-cn-9-2-schedule.png',url:'https://fastcdn.mihoyo.com/content-v2/bh3/167423/00bdf3faeecad231e79494c5e2a1c521_4669876530876532526.png',sha256:'2fa080d5c1c69937a14a032e8211a120b3c99301497c9e68d75056a76a20fbd2'}],
 review:{actor:'Codex',checkedAt:'2026-11-29T03:30:00Z',rationale:'Fixture validates a bounded two-record gear intake; not a factual approval.'} }
}

test('selects two held identities, preserving all prior source rows',()=>{
 const p=prepareHi3GearIntake(fixture(),[])
 assert.equal(p.evidence.contract,'hi3-cn92-gear-intake-v1')
 for(const source of p.plan.sources){assert.equal(source.records.length,1);assert(source.records[0].hold);assert.equal(source.records[0]._status,'draft');assert.equal(JSON.parse(p.candidates[source.sourcePath]).length,2)}
})
for(const [label,mutate] of [
 ['duplicate CMS identity',(x:Hi3GearIntakeInput)=>x],
 ['duplicate raw identity',(x:Hi3GearIntakeInput)=>{x.baseline.weapons='[{"id":"fuyu-terminal-pri-arm"}]'}],
 ['changed evidence',(x:Hi3GearIntakeInput)=>{x.evidence[0].text+='drift'}],
 ['untrusted media',(x:Hi3GearIntakeInput)=>{x.media[0].url='https://untrusted.invalid/image.png'}],
 ['inferred PRI-ARM star count',(x:Hi3GearIntakeInput)=>{x.additions.weapons[0].rank='5-star'}],
 ['unapproved identity',(x:Hi3GearIntakeInput)=>{x.additions.weapons[0].id='another'}],
 ['unreviewed fields',(x:Hi3GearIntakeInput)=>{x.additions.weapons[0].baseATK=999}],
] as const) test(`rejects ${label}`,()=>{
 const x=fixture();mutate(x)
 assert.throws(()=>prepareHi3GearIntake(x,label==='duplicate CMS identity'?[{kind:'weapons',structuredValue:{id:'fuyu-terminal-pri-arm'}}]:[]))
})
test('export requires pinned published content and an unchanged raw baseline',()=>{
 const x=fixture(),p=prepareHi3GearIntake(x,[])
 const baseline=Object.fromEntries(Object.entries(x.baseline).map(([f,t])=>[`packages/data/games/hi3/raw-${f}.json`,t]))
 const records=p.plan.sources.flatMap(s=>s.records).map(row=>({...row,game:8,_status:'published',hold:false,reviewEvidence:{hi3IntakePin:p.pin}}))
 assert.deepEqual(exportHi3GearIntake(p,baseline,records,8),p.candidates)
 for(const patch of [{game:9},{_status:'draft'},{hold:true},{reviewEvidence:{}},{structuredValue:{}}])assert.throws(()=>exportHi3GearIntake(p,baseline,[{...records[0],...patch},...records.slice(1)],8))
 assert.throws(()=>exportHi3GearIntake(p,{...baseline,[Object.keys(baseline)[0]]:'[]'},records,8))
})

test('bounded intake uses real Payload draft creation, immutable provenance and version history', async () => {
  process.env.CMS_LOCAL_ONLY = '1'; process.env.CMS_LOCAL_NAMESPACE = `unified-test-${randomUUID()}`
  process.env.PAYLOAD_SECRET = randomUUID() + randomUUID()
  const { localEnvironment } = await import('../src/local-environment')
  const directory = localEnvironment().directory
  const { getPayload } = await import('payload'), { default: config } = await import('../src/payload.config')
  const payload = await getPayload({ config })
  try {
    const prepared = prepareHi3GearIntake(fixture(), [])
    assert.deepEqual(await importUnifiedPlan(payload, prepared.plan), { created: 2, unchanged: 0, total: 2, websiteChanged: false, productionReady: false })
    const docs = (await payload.find({ collection: 'content-records', overrideAccess: true, draft: true, pagination: false })).docs
    assert.equal(docs.length, 2)
    for (const row of docs) {
      assert.equal(row._status, 'draft'); assert.equal(row.hold, true)
      const versions = await payload.findVersions({ collection: 'content-records', overrideAccess: true, where: { parent: { equals: row.id } } })
      assert(versions.totalDocs >= 1)
    }
    const admin = await payload.create({ collection: 'users', overrideAccess: true, data: { email: 'hi3-fixture@example.invalid', password: randomUUID() + 'Aa1!', role: 'admin' } })
    await assert.rejects(payload.update({ collection: 'content-records', id: docs[0].id, user: admin, overrideAccess: false, draft: true, data: { sourceRecord: {} } }), /provenance|source/i)
  } finally { await payload.destroy(); await rm(directory, { recursive: true, force: true }) }
})
