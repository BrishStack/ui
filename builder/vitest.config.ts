import { defineConfig } from 'vitest/config';

// The built page in real browsers, one after the other: `npm run builder:test`, or with `-- -t firefox` only one.
export default defineConfig({
  test: { root: import.meta.dirname, include: ['test/**/*.test.ts'], testTimeout: 60_000, hookTimeout: 60_000 },
});
