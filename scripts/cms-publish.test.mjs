import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { join } from 'node:path'
import {
  defaultReceiptPath,
  normalizePlanOutput,
  parseCliArgs,
  runCmsPublish,
} from './cms-publish.mjs'

const PIN_A = 'a'.repeat(64)
const PIN_B = 'b'.repeat(64)
const PIN_C = 'c'.repeat(64)

describe('parseCliArgs', () => {
  it('parses status, plan, apply, and backup commands cleanly', () => {
    assert.deepEqual(parseCliArgs(['status']), {
      command: 'status',
      cmsOrigin: 'http://127.0.0.1:3100',
    })
    assert.deepEqual(parseCliArgs(['plan', '--target', 'all', '--allow-empty', 'true']), {
      command: 'plan',
      target: 'all',
      cmsOrigin: 'http://127.0.0.1:3100',
      allowEmpty: true,
    })
    assert.deepEqual(
      parseCliArgs([
        'apply',
        '--target', 'starrail',
        '--pin', PIN_A,
        '--receipt', '/tmp/receipt.json',
        '--origin', 'https://gachia.com',
      ]),
      {
        command: 'apply',
        target: 'starrail',
        pin: PIN_A,
        cmsOrigin: 'http://127.0.0.1:3100',
        receipt: '/tmp/receipt.json',
        origin: 'https://gachia.com',
        allowEmpty: false,
      },
    )
    assert.deepEqual(parseCliArgs(['backup', '--verify', 'true']), {
      command: 'backup',
      verify: true,
    })
  })

  it('rejects unknown commands, unknown/duplicate/missing flags, and bad origins', () => {
    assert.throws(() => parseCliArgs([]), /Unknown or missing subcommand/)
    assert.throws(() => parseCliArgs(['deploy']), /Unknown or missing subcommand/)
    assert.throws(() => parseCliArgs(['status', '--bogus', '1']), /Unknown option/)
    assert.throws(() => parseCliArgs(['plan', '--target']), /--option value pairs/)
    assert.throws(() => parseCliArgs(['plan', '--target', 'starrail', '--target', 'homepage']), /Duplicate option/)
    assert.throws(() => parseCliArgs(['status', '--cms-origin', 'https://evil.example']), /--cms-origin/)
    assert.throws(() => parseCliArgs(['plan', '--target', 'starrail', '--origin', 'http://gachia.com']), /Invalid --origin/)
    assert.throws(() => parseCliArgs(['plan', '--target', 'starrail', '--origin', 'https://gachia.com/sub']), /Invalid --origin/)
    assert.throws(() => parseCliArgs(['backup', '--verify', 'yes']), /"true" or "false"/)
  })

  it('rejects unsafe apply arguments', () => {
    assert.throws(() => parseCliArgs(['apply', '--target', 'all', '--pin', PIN_A]), /Refusing --target all/)
    assert.throws(() => parseCliArgs(['apply', '--target', 'all-live', '--pin', PIN_A]), /Refusing --target all-live/)
    assert.throws(() => parseCliArgs(['apply', '--target', 'starrail']), /--pin must be a 64-character/)
    assert.throws(() => parseCliArgs(['apply', '--target', 'starrail', '--pin', 'A'.repeat(64)]), /--pin must be a 64-character/)
    assert.throws(() => parseCliArgs(['apply', '--target', 'starrail', '--pin', 'abc123']), /--pin must be a 64-character/)
    assert.throws(
      () => parseCliArgs(['apply', '--target', 'starrail', '--pin', PIN_A, '--receipt', 'relative/out.json']),
      /absolute path/,
    )
  })
})

describe('normalizePlanOutput & defaultReceiptPath', () => {
  it('normalizes starrail, homepage, and petit-planet plans', () => {
    const sr = normalizePlanOutput('starrail', { status: 'plan', pin: PIN_A, localCount: 79 })
    assert.equal(sr.target, 'starrail')
    assert.equal(sr.mode, 'plan')
    assert.equal(sr.pin, PIN_A)
    assert.equal(sr.nextApplyCommand, `pnpm cms:publish apply --target starrail --pin ${PIN_A}`)

    const hp = normalizePlanOutput('homepage', { status: 'plan', pin: PIN_B, writes: [] }, { origin: 'https://gachia.com' })
    assert.equal(hp.pin, PIN_B)
    assert.equal(hp.nextApplyCommand, `pnpm cms:publish apply --target homepage --pin ${PIN_B} --origin https://gachia.com`)

    const pp = normalizePlanOutput('petit-planet', { mode: 'plan', publicationSHA256: PIN_C, count: 12 }, { allowEmpty: true })
    assert.equal(pp.pin, PIN_C)
    assert.equal(pp.nextApplyCommand, `pnpm cms:publish apply --target petit-planet --pin ${PIN_C} --allow-empty true`)
  })

  it('throws when plan output lacks a valid 64-hex pin', () => {
    assert.throws(() => normalizePlanOutput('starrail', { status: 'plan' }), /valid 64-hex/)
    assert.throws(() => normalizePlanOutput('petit-planet', { publicationSHA256: 'bad' }), /valid 64-hex/)
  })

  it('builds deterministic timestamped receipt paths under publish/', () => {
    const path = defaultReceiptPath('starrail', PIN_A, {
      cmsDir: '/mock/GachiaCMS',
      now: () => new Date('2027-01-01T14:50:12.345Z'),
    })
    assert.equal(path, join('/mock/GachiaCMS', 'publish', `starrail-20270101T145012Z-${PIN_A.slice(0, 8)}.json`))
  })
})

