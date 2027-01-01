import { test } from 'node:test';
import assert from 'node:assert/strict';
import { verificationScope, changedFiles } from './ci-verification-scope.mjs';

test('docs-only scope is strict and fails closed on any non-doc or unknown path', () => {
  const input = { event: 'pull_request', files: ['docs/deployment.md', 'plans/development-roadmap.md'] };
  assert.equal(verificationScope(input), 'docs');
  assert.equal(verificationScope({ ...input, event: 'push' }), 'docs');
  for (const patch of [{ event: 'workflow_dispatch' }, { files: [] }, { files: null }]) {
    assert.equal(verificationScope({ ...input, ...patch }), 'full');
  }
  for (const file of [
    'apps/web/app/page.tsx',
    'apps/router/src/index.ts',
    'apps/game-genshin/src/index.ts',
    'packages/core/index.ts',
    'pnpm-lock.yaml',
    '.github/workflows/deploy.yml',
    'scripts/ci-verification-scope.mjs',
    'docs/../package.json',
    'docs//nested.md',
    'docs/script.mjs',
    'README.md',
  ]) {
    assert.equal(verificationScope({ ...input, files: [...input.files, file] }), 'full', file);
  }
});

test('diff is NUL-safe, includes both sides of moves and fails closed', () => {
  const base = 'a'.repeat(40);
  const head = 'b'.repeat(40);
  const calls = [];
  const git = (...args) => {
    calls.push(args);
    return args[0] === 'merge-base' ? base + '\n' : 'docs/a.md\0apps/web/a.mjs\0';
  };
  const files = changedFiles('pull_request', { pull_request: { base: { sha: base }, head: { sha: head } } }, git);
  assert.deepEqual(files, ['docs/a.md', 'apps/web/a.mjs']);
  assert.ok(calls[1].includes('--no-renames'));
  assert.equal(verificationScope({ event: 'pull_request', files }), 'full');
  assert.equal(changedFiles('push', { before: '0'.repeat(40), after: head }, git), null);
  assert.equal(changedFiles('push', { before: base, after: head }, () => { throw new Error('Missing commit'); }), null);
  assert.equal(changedFiles('push', { before: base, after: head }, () => 'truncated'), null);
  assert.equal(changedFiles('workflow_dispatch', {}, git), null);
});
