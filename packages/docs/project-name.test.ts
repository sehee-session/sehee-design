import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';

const root = fileURLToPath(new URL('../../', import.meta.url));

test('the previous project name is gone from every file', () => {
  const { status, stdout } = spawnSync(
    'git',
    ['grep', '--untracked', '-niIE', 'seh[-_ ]?ui'],
    { cwd: root, encoding: 'utf8' },
  );

  expect(stdout).toBe('');
  expect(status).toBe(1);
});
