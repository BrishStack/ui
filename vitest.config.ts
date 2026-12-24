import { playwright } from '@vitest/browser-playwright';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { brishstackCss } from '../css/dist/vite.js';
import brishstack from '../js/packages/compiler/src/vite.ts';

// BrishStack's own packages come from sibling checkouts until they are on npm. Tests run against their
// sources (`icons` and the `css` plugin against their builds), so `js` needs `npm ci` but no build. Exact matches: a
// plain string alias would also catch the subpaths.
const source = (path: string) =>
  fileURLToPath(new URL(path.startsWith('..') ? path : `../js/packages/${path}`, import.meta.url));
const alias = Object.entries({
  '@brishstack/signals': 'signals/src/index.ts',
  // Tests run with the development warnings on.
  '@brishstack/signals/internal': 'signals/src/internal.dev.ts',
  '@brishstack/js': 'core/src/index.ts',
  '@brishstack/js/internal': 'core/src/internal.ts',
  '@brishstack/js/async': 'core/src/async/index.ts',
  '@brishstack/js/jsx-runtime': 'core/src/jsx-runtime.ts',
  '@brishstack/js/jsx-dev-runtime': 'core/src/jsx-dev-runtime.ts',
  '@brishstack/web': 'web/src/index.ts',
  '@brishstack/web/html': 'web/src/html/index.ts',
  '@brishstack/css': '../css/src/index.ts',
  '@brishstack/css/colors': '../css/src/theme/colors.ts',
  '@brishstack/css/merge': '../css/src/merge.ts',
  '@brishstack/icons/jsx': '../icons/dist/jsx/index.js',
})
  .map(([name, path]) => ({ find: new RegExp(`^${name}$`), replacement: source(path) }))
  .concat({ find: /^@brishstack\/primitives\/(.+)$/, replacement: `${source('../primitives/src')}/$1/index.ts` });

// Three projects:
//   node     logic with no DOM (test/**/*.test.ts);
//   dom      components under happy-dom (test/**/*.test.tsx, and *.dom.test.ts);
//   browser  test/browser/, in real Chromium, Firefox and WebKit, with real keyboard and pointer input.
// `npm test` and `npm run coverage` run node and dom; `npm run test:browser` runs browser
// (once: `npx playwright install chromium firefox webkit`).
export default defineConfig({
  // JSX and styles are compiled as an app compiles them, with BrishStack's own plugins.
  plugins: [brishstackCss(), brishstack()],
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
