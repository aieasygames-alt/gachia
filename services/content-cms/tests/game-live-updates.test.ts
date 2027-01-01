import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { buildConfig, getPayload } from 'payload'
import { collections } from '../src/collections'
import { localSQLiteAdapter } from '../src/local-sqlite'
import { canonicalLiveDocs, liveDiffSummary } from '../src/live-migration'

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

test('vendored live-cms contract stays byte-identical to packages/data/cms/live-updates.ts', async () => {
  const vendored = await readFile(path.resolve(process.cwd(), 'src/vendor/live-cms/live-updates.ts'))
  const canonical = await readFile(path.resolve(process.cwd(), '../../packages/data/cms/live-updates.ts'))
  assert.ok(vendored.equals(canonical), 'Vendored live-updates.ts drifted from packages/data/cms/live-updates.ts')
})

test('canonicalLiveDocs and liveDiffSummary compute deterministic digests and diffs', () => {
  const local = canonicalLiveDocs('zzz', [
    { ...zzzSample, slug: 'b-event', kind: 'event' as const },
    zzzSample,
  ])
  assert.equal(local.docs[0]?.slug, 'b-event')
  assert.equal(local.docs[1]?.slug, 'cn-3-4-live-test')
  assert.match(local.digest, /^[0-9a-f]{64}$/)

  const diff = liveDiffSummary(local.docs, [
    { ...zzzSample, title: '旧标题' },
    { ...zzzSample, slug: 'old-removed', kind: 'banner' as const },
  ])
  assert.deepEqual(diff.toCreate, ['zh:b-event'])
  assert.deepEqual(diff.changed, ['zh:cn-3-4-live-test'])
  assert.deepEqual(diff.unchanged, [])
  assert.deepEqual(diff.removed, ['zh:old-removed'])
})

test('game-live-updates enforces RBAC, immutability, codeData validation, and source allowlists on SQLite', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'gachia-live-sqlite-'))
  const config = await buildConfig({
    secret: randomBytes(32).toString('hex'),
    serverURL: 'http://127.0.0.1:3195',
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

    // Editor can save draft, cannot publish
    const draftDoc = await payload.create({
      collection: 'game-live-updates',
      data: { ...zzzSample, _status: 'draft' },
      draft: true,
      user: editor,
      overrideAccess: false,
    })
    await assert.rejects(
      () => payload.update({
        collection: 'game-live-updates',
        id: draftDoc.id,
        data: { _status: 'published' },
        user: editor,
        overrideAccess: false,
      }),
      /审核员或管理员/,
    )

    // Reviewer can publish
    const published = await payload.update({
      collection: 'game-live-updates',
      id: draftDoc.id,
      data: { _status: 'published' },
      user: reviewer,
      overrideAccess: false,
    })
    assert.equal(published._status, 'published')

    // Identity fields are immutable after creation
    await assert.rejects(
      () => payload.update({
        collection: 'game-live-updates',
        id: draftDoc.id,
        data: { gameId: 'wuwa' },
        user: reviewer,
        overrideAccess: false,
      }),
      /不可更改/,
    )

    // redeem-code requires codeData on publish
    await assert.rejects(
      () => payload.create({
        collection: 'game-live-updates',
        data: { ...wuwaSample, codeData: undefined, _status: 'published' },
        user: reviewer,
        overrideAccess: false,
      }),
      /codeData/,
    )

    // Source allowlist blocks unrelated domains
    await assert.rejects(
      () => payload.create({
        collection: 'game-live-updates',
        data: { ...wuwaSample, slug: 'bad-src', sources: [{ url: 'https://zzz.mihoyo.com/news/1' }], _status: 'published' },
        user: reviewer,
        overrideAccess: false,
      }),
    )
  } finally {
    await payload.destroy()
    await rm(dir, { recursive: true, force: true })
  }
})
