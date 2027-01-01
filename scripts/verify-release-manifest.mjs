import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const UUID_RE = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;

const manifestPath = resolve(root, 'release-manifest.json');
const deploymentsPath = resolve(root, 'packages/core/deployments.ts');
const routerWranglerPath = resolve(root, 'apps/router/wrangler.jsonc');

const failures = [];

function fail(message) {
  failures.push(message);
}

let manifest;
try {
  manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
} catch (error) {
  console.error(`Failed to parse release-manifest.json: ${error.message}`);
  process.exit(1);
}

if (manifest.schemaVersion !== 1) fail(`Expected schemaVersion 1, got ${manifest.schemaVersion}`);
if (!manifest.workers || typeof manifest.workers !== 'object') {
  fail('Missing workers object');
} else {
  const deploymentsSource = readFileSync(deploymentsPath, 'utf8');
  const routerWrangler = readFileSync(routerWranglerPath, 'utf8');

  for (const [name, worker] of Object.entries(manifest.workers)) {
    if (!UUID_RE.test(worker.versionId ?? '')) fail(`${name}: invalid versionId "${worker.versionId}"`);
    if (worker.previousVersionId && !UUID_RE.test(worker.previousVersionId)) {
      fail(`${name}: invalid previousVersionId "${worker.previousVersionId}"`);
    }
    if (worker.deploymentId && !UUID_RE.test(worker.deploymentId)) {
      fail(`${name}: invalid deploymentId "${worker.deploymentId}"`);
    }
    if (!worker.sourcePath || !existsSync(resolve(root, worker.sourcePath))) {
      fail(`${name}: missing sourcePath "${worker.sourcePath}"`);
    }
    if (worker.receiptPath && !existsSync(resolve(root, worker.receiptPath))) {
      fail(`${name}: missing receiptPath "${worker.receiptPath}"`);
    }
    if (worker.role === 'game') {
      if (!worker.gameId) fail(`${name}: game worker missing gameId`);
      if (!deploymentsSource.includes(`'${name}'`) && !deploymentsSource.includes(`"${name}"`)) {
        fail(`${name}: not registered in packages/core/deployments.ts`);
      }
      if (!routerWrangler.includes(`"service": "${name}"`)) {
        fail(`${name}: missing service binding in apps/router/wrangler.jsonc`);
      }
    }
  }

  for (const match of deploymentsSource.matchAll(/worker:\s*'([^']+)'/g)) {
    const deployedWorker = match[1];
    if (!(deployedWorker in manifest.workers)) {
      fail(`deployments.ts references "${deployedWorker}" missing from release-manifest.json`);
    }
  }
}

if (!manifest.d1Publications || typeof manifest.d1Publications !== 'object') {
  fail('Missing d1Publications object');
} else {
  for (const [key, pub] of Object.entries(manifest.d1Publications)) {
    if (pub.revision === undefined && pub.settingsRevision === undefined) {
      fail(`d1Publications.${key}: missing revision`);
    }
    if (!pub.publicEndpoint || !pub.publicEndpoint.startsWith('https://')) {
      fail(`d1Publications.${key}: invalid publicEndpoint`);
    }
  }
}

if (!manifest.cms?.resident?.sourcePath || !existsSync(resolve(root, manifest.cms.resident.sourcePath))) {
  fail('cms.resident.sourcePath missing on disk');
}

if (failures.length > 0) {
  console.error('Release manifest verification failed:');
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}

const workerCount = Object.keys(manifest.workers).length;
const pubCount = Object.keys(manifest.d1Publications).length;
console.log(`Release manifest OK: ${workerCount} workers, ${pubCount} D1 publications.`);
