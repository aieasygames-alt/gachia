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
import { canonicalStarRailDocs, readLegacyStarRailSqlite } from '../src/starrail-migration'

test('isolated PostgreSQL runs all 5 additive migrations and achieves 79/79 Star Rail parity', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'gachia-sr-pg-'))
  const srv = createServer().listen(0, '127.0.0.1')
  await once(srv, 'listening')
  const port = (srv.address() as { port: number }).port
  await new Promise<void>((resolve, reject) => srv.close(err => err ? reject(err) : resolve()))

  const id = randomBytes(6).toString('hex')
  const dbName = `cms_probe_${id}`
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
      serverURL: 'http://127.0.0.1:3197',
      collections: collections(dir, { secureCookies: false, postgres: true }),
      localization: { locales: ['zh', 'en', 'ja'], defaultLocale: 'zh', fallback: false },
      db: editorPostgresAdapter({
        pool: { connectionString: `postgres://cms_app:${pw}@127.0.0.1:${port}/${dbName}`, max: 5, connectionTimeoutMillis: 5000, ssl: false },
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

    const source = readLegacyStarRailSqlite()
    assert.equal(source.docs.length, 79)

    for (const doc of source.docs) {
      await payload.create({
        collection: 'starrail-updates',
        data: doc,
        user: admin,
        overrideAccess: false,
      })
    }

    const exported = await payload.find({
      collection: 'starrail-updates',
      where: { _status: { equals: 'published' } },
      draft: false,
      limit: 200,
      depth: 0,
      sort: 'contentKey',
      user: admin,
      overrideAccess: false,
    })
    assert.equal(exported.hasNextPage, false)
    const after = canonicalStarRailDocs(exported.docs)
    assert.equal(after.docs.length, 79)
    assert.equal(after.digest, source.digest)
  } finally {
    try { await payload?.db.destroy?.() } catch {}
    try { await pg.stop() } catch {}
    await rm(dir, { recursive: true, force: true })
  }
})
