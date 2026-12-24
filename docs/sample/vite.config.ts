import { mergeConfig } from 'vite';
import tests from '../../vitest.config.ts';

// The same plugins and sibling sources as the tests: `npm run sample`.
export default mergeConfig({ resolve: tests.resolve, plugins: tests.plugins }, { root: import.meta.dirname });
