// Read selected formal Payload records into the bounded global-profile publication.
// This changes a local snapshot; website activation remains a separate release.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, renameSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { parseRocoCommunityPublication } from '../packages/data/cms/roco-community.ts';

const args = process.argv.slice(2);
assert(args.length === 4 && args[0] === '--ids' && args[2] === '--checked-at', 'Use --ids <comma-separated-record-ids> --checked-at YYYY-MM-DD');
assert(/^\d+(?:,\d+)*$/.test(args[1]) && /^\d{4}-\d{2}-\d{2}$/.test(args[3]), 'Invalid selection or check date');
const ids = args[1].split(',').map(Number).sort((a, b) => a - b);
assert(ids.length > 0 && ids.length <= 6 && new Set(ids).size === ids.length && ids.every(id => Number.isSafeInteger(id) && id > 0));
const origin = 'http://127.0.0.1:3100';
async function request(route: string, token?: string, body?: unknown) {
  const response = await fetch(origin + route, { method: body ? 'POST' : 'GET', headers: { Origin: origin, 'Content-Type': 'application/json', ...(token ? { Authorization: 'JWT ' + token } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
  assert(response.ok, `CMS request failed (${response.status})`);
  return response.json();
}
const credentials = readFileSync(path.join(homedir(), 'Library/Application Support/GachiaCMS/initial-admin.txt'), 'utf8');
const email = /^Email: (.+)$/m.exec(credentials)?.[1], password = /^Password: (.+)$/m.exec(credentials)?.[1];
assert(email && password, 'Local administrator credential file is incomplete');
const token = (await request('/api/users/login', undefined, { email, password })).token;
try {
  const read = async () => Promise.all(ids.map(id => request(`/api/content-records/${id}?depth=0&locale=all&draft=false`, token)));
  const records = await read();
  for (const record of records) {
    const profileID = record.structuredValue?.id;
    const source = profileID === 'sparka' || profileID === 'cerulla' ? 'packages/data/games/roco/community-v11.ts'
      : profileID === 'meevy' || profileID === 'dimo' ? 'packages/data/games/roco/community-v10.ts' : profileID === 'vargyr' || profileID === 'duckiji' ? 'packages/data/games/roco/community-v13.ts' : null;
    assert(record.game === 10 && record.kind === 'inline-rocoCommunityProfiles' && record.bodyFormat === 'plain'
      && source && record.legacyPath === source && record.sourceRecord?.unifiedContent === 1
      && record.sourceRecord.game === 'roco' && record.sourceRecord.family === record.kind
      && record.sourceRecord.sourcePath === record.legacyPath && record.sourceRecord.locator?.symbol === 'rocoCommunityProfiles'
      && record.sourceRecord.locator.identity?.id === record.structuredValue?.id, 'Unexpected profile record identity');
  }
  const value = { schemaVersion: 1, gameId: 'roco', checkedAt: args[3], records: records.map(record => ({ id: record.id, _status: record._status, hold: record.hold, structuredValue: record.structuredValue })) };
  assert(parseRocoCommunityPublication(value), 'Selected formal records do not satisfy the global profile publication contract');
  assert(isDeepStrictEqual(records, await read()), 'Selected CMS records changed during export');
  const output = path.resolve(import.meta.dirname, '../packages/data/cms/roco-community.snapshot.json');
  const text = JSON.stringify(value, null, 2) + '\n';
  const old = readFileSync(output, 'utf8');
  if (old !== text) { writeFileSync(output + '.tmp', text, { flag: 'wx' });renameSync(output + '.tmp', output); }
  console.log(JSON.stringify({ exportedRecordIDs: ids, checkedAt: args[3], snapshotSHA256: createHash('sha256').update(text).digest('hex'), localSnapshotChanged: old !== text, websiteActivated: false }));
} finally { await request('/api/users/logout', token, {}); }