describe('runCmsPublish', () => {
  it('aborts fast when CMS health check fails', async () => {
    let called = false
    await assert.rejects(
      () => runCmsPublish(
        parseCliArgs(['plan', '--target', 'starrail']),
        {
          healthCheck: async () => ({ ok: false, error: 'ECONNREFUSED' }),
          execRunner: () => {
            called = true
            return { status: 0, stdout: '{}', stderr: '' }
          },
        },
      ),
      /desktop\.py start/,
    )
    assert.equal(called, false)
  })

  it('runs all 3 targets for plan --target all and normalizes pins', async () => {
    const calls = []
    const out = await runCmsPublish(
      parseCliArgs(['plan', '--target', 'all']),
      {
        repoRoot: '/repo',
        healthCheck: async () => ({ ok: true, status: 200 }),
        execRunner: (cmd, args, opts) => {
          calls.push({ cmd, args, cwd: opts.cwd })
          if (args[0] === 'scripts/starrail-publish.ts') {
            return { status: 0, stdout: JSON.stringify({ status: 'plan', pin: PIN_A, localCount: 79 }), stderr: '' }
          }
          if (args[0] === 'scripts/homepage-publish.ts') {
            return { status: 0, stdout: JSON.stringify({ status: 'plan', pin: PIN_B, writes: [] }), stderr: '' }
          }
          return { status: 0, stdout: JSON.stringify({ mode: 'plan', publicationSHA256: PIN_C, count: 12 }), stderr: '' }
        },
      },
    )
    assert.equal(calls.length, 3)
    assert.ok(calls[0].args.includes('--require-live-diff'))
    assert.equal(calls[0].cwd, '/repo/services/content-cms')
    assert.equal(calls[1].cwd, '/repo/services/content-cms')
    assert.equal(calls[2].cwd, '/repo/apps/game-petit-planet')
    assert.deepEqual(out.plans.map((p) => p.pin), [PIN_A, PIN_B, PIN_C])
  })

  it('fails closed for petit-planet apply when re-plan pin differs', async () => {
    const calls = []
    await assert.rejects(
      () => runCmsPublish(
        parseCliArgs(['apply', '--target', 'petit-planet', '--pin', PIN_A, '--receipt', '/tmp/pp.json']),
        {
          repoRoot: '/repo',
          healthCheck: async () => ({ ok: true, status: 200 }),
          fsOps: {
            existsSync: (p) => p === '/tmp',
            mkdirSync: () => {},
            readFileSync: () => '',
            statSync: () => ({ mode: 0o600 }),
          },
          execRunner: (cmd, args) => {
            calls.push(args)
            return { status: 0, stdout: JSON.stringify({ mode: 'plan', publicationSHA256: PIN_B }), stderr: '' }
          },
        },
      ),
      /Pin mismatch for petit-planet/,
    )
    assert.equal(calls.length, 1)
    assert.ok(calls[0].includes('--plan'))
  })

  it('applies petit-planet only after re-plan pin matches', async () => {
    const calls = []
    const out = await runCmsPublish(
      parseCliArgs(['apply', '--target', 'petit-planet', '--pin', PIN_A, '--receipt', '/tmp/pp.json']),
      {
        repoRoot: '/repo',
        healthCheck: async () => ({ ok: true, status: 200 }),
        fsOps: {
          existsSync: (p) => p === '/tmp',
          mkdirSync: () => {},
          readFileSync: () => '',
          statSync: () => ({ mode: 0o600 }),
        },
        execRunner: (cmd, args) => {
          calls.push(args)
          if (args.includes('--plan')) {
            return { status: 0, stdout: JSON.stringify({ mode: 'plan', publicationSHA256: PIN_A }), stderr: '' }
          }
          return { status: 0, stdout: JSON.stringify({ revision: 11, publicationSHA256: PIN_A }), stderr: '' }
        },
      },
    )
    assert.equal(calls.length, 2)
    assert.deepEqual(calls[1], ['scripts/publish.mjs', '--receipt', '/tmp/pp.json'])
    assert.equal(out.result.revision, 11)
  })

  it('forwards --apply, --pin, and --receipt for starrail and homepage', async () => {
    const calls = []
    const deps = {
      repoRoot: '/repo',
      healthCheck: async () => ({ ok: true, status: 200 }),
      fsOps: {
        existsSync: (p) => p === '/tmp',
        mkdirSync: () => {},
        readFileSync: () => '',
        statSync: () => ({ mode: 0o600 }),
      },
      execRunner: (cmd, args) => {
        calls.push(args)
        return { status: 0, stdout: JSON.stringify({ status: 'public_publication_verified', pin: PIN_A }), stderr: '' }
      },
    }
    await runCmsPublish(parseCliArgs(['apply', '--target', 'starrail', '--pin', PIN_A, '--receipt', '/tmp/sr.json']), deps)
    await runCmsPublish(parseCliArgs(['apply', '--target', 'homepage', '--pin', PIN_B, '--receipt', '/tmp/hp.json']), deps)
    assert.deepEqual(calls[0], [
      'scripts/starrail-publish.ts',
      '--require-live-diff', 'true',
      '--apply', 'true',
      '--pin', PIN_A,
      '--receipt', '/tmp/sr.json',
    ])
    assert.deepEqual(calls[1], [
      'scripts/homepage-publish.ts',
      '--apply', 'true',
      '--pin', PIN_B,
      '--receipt', '/tmp/hp.json',
    ])
  })

  it('supports Stage 2 live-updates targets (zzz, wuwa) without expanding plan --target all', async () => {
    const calls = []
    const deps = {
      repoRoot: '/repo',
      healthCheck: async () => ({ ok: true, status: 200 }),
      fsOps: {
        existsSync: (p) => p === '/tmp',
        mkdirSync: () => {},
        readFileSync: () => '',
        statSync: () => ({ mode: 0o600 }),
      },
      execRunner: (cmd, args, opts) => {
        calls.push({ args, cwd: opts.cwd })
        return { status: 0, stdout: JSON.stringify({ status: 'plan', pin: PIN_C, localCount: 1 }), stderr: '' }
      },
    }
    const planOut = await runCmsPublish(parseCliArgs(['plan', '--target', 'zzz']), deps)
    assert.equal(planOut.target, 'zzz')
    assert.equal(planOut.pin, PIN_C)
    assert.deepEqual(calls[0].args, [
      'scripts/live-publish.ts',
      '--game', 'zzz',
      '--require-live-diff', 'true',
    ])
    assert.equal(calls[0].cwd, '/repo/services/content-cms')

    await runCmsPublish(parseCliArgs(['apply', '--target', 'wuwa', '--pin', PIN_A, '--receipt', '/tmp/wuwa.json']), deps)
    assert.deepEqual(calls[1].args, [
      'scripts/live-publish.ts',
      '--game', 'wuwa',
      '--require-live-diff', 'true',
      '--apply', 'true',
      '--pin', PIN_A,
      '--receipt', '/tmp/wuwa.json',
    ])

    const allLiveOut = await runCmsPublish(parseCliArgs(['plan', '--target', 'all-live']), deps)
    assert.deepEqual(allLiveOut.plans.map((p) => p.target), [
      'zzz',
      'wuwa',
      'endfield',
      'hi3',
      'aniimo',
      'ananta',
      'guihuan',
      'roco',
      'roco-cn',
      'sea',
      'skjh',
      'genshin',
      'nte',
      'lvmeng',
      'azur-promilia',
    ])
  })

  it('reports file permissions without reading secret contents in status mode', async () => {
    let readCalledWithSecret = false
    const out = await runCmsPublish(parseCliArgs(['status']), {
      repoRoot: '/repo',
      cmsDir: '/mock/GachiaCMS',
      healthCheck: async () => ({ ok: true, status: 200 }),
      fsOps: {
        existsSync: () => true,
        mkdirSync: () => {},
        statSync: (p) => ({ mode: p.endsWith('initial-admin.txt') ? 0o100644 : 0o100600 }),
        readFileSync: (p) => {
          if (!p.endsWith('release-manifest.json')) {
            readCalledWithSecret = true
            throw new Error('Must never read secret files!')
          }
          return JSON.stringify({
            updatedAt: '2027-01-01',
            cms: { resident: { installedRelease: '20270101-starrail-merge-06927a54' } },
            d1Publications: { starrail: { revision: '1798810139302' } },
          })
        },
      },
    })
    assert.equal(readCalledWithSecret, false)
    assert.equal(out.cmsHealth.ok, true)
    assert.equal(out.privateFiles.find((f) => f.name === 'starrail-publish.json')?.secure0600, true)
    assert.equal(out.privateFiles.find((f) => f.name === 'live-publish.json')?.secure0600, true)
    assert.equal(out.privateFiles.find((f) => f.name === 'initial-admin.txt')?.secure0600, false)
    assert.equal(out.releaseManifest.installedCmsRelease, '20270101-starrail-merge-06927a54')
  })
})
