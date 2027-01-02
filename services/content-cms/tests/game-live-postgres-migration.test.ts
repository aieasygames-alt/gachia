import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { once } from 'node:events'
import { mkdtemp, rm } from 'node:fs/promises'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import EmbeddedPostgres from 'embedded-postgres'
import { buildConfig, getPayload } from 'payload'
import { collections } from '../src/collections'
import { editorPostgresAdapter } from '../src/postgres'
import { migrations } from '../src/migrations'
import { homepageSettings } from '../src/homepage-settings'
import { canonicalLiveDocs } from '../src/live-migration'

const zzzSample = {
  gameId: 'zzz' as const,
  locale: 'zh' as const,
  slug: 'cn-3-4-live-test',
  kind: 'version' as const,
  title: '绝区零 3.4 动态测试',
  summary: '隔离测试用版本记录。',
  region: '国服；其他区服请独立核验',
  checkedAt: '2026-12-03',
  currentVersion: 'CN 3.4.0',
  releaseDate: '2026-12-02',
  facts: [{ text: '测试事实。' }],
  boundary: '仅测试使用。',
  sources: [{ url: 'https://zzz.mihoyo.com/news/167568' }],
}

const wuwaSample = {
  gameId: 'wuwa' as const,
  locale: 'zh' as const,
  slug: 'cn-3-8-code-test',
  kind: 'redeem-code' as const,
  title: '鸣潮兑换码测试',
  summary: '隔离测试用兑换码记录。',
  region: '国服',
  checkedAt: '2026-11-27',
  codeData: {
    code: 'WUWATEST88',
    status: 'unverified' as const,
    rewards: '60 星声',
  },
  facts: [{ text: '仅测试使用。' }],
  boundary: '仅测试使用。',
  sources: [{ url: 'https://mc.kurogames.com/main/news/detail/5779' }],
}

const aniimoSample = {
  gameId: 'aniimo' as const,
  locale: 'zh' as const,
  slug: 'cn-oct16-weekly-test',
  kind: 'event' as const,
  title: '伊莫周更新测试',
  summary: '隔离测试用伊莫活动记录。',
  region: '国服官方公告',
  checkedAt: '2026-10-18',
  facts: [{ text: '仅测试使用。' }],
  boundary: '仅测试使用。',
  sources: [{ url: 'https://www.yimo.com/newslist/detail/100043' }],
}

const genshinSample = {
  gameId: 'genshin' as const,
  locale: 'zh' as const,
  slug: 'v7-3-phase-1-test',
  kind: 'version' as const,
  title: '原神 7.3 动态测试',
  summary: '隔离测试用原神版本记录。',
  region: '国际服/国服独立核验',
  checkedAt: '2027-01-02',
  currentVersion: '7.3',
  releaseDate: '2026-12-16',
  facts: [{ text: '仅测试使用。' }],
  boundary: '仅测试使用。',
  sources: [{ url: 'https://genshin.hoyoverse.com/en/news/detail/168308' }],
}

test('isolated PostgreSQL runs all 6 additive migrations and publishes zzz & wuwa live updates', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'gachia-live-pg-'))
  const srv = createServer().listen(0, '127.0.0.1')
  await once(srv, 'listening')
  const port = (srv.address() as { port: number }).port
  await new Promise<void>((resolve, reject) => srv.close(err => err ? reject(err) : resolve()))

  const dbName = `cms_live_${randomBytes(4).toString('hex')}`
  const pw = randomBytes(24).toString('hex')
  const pg = new EmbeddedPostgres({
    databaseDir: path.join(dir, 'db'),
    port,
    user: 'probe',
    password: pw,
    authMethod: 'scram-sha-256',
    persistent: false,
    postgresFlags: ['-h', '127.0.0.1', '-k', dir],
  })

  let payload: Awaited<ReturnType<typeof getPayload>> | undefined
  try {
    await pg.initialise()
    await pg.start()
    const client = pg.getPgClient()
    await client.connect()
    await client.query(`CREATE ROLE cms_app LOGIN PASSWORD '${pw}'`)
    await client.query(`CREATE DATABASE ${dbName} OWNER cms_app`)
    await client.end()

    const config = await buildConfig({
      secret: randomBytes(32).toString('hex'),
      serverURL: 'http://127.0.0.1:3194',
      collections: collections(dir, { secureCookies: false, postgres: true }),
      globals: [homepageSettings],
      localization: { locales: ['zh', 'en', 'ja'], defaultLocale: 'zh', fallback: false },
      db: editorPostgresAdapter({
        pool: {
          connectionString: `postgres://cms_app:${pw}@127.0.0.1:${port}/${dbName}`,
          max: 5,
          connectionTimeoutMillis: 5000,
          ssl: false,
        },
        push: false,
        disableCreateDatabase: true,
        migrationDir: path.resolve(process.cwd(), 'src/migrations'),
        prodMigrations: migrations,
      }),
      telemetry: false,
      graphQL: { disable: true },
    })

    payload = await getPayload({ config })
    await payload.db.migrate()
    const admin = await payload.create({
      collection: 'users',
      data: { email: 'admin@example.invalid', password: randomBytes(18).toString('hex'), role: 'admin' },
      overrideAccess: true,
    })

    await payload.create({
      collection: 'game-live-updates',
      data: { ...zzzSample, _status: 'published' },
      user: admin,
      overrideAccess: false,
    })
    await payload.create({
      collection: 'game-live-updates',
      data: { ...wuwaSample, _status: 'published' },
      user: admin,
      overrideAccess: false,
    })
    await payload.create({
      collection: 'game-live-updates',
      data: { ...aniimoSample, _status: 'published' },
      user: admin,
      overrideAccess: false,
    })
    await payload.create({
      collection: 'game-live-updates',
      data: { ...genshinSample, _status: 'published' },
      user: admin,
      overrideAccess: false,
    })

    const zzzRes = await payload.find({
      collection: 'game-live-updates',
      where: { gameId: { equals: 'zzz' }, _status: { equals: 'published' } },
      user: admin,
      overrideAccess: false,
    })
    const wuwaRes = await payload.find({
      collection: 'game-live-updates',
      where: { gameId: { equals: 'wuwa' }, _status: { equals: 'published' } },
      user: admin,
      overrideAccess: false,
    })
    const aniimoRes = await payload.find({
      collection: 'game-live-updates',
      where: { gameId: { equals: 'aniimo' }, _status: { equals: 'published' } },
      user: admin,
      overrideAccess: false,
    })
    const genshinRes = await payload.find({
      collection: 'game-live-updates',
      where: { gameId: { equals: 'genshin' }, _status: { equals: 'published' } },
      user: admin,
      overrideAccess: false,
    })
    assert.equal(zzzRes.totalDocs, 1)
    assert.equal(wuwaRes.totalDocs, 1)
    assert.equal(aniimoRes.totalDocs, 1)
    assert.equal(genshinRes.totalDocs, 1)
    assert.equal(canonicalLiveDocs('zzz', zzzRes.docs).docs.length, 1)
    assert.equal(canonicalLiveDocs('wuwa', wuwaRes.docs).docs.length, 1)
    assert.equal(canonicalLiveDocs('aniimo', aniimoRes.docs).docs.length, 1)
    assert.equal(canonicalLiveDocs('genshin', genshinRes.docs).docs.length, 1)
  } finally {
    if (payload) {
      try { await payload.destroy() } catch { /* ignore */ }
    }
    await pg.stop()
    await rm(dir, { recursive: true, force: true })
  }
})
