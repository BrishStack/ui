import { execFileSync } from 'node:child_process';
import { expect, it } from 'vitest';

it('the guides say what the source says', () => {
  // Exits with 1, and names the guides to renew or the words that are missing.
  expect(execFileSync(process.execPath, ['scripts/guides.mjs', '--check'], { encoding: 'utf8' })).toBe('');
});
