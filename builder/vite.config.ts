import { resolve } from 'node:path';
import { mergeConfig } from 'vite';
import tests from '../vitest.config.ts';
import { guideExamples } from './examples.ts';

const root = import.meta.dirname;
const here = { host: '127.0.0.1', port: 4410, strictPort: true };

// The same plugins and sibling sources as the tests: `npm run builder`.
export default mergeConfig(
  { resolve: tests.resolve, plugins: [guideExamples(), ...(tests.plugins ?? [])] },
  {
    root,
    base: './',
    // The examples of the guides import from the package, as an app does.
    resolve: { alias: [{ find: /^@brishstack\/ui\//, replacement: `${resolve(root, '../src')}/` }] },
    server: { ...here, fs: { allow: [resolve(root, '../..')] } },
    preview: here,
    build: { rolldownOptions: { input: [resolve(root, 'index.html'), resolve(root, 'preview.html')] } },
  },
);
