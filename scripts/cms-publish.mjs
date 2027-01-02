#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const TARGETS = Object.freeze(['starrail', 'homepage', 'petit-planet'])
export const LIVE_TARGETS = Object.freeze([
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
export const ALL_TARGETS = Object.freeze([...TARGETS, ...LIVE_TARGETS])
export const DEFAULT_CMS_ORIGIN = 'http://127.0.0.1:3100'
export const DEFAULT_CMS_DIR = join(homedir(), 'Library/Application Support/GachiaCMS')
export const PRIVATE_FILES = Object.freeze([
  'starrail-publish.json',
  'homepage-publish.json',
  'petit-planet-publish.json',
  'live-publish.json',
  'initial-admin.txt',
])

const SHA256_RE = /^[0-9a-f]{64}$/
const LOOPBACK_ORIGIN_RE = /^http:\/\/127\.0\.0\.1:\d+$/
const SUBCOMMANDS = new Set(['status', 'plan', 'apply', 'backup'])
const ALLOWED_FLAGS = Object.freeze({
  status: new Set(['--cms-origin']),
  plan: new Set(['--target', '--origin', '--cms-origin', '--allow-empty']),
  apply: new Set(['--target', '--pin', '--receipt', '--origin', '--cms-origin', '--allow-empty']),
  backup: new Set(['--verify']),
})

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))
export const REPO_ROOT = resolve(SCRIPT_DIR, '..')

const USAGE = [
  'Usage:',
  `  cms-publish.mjs status [--cms-origin http://127.0.0.1:3100]`,
  `  cms-publish.mjs plan --target <${[...TARGETS, ...LIVE_TARGETS, 'all', 'all-live'].join('|')}> [--origin <url>] [--cms-origin <url>] [--allow-empty true]`,
  `  cms-publish.mjs apply --target <${[...TARGETS, ...LIVE_TARGETS].join('|')}> --pin <64-hex-sha256> [--receipt <abs-path>] [--origin <url>] [--cms-origin <url>] [--allow-empty true]`,
  '  cms-publish.mjs backup [--verify true]',
].join('\n')

function usageError(message) {
  return new Error(`${message}\n${USAGE}`)
}

function validateOrigin(raw, label) {
  let parsed
  try {
    parsed = new URL(raw)
  } catch {
    throw usageError(`Invalid ${label}: ${raw}`)
  }
  if (
    parsed.origin !== raw ||
    parsed.username ||
    parsed.password ||
    !(parsed.protocol === 'https:' || (parsed.protocol === 'http:' && parsed.hostname === '127.0.0.1'))
  ) {
    throw usageError(`Invalid ${label}; use HTTPS or loopback HTTP without path/credentials: ${raw}`)
  }
  return raw
}

function parseBoolFlag(value, flagName) {
  if (value === 'true') return true
  if (value === 'false') return false
  throw usageError(`${flagName} must be "true" or "false"`)
}

export function parseCliArgs(argv) {
  const command = argv[0]
  if (!command || !SUBCOMMANDS.has(command)) {
    throw usageError(`Unknown or missing subcommand: ${command ?? '(none)'}`)
  }
  const rest = argv.slice(1)
  if (rest.length % 2 !== 0) {
    throw usageError('Options must be passed as --option value pairs')
  }
  const allowed = ALLOWED_FLAGS[command]
  const opts = new Map()
  for (let i = 0; i < rest.length; i += 2) {
    const key = rest[i]
    const value = rest[i + 1]
    if (!key || !key.startsWith('--') || !allowed.has(key)) {
      throw usageError(`Unknown option for "${command}": ${key ?? '(none)'}`)
    }
    if (opts.has(key)) {
      throw usageError(`Duplicate option: ${key}`)
    }
    if (value === undefined || value === '' || value.startsWith('--')) {
      throw usageError(`Missing value for option: ${key}`)
    }
    opts.set(key, value)
  }

  const cmsOrigin = opts.get('--cms-origin') ?? DEFAULT_CMS_ORIGIN
  if (!LOOPBACK_ORIGIN_RE.test(cmsOrigin)) {
    throw usageError(`--cms-origin must match http://127.0.0.1:<port>, got: ${cmsOrigin}`)
  }

  if (command === 'status') {
    return { command, cmsOrigin }
  }

  if (command === 'backup') {
    const verify = opts.has('--verify') ? parseBoolFlag(opts.get('--verify'), '--verify') : false
    return { command, verify }
  }

  const target = opts.get('--target')
  if (!target) {
    throw usageError(`--target is required for "${command}"`)
  }

  const origin = opts.has('--origin') ? validateOrigin(opts.get('--origin'), '--origin') : undefined
  const allowEmpty = opts.has('--allow-empty')
    ? parseBoolFlag(opts.get('--allow-empty'), '--allow-empty')
    : false

  if (command === 'plan') {
    if (target !== 'all' && target !== 'all-live' && !ALL_TARGETS.includes(target)) {
      throw usageError(`Invalid --target for plan: ${target}`)
    }
    return {
      command,
      target,
      cmsOrigin,
      ...(origin ? { origin } : {}),
      allowEmpty,
    }
  }

  // command === 'apply'
  if (target === 'all' || target === 'all-live') {
    throw usageError(`Refusing --target ${target} for apply; review and apply one target at a time.`)
  }
  if (!ALL_TARGETS.includes(target)) {
    throw usageError(`Invalid --target for apply: ${target}`)
  }
  const pin = opts.get('--pin')
  if (!pin || !SHA256_RE.test(pin)) {
    throw usageError('--pin must be a 64-character lowercase hexadecimal SHA-256 digest')
  }
  const receipt = opts.get('--receipt')
  if (receipt !== undefined && !isAbsolute(receipt)) {
    throw usageError(`--receipt must be an absolute path, got: ${receipt}`)
  }
  return {
    command,
    target,
    pin,
    cmsOrigin,
    ...(receipt ? { receipt } : {}),
    ...(origin ? { origin } : {}),
    allowEmpty,
  }
}

