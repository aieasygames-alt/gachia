import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { spawn } from 'node:child_process'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import path from 'node:path'
import EmbeddedPostgres from 'embedded-postgres'
import { projectRoot } from '../src/local-environment'

const [output, ...extra] = process.argv.slice(2)
assert(output && path.isAbsolute(output) && !extra.length, 'Supply an existing absolute report directory')
assert(!process.env.DATABASE_URL && !process.env.CMS_MODE, 'Never accept an external database for this probe')
const directory = await mkdtemp(path.join(tmpdir(), 'wuwa-pg-'))
const socket = createServer().listen(0, '127.0.0.1')
await once(socket, 'listening')
const address = socket.address(); assert(address && typeof address === 'object')
const port = address.port
await new Promise<void>((resolve, reject) => socket.close(error => error ? reject(error) : resolve()))
const id = randomBytes(8).toString('hex')
const database = `cms_probe_${id}`
const password = randomBytes(32).toString('hex')
const namespace = `pg-probe-${id}`
const logs: string[] = []
const pg = new EmbeddedPostgres({ databaseDir: path.join(directory, 'db'), port, user: 'probe', password,
  authMethod: 'scram-sha-256', persistent: false, postgresFlags: ['-h', '127.0.0.1', '-k', directory],
  onLog: () => {}, onError: () => {} })
const env = { ...process.env, CMS_MODE: 'postgres-local', CMS_LOCAL_ONLY: '1', CMS_LOCAL_NAMESPACE: namespace,
  DATABASE_URL: `postgres://cms_app:${password}@127.0.0.1:${port}/${database}`, PAYLOAD_SECRET: randomBytes(48).toString('hex'),
  CMS_PG_SCHEMA_PUSH: '0', NEXT_TELEMETRY_DISABLED: '1' }
async function run(args: string[]) {
  const child = spawn('pnpm', args, { cwd: projectRoot, env, stdio: ['ignore', 'pipe', 'pipe'] })
  child.stdout.on('data', chunk => logs.push(chunk.toString()))
  child.stderr.on('data', chunk => logs.push(chunk.toString()))
  const timer = setTimeout(() => child.kill('SIGTERM'), 180000)
  try {
    const [code] = await once(child, 'exit')
    assert.equal(code, 0, `${args.join(' ')} failed; see postgres.log`)
  } finally { clearTimeout(timer) }
}
let started = false
try {
  await pg.initialise(); await pg.start(); started = true
  await pg.createDatabase(database)
  const client = pg.getPgClient()
  await client.connect()
  try {
    await client.query(`CREATE ROLE cms_app WITH LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD '${password}'`)
    await client.query(`ALTER DATABASE "${database}" OWNER TO cms_app`)
  } finally { await client.end() }
  await run(['exec', 'payload', 'migrate'])
  await run(['exec', 'tsx', '--test', 'tests/wuwa-character-payload.test.ts'])
} finally {
  if (started) await pg.stop()
  await rm(directory, { recursive: true, force: true })
  await rm(path.join(projectRoot, '.local', namespace), { recursive: true, force: true })
  // Generated test secrets are never printed. Scrub them from adapter diagnostics as well.
  await writeFile(path.join(output, 'postgres.log'), logs.join('').split(password).join('[redacted]'))
}
await writeFile(path.join(output, 'postgres-verification.json'), JSON.stringify({ status: 'passed',
  database: 'isolated embedded PostgreSQL 17', nonSuperuserRole: true, schemaPush: false,
  migrations: 'existing CMS migrations only', suite: 'tests/wuwa-character-payload.test.ts',
  residentDatabaseAccess: false, clusterRemoved: true }, null, 2) + '\n')
console.log('Isolated PostgreSQL lifecycle passed; temporary cluster removed.')
