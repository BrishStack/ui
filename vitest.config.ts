import { playwright } from '@vitest/browser-playwright';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import brishstack from '@brishstack/compiler/vite';
import { brishstackCss } from '@brishstack/css/vite';

// This package comes from its sources.
const ours = fileURLToPath(new URL('src', import.meta.url));
const alias = [
  { find: /^@brishstack\/ui\/theme$/, replacement: `${ours}/theme/index` },
  { find: /^@brishstack\/ui\/(.+)$/, replacement: `${ours}/libraries/brishstack/$1/index` },
];

// A module imported with `?server` is compiled for the server, and so is what it imports of ours: a browser test can
// draw the HTML of a server and take it over.
const compiler = brishstack();
const both: Plugin = {
  ...compiler,
  config: () => ({ server: { port: 2747 } }),
  transform: (code: string, id: string, options?: { ssr?: boolean }) =>
    compiler.transform(code, id, id.includes('?server') ? { ssr: true } : options),
  async resolveId(id, importer) {
    if (id.startsWith('/@guide/')) return id;
    if (id === 'virtual:guides') return id;
    if (!importer?.includes('?server') || !/^\.|\/ui\/src\//.test(id)) return;
    const found = await this.resolve(id, importer, { skipSelf: true });
    return found && /\/ui\/src\/.*\.tsx?$/.test(found.id) ? `${found.id}?server` : found;
  },
  load(id) {
    if (id === 'virtual:guides')
      return `export default [${guides.map(({ name }) => `{ name: '${name}', page: () => import('/@guide/${name}.tsx'), server: () => import('/@guide/${name}.tsx?server') }`)}]`;
    const name = /^\/@guide\/(.+)\.tsx/.exec(id)?.[1];
    return name && guides.find((guide) => guide.name === name)?.code;
  },
};
/** Every example of the guides that runs. */
const docs = new URL('docs/', import.meta.url);
const guides = readdirSync(docs)
  .filter((file) => file.endsWith('.md'))
  .flatMap((file) =>
    [...readFileSync(new URL(file, docs), 'utf8').matchAll(/```tsx live[^\n]*\n([\s\S]*?)```/g)].map(
      ([, code], at) => ({
        name: `${file.slice(0, -3)}-${at + 1}`,
        code,
      }),
    ),
  );

// Three projects:
//   node     logic with no DOM (test/**/*.test.ts);
//   dom      components under happy-dom (test/**/*.test.tsx, and *.dom.test.ts);
//   browser  test/browser/, in real Chromium, Firefox and WebKit, with real keyboard and pointer input.
// `npm test` and `npm run coverage` run node and dom; `npm run test:browser` runs browser
// (once: `npx playwright install chromium firefox webkit`).
export default defineConfig({
  // JSX and styles are compiled as an app compiles them, with BrishStack's own plugins.
  plugins: [brishstackCss(), both],
  resolve: { alias },
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/**'],
      reporter: ['text', 'html', 'lcov'],
      reportsDirectory: 'coverage',
      // Counted over the node, happy-dom and Chromium runs, since much behaviour only a real browser can show.
      // Raised as the code grows: a change that drops coverage fails `npm run coverage`.
      thresholds: { statements: 95, branches: 90, functions: 95, lines: 95 },
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'node',
          include: ['test/**/*.test.ts'],
          exclude: ['test/browser/**', 'test/**/*.dom.test.ts'],
          environment: 'node',
        },
      },
      {
        extends: true,
        test: {
          name: 'dom',
          include: ['test/**/*.test.tsx', 'test/**/*.dom.test.ts'],
          exclude: ['test/browser/**'],
          environment: 'happy-dom',
        },
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: ['test/browser/**/*.test.{ts,tsx}'],
          testTimeout: 30_000,
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }, { browser: 'firefox' }, { browser: 'webkit' }],
          },
        },
      },
    ],
  },
});