export function defaultReceiptPath(target, pin, options = {}) {
  const cmsDir = options.cmsDir ?? DEFAULT_CMS_DIR
  const now = options.now ? options.now() : new Date()
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
  return join(cmsDir, 'publish', `${target}-${stamp}-${pin.slice(0, 8)}.json`)
}

export function buildNextApplyCommand(target, pin, options = {}) {
  const parts = ['pnpm cms:publish apply', `--target ${target}`, `--pin ${pin}`]
  if (options.origin) parts.push(`--origin ${options.origin}`)
  if (options.cmsOrigin && options.cmsOrigin !== DEFAULT_CMS_ORIGIN) {
    parts.push(`--cms-origin ${options.cmsOrigin}`)
  }
  if (options.allowEmpty) parts.push('--allow-empty true')
  return parts.join(' ')
}

export function normalizePlanOutput(target, raw, options = {}) {
  if (!ALL_TARGETS.includes(target)) {
    throw new Error(`Unknown target: ${target}`)
  }
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Invalid plan output for ${target}: expected JSON object`)
  }
  const pin = raw.pin ?? raw.publicationSHA256
  if (typeof pin !== 'string' || !SHA256_RE.test(pin)) {
    throw new Error(`Plan output for ${target} is missing a valid 64-hex pin/publicationSHA256`)
  }
  return {
    target,
    mode: 'plan',
    pin,
    details: raw,
    nextApplyCommand: buildNextApplyCommand(target, pin, options),
  }
}

export async function defaultHealthCheck(cmsOrigin) {
  try {
    const response = await fetch(`${cmsOrigin}/health`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })
    return { ok: response.ok, status: response.status }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) }
  }
}

function defaultExecRunner(command, args, options) {
  return spawnSync(command, args, {
    cwd: options.cwd,
    env: options.env,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  })
}

function parseJsonStdout(label, result) {
  if (result?.error) {
    throw new Error(`${label} failed to execute: ${result.error.message}`)
  }
  if (result?.status !== 0) {
    const stderr = (result?.stderr ?? '').trim()
    const stdout = (result?.stdout ?? '').trim()
    const detail = stderr || stdout || `exit code ${result?.status}`
    throw new Error(`${label} failed: ${detail}`)
  }
  const text = (result?.stdout ?? '').trim()
  if (!text) {
    throw new Error(`${label} produced empty stdout`)
  }
  try {
    return JSON.parse(text)
  } catch (error) {
    throw new Error(`${label} returned invalid JSON: ${error instanceof Error ? error.message : String(error)}`)
  }
}

function targetCommandSpec(target, opts) {
  const { repoRoot, env, cmsOrigin, origin, allowEmpty, mode, pin, receiptPath } = opts
  const contentCmsDir = join(repoRoot, 'services/content-cms')
  const petitPlanetDir = join(repoRoot, 'apps/game-petit-planet')
  const tsxBin = join(contentCmsDir, 'node_modules/.bin/tsx')

  const common = []
  if (origin) common.push('--origin', origin)
  if (allowEmpty) common.push('--allow-empty', 'true')

  if (target === 'starrail') {
    const args = ['scripts/starrail-publish.ts', '--require-live-diff', 'true', ...common]
    if (cmsOrigin !== DEFAULT_CMS_ORIGIN) args.push('--cms-origin', cmsOrigin)
    if (mode === 'apply') args.push('--apply', 'true', '--pin', pin, '--receipt', receiptPath)
    return {
      command: tsxBin,
      args,
      cwd: contentCmsDir,
      env: { ...env, STARRAIL_CMS_ORIGIN: cmsOrigin },
    }
  }

  if (target === 'homepage') {
    const args = ['scripts/homepage-publish.ts', ...common]
    if (mode === 'apply') args.push('--apply', 'true', '--pin', pin, '--receipt', receiptPath)
    return {
      command: tsxBin,
      args,
      cwd: contentCmsDir,
      env: { ...env, HOMEPAGE_CMS_ORIGIN: cmsOrigin },
    }
  }

  if (LIVE_TARGETS.includes(target)) {
    const args = ['scripts/live-publish.ts', '--game', target, '--require-live-diff', 'true', ...common]
    if (cmsOrigin !== DEFAULT_CMS_ORIGIN) args.push('--cms-origin', cmsOrigin)
    if (mode === 'apply') args.push('--apply', 'true', '--pin', pin, '--receipt', receiptPath)
    return {
      command: tsxBin,
      args,
      cwd: contentCmsDir,
      env: { ...env, LIVE_CMS_ORIGIN: cmsOrigin },
    }
  }

  // petit-planet
  const args = ['scripts/publish.mjs', ...common]
  if (mode === 'plan') {
    args.push('--plan', 'true')
  } else {
    args.push('--receipt', receiptPath)
  }
  return {
    command: process.execPath,
    args,
    cwd: petitPlanetDir,
    env: { ...env, CMS_PETIT_PLANET_ORIGIN: cmsOrigin },
  }
}

async function ensureCmsHealthy(cmsOrigin, healthCheck) {
  const health = await healthCheck(cmsOrigin)
  if (!health?.ok) {
    const reason = health?.status ? `HTTP ${health.status}` : (health?.error ?? 'unreachable')
    throw new Error(
      `Resident CMS health check failed at ${cmsOrigin}/health (${reason}). ` +
      'Start it with: python3 ~/Library/Application\\ Support/GachiaCMS/desktop.py start',
    )
  }
  return health
}

export async function runCmsPublish(parsed, deps = {}) {
  const execRunner = deps.execRunner ?? defaultExecRunner
  const healthCheck = deps.healthCheck ?? defaultHealthCheck
  const cmsDir = deps.cmsDir ?? DEFAULT_CMS_DIR
  const repoRoot = deps.repoRoot ?? REPO_ROOT
  const now = deps.now ?? (() => new Date())
  const env = deps.env ?? process.env
  const fsOps = {
    existsSync: deps.fsOps?.existsSync ?? existsSync,
    mkdirSync: deps.fsOps?.mkdirSync ?? mkdirSync,
    readFileSync: deps.fsOps?.readFileSync ?? readFileSync,
    statSync: deps.fsOps?.statSync ?? statSync,
  }

  if (parsed.command === 'status') {
    const health = await healthCheck(parsed.cmsOrigin)
    const privateFiles = PRIVATE_FILES.map((name) => {
      const fullPath = join(cmsDir, name)
      try {
        const st = fsOps.statSync(fullPath)
        const modeNum = st.mode & 0o777
        return {
          name,
          exists: true,
          mode: `0${modeNum.toString(8)}`,
          secure0600: modeNum === 0o600,
        }
      } catch {
        return { name, exists: false, mode: null, secure0600: false }
      }
    })
    let manifestSummary = null
    const manifestPath = join(repoRoot, 'release-manifest.json')
    try {
      const manifest = JSON.parse(fsOps.readFileSync(manifestPath, 'utf8'))
      manifestSummary = {
        updatedAt: manifest.updatedAt ?? null,
        installedCmsRelease: manifest.cms?.resident?.installedRelease ?? null,
        d1Publications: manifest.d1Publications ?? null,
      }
    } catch {
      manifestSummary = { error: 'Unable to read release-manifest.json' }
    }
    return {
      mode: 'status',
      cmsOrigin: parsed.cmsOrigin,
      cmsHealth: health,
      privateFiles,
      releaseManifest: manifestSummary,
    }
  }

  if (parsed.command === 'backup') {
    const desktopScript = join(cmsDir, 'desktop.py')
    const backupRun = execRunner('python3', [desktopScript, 'backup'], { cwd: cmsDir, env })
    if (backupRun?.error) {
      throw new Error(`Backup failed to execute: ${backupRun.error.message}`)
    }
    if (backupRun?.status !== 0) {
      throw new Error(`Backup failed: ${(backupRun?.stderr || backupRun?.stdout || '').trim() || `exit code ${backupRun?.status}`}`)
    }
    const match = (backupRun?.stdout ?? '').match(/Combined local backup created:\s*(.+)/)
    const backupPath = match?.[1]?.trim()
    if (!backupPath) {
      throw new Error('Backup succeeded but backup directory path could not be parsed from desktop.py output')
    }
    if (!parsed.verify) {
      return { mode: 'backup', backupPath, verified: false, restoreCheck: null }
    }
    const verifyRun = execRunner('python3', [desktopScript, 'restore-check', '--backup', backupPath], {
      cwd: cmsDir,
      env,
    })
    if (verifyRun?.error) {
      throw new Error(`Backup created at ${backupPath}, but restore-check failed to execute: ${verifyRun.error.message}`)
    }
    if (verifyRun?.status !== 0) {
      throw new Error(`Backup created at ${backupPath}, but restore-check failed: ${(verifyRun?.stderr || verifyRun?.stdout || '').trim() || `exit code ${verifyRun?.status}`}`)
    }
    let restoreCheck = (verifyRun?.stdout ?? '').trim()
    try {
      restoreCheck = JSON.parse(restoreCheck)
    } catch {
      // Keep raw stdout summary if desktop.py outputs plain text.
    }
    return { mode: 'backup', backupPath, verified: true, restoreCheck }
  }

  await ensureCmsHealthy(parsed.cmsOrigin, healthCheck)

  if (parsed.command === 'plan') {
    const targetList = parsed.target === 'all'
      ? [...TARGETS]
      : parsed.target === 'all-live'
        ? [...LIVE_TARGETS]
        : [parsed.target]
    const plans = []
    for (const target of targetList) {
      const spec = targetCommandSpec(target, {
        repoRoot,
        env,
        cmsOrigin: parsed.cmsOrigin,
        origin: parsed.origin,
        allowEmpty: parsed.allowEmpty,
        mode: 'plan',
      })
      const run = execRunner(spec.command, spec.args, { cwd: spec.cwd, env: spec.env })
      const raw = parseJsonStdout(`plan(${target})`, run)
      plans.push(normalizePlanOutput(target, raw, {
        origin: parsed.origin,
        cmsOrigin: parsed.cmsOrigin,
        allowEmpty: parsed.allowEmpty,
      }))
    }
    if (parsed.target === 'all' || parsed.target === 'all-live') {
      return { mode: 'plan', cmsOrigin: parsed.cmsOrigin, plans }
    }
    return { ...plans[0], cmsOrigin: parsed.cmsOrigin }
  }

  // command === 'apply'
  const receiptPath = parsed.receipt ?? defaultReceiptPath(parsed.target, parsed.pin, { cmsDir, now })
  const receiptDir = dirname(receiptPath)
  if (!fsOps.existsSync(receiptDir)) {
    fsOps.mkdirSync(receiptDir, { recursive: true, mode: 0o700 })
  }
  if (fsOps.existsSync(receiptPath)) {
    throw new Error(`Refusing to overwrite existing receipt path: ${receiptPath}`)
  }

  if (parsed.target === 'petit-planet') {
    // petit-planet's publish.mjs does not accept --pin; re-plan and verify digest strictly before apply.
    const replanSpec = targetCommandSpec('petit-planet', {
      repoRoot,
      env,
      cmsOrigin: parsed.cmsOrigin,
      origin: parsed.origin,
      allowEmpty: parsed.allowEmpty,
      mode: 'plan',
    })
    const replanRun = execRunner(replanSpec.command, replanSpec.args, { cwd: replanSpec.cwd, env: replanSpec.env })
    const replanRaw = parseJsonStdout('replan(petit-planet)', replanRun)
    const replan = normalizePlanOutput('petit-planet', replanRaw, {
      origin: parsed.origin,
      cmsOrigin: parsed.cmsOrigin,
      allowEmpty: parsed.allowEmpty,
    })
    if (replan.pin !== parsed.pin) {
      throw new Error(
        `Pin mismatch for petit-planet: expected ${parsed.pin}, current plan returned ${replan.pin}. ` +
        'Aborting before any remote write; review a fresh plan first.',
      )
    }
  }

  const applySpec = targetCommandSpec(parsed.target, {
    repoRoot,
    env,
    cmsOrigin: parsed.cmsOrigin,
    origin: parsed.origin,
    allowEmpty: parsed.allowEmpty,
    mode: 'apply',
    pin: parsed.pin,
    receiptPath,
  })
  const applyRun = execRunner(applySpec.command, applySpec.args, { cwd: applySpec.cwd, env: applySpec.env })
  const result = parseJsonStdout(`apply(${parsed.target})`, applyRun)
  return {
    target: parsed.target,
    mode: 'apply',
    pin: parsed.pin,
    receiptPath,
    result,
  }
}

async function main() {
  const parsed = parseCliArgs(process.argv.slice(2))
  const output = await runCmsPublish(parsed)
  console.log(JSON.stringify(output, null, 2))
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  })
}
