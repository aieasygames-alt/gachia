import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { buildConfig, getPayload } from 'payload'
import { collections } from '../src/collections'
import { localSQLiteAdapter } from '../src/local-sqlite'
import { canonicalStarRailDocs, readLegacyStarRailSqlite, starrailDiffSummary } from '../src/starrail-migration'
import { parseStarRailPublication } from '../src/vendor/starrail-cms/starrail-publication'
import { STARRAIL_PUBLICATION_BYTES } from '../src/vendor/starrail-cms/starrail-limits'

const VENDORED_STARRAIL_FILES = [
  'starrail-updates.ts',
  'starrail-publication.ts',
  'starrail-limits.ts',
  'starrail-character.ts',
  'starrail-equipment.ts',
  'starrail-events.ts',
  'starrail-materials.ts',
]

test('vendored starrail-cms contracts stay byte-identical to packages/data/cms', async () => {
  const vendorDir = path.resolve(process.cwd(), 'src/vendor/starrail-cms')
  const canonicalDir = path.resolve(process.cwd(), '../../packages/data/cms')
  for (const file of VENDORED_STARRAIL_FILES) {
    const [vendored, canonical] = await Promise.all([
      readFile(path.join(vendorDir, file)),
      readFile(path.join(canonicalDir, file)),
    ])
    assert.ok(vendored.equals(canonical), `Vendored contract drifted from packages/data/cms/${file}`)
  }
})

test('legacy 4320 SQLite exports 79 valid canonical Star Rail updates under 512 KiB', () => {
  const source = readLegacyStarRailSqlite()
  assert.equal(source.docs.length, 79)
  assert.ok(source.bytes < STARRAIL_PUBLICATION_BYTES, `Expected < ${STARRAIL_PUBLICATION_BYTES}, got ${source.bytes}`)
  const publication = parseStarRailPublication({ revision: 123, docs: source.docs })
  assert.ok(publication)
  assert.equal(publication.docs.length, 79)
})

test('starrail-updates enforces RBAC, immutability, draft isolation, and 79/79 parity on isolated SQLite', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'gachia-sr-sqlite-'))
  const secret = randomBytes(32).toString('hex')
  const config = await buildConfig({
    secret,
    serverURL: 'http://127.0.0.1:3198',
    collections: collections(dir, { secureCookies: false, postgres: false }),
    localization: { locales: ['zh', 'en', 'ja'], defaultLocale: 'zh', fallback: false },
    db: localSQLiteAdapter({
      client: { url: `file:${path.join(dir, 'test.sqlite')}` },
      push: true,
      transactionOptions: { behavior: 'immediate' },
    }),
    telemetry: false,
    graphQL: { disable: true },
  })
  const payload = await getPayload({ config })
  try {
    const admin = await payload.create({
      collection: 'users',
      data: { email: 'admin@example.invalid', password: randomBytes(18).toString('hex'), role: 'admin' },
      overrideAccess: true,
    })
    const editor = await payload.create({
      collection: 'users',
      data: { email: 'editor@example.invalid', password: randomBytes(18).toString('hex'), role: 'editor' },
      overrideAccess: true,
    })
    const reviewer = await payload.create({
      collection: 'users',
      data: { email: 'reviewer@example.invalid', password: randomBytes(18).toString('hex'), role: 'reviewer' },
      overrideAccess: true,
    })

    const source = readLegacyStarRailSqlite()
    const sample = source.docs.find(d => d.kind === 'banner') ?? source.docs.find(d => d.kind === 'event' && !d.eventSchedule)
    assert.ok(sample, 'Expected a non-slug-bound banner/event fixture in 4320 SQLite')

    // 1. Editor can create a draft, cannot publish
    const draftDoc = await payload.create({
      collection: 'starrail-updates',
      data: {
        ...sample,
        slug: 'rbac-probe-draft',
        title: 'RBAC Draft Probe',
        _status: 'draft',
      },
      draft: true,
      user: editor,
      overrideAccess: false,
    })
    await assert.rejects(
      () => payload.update({
        collection: 'starrail-updates',
        id: draftDoc.id,
        data: { _status: 'published' },
        draft: false,
        user: editor,
        overrideAccess: false,
      }),
      /审核员|管理员/,
    )

    // 2. Draft is excluded from published export
    const pubBefore = await payload.find({
      collection: 'starrail-updates',
      where: { _status: { equals: 'published' } },
      draft: false,
      limit: 100,
      overrideAccess: false,
      user: admin,
    })
    assert.equal(pubBefore.docs.length, 0)

    // 3. Invalid source URL rejected
    await assert.rejects(
      () => payload.create({
        collection: 'starrail-updates',
        data: {
          ...sample,
          slug: 'bad-source-probe',
          sources: [{ url: 'https://untrusted.example.invalid/post' }],
          _status: 'published',
        },
        user: reviewer,
        overrideAccess: false,
      }),
    )

    // 4. Reviewer can publish, and immutable identity fields cannot change on update
    const publishedProbe = await payload.update({
      collection: 'starrail-updates',
      id: draftDoc.id,
      data: { _status: 'published' },
      draft: false,
      user: reviewer,
      overrideAccess: false,
    })
    assert.equal(publishedProbe._status, 'published')
    await assert.rejects(
      () => payload.update({
        collection: 'starrail-updates',
        id: draftDoc.id,
        data: { slug: 'renamed-probe' },
        draft: false,
        user: reviewer,
        overrideAccess: false,
      }),
      /不可更改/,
    )

    // Clean probe doc so full 79-record parity import is exact
    await payload.delete({ collection: 'starrail-updates', id: draftDoc.id, user: admin, overrideAccess: false })

    // 5. Import all 79 real records from 4320 SQLite and verify exact SHA-256 parity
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
    const diff = starrailDiffSummary(source.docs, after.docs)
    assert.deepEqual(diff.toCreate, [])
    assert.deepEqual(diff.changed, [])
    assert.deepEqual(diff.removed, [])
    assert.equal(after.docs.length, 79)
    assert.equal(after.digest, source.digest)

    // 6. Existing collections remain completely untouched
    const existingGames = await payload.count({ collection: 'games' })
    const existingRecords = await payload.count({ collection: 'content-records' })
    assert.equal(existingGames.totalDocs, 0)
    assert.equal(existingRecords.totalDocs, 0)
  } finally {
    await payload.db.destroy?.()
    await rm(dir, { recursive: true, force: true })
  }
})
