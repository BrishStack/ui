// The size of each entry point: its dist file bundled and minified with the BrishStack peers left
// out, then gzipped (level 9). Each entry has a budget in size-budget.json; one over it fails.
//
//   npm run build && npm run size
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';

const budgets = JSON.parse(readFileSync(new URL('../size-budget.json', import.meta.url), 'utf8'));
const { exports } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const entries = Object.fromEntries(
  ['.', ...Object.keys(budgets)].map((name) => [name, exports[name === '.' ? name : `./${name}`].default]),
);
let failed = false;

for (const [name, file] of Object.entries(entries)) {
  const { outputFiles } = await build({
    entryPoints: [file],
    bundle: true,
    minify: true,
    format: 'esm',
    platform: 'neutral',
    external: ['@brishstack/*'],
    write: false,
    outfile: 'out.js',
  });
  const size = gzipSync(outputFiles[0].contents, { level: 9 }).length;
  const budget = budgets[name];
  const over = budget !== undefined && size > budget;
  if (over) failed = true;
  console.log(
    `${name}: ${size} B gzip${budget === undefined ? '' : `, budget ${budget} B: ${over ? 'FAIL' : 'PASS'}`}`,
  );
}
if (failed) process.exit(1);
