#!/usr/bin/env node
// Installs the packed package into an empty project, beside the sibling packages it needs as peers,
// and checks what a user gets: every entry, and the styles through `theme.css`.
//
//   npm run build && npm run check:packed
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const siblings = ['js/packages/signals', 'js/packages/core', 'js/packages/web', 'css', 'icons', 'primitives'];
const { name, exports } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const temp = mkdtempSync(join(tmpdir(), 'brishstack-ui-packed-'));
const app = join(temp, 'app');
const failures = [];

function report(label, passed, detail = '') {
  console.log(`${passed ? 'PASS' : 'FAIL'}  ${label}`);
  if (!passed) failures.push(`${label}\n${detail}`);
}

try {
  mkdirSync(app);
  execFileSync('npm', ['pack', '--pack-destination', temp], { cwd: root, stdio: 'pipe' });
  const tarball = readdirSync(temp).find((file) => file.endsWith('.tgz'));
  writeFileSync(join(app, 'package.json'), JSON.stringify({ name: 'app', private: true, type: 'module' }));
  const peers = siblings.map((folder) => join(root, '..', folder));
  execFileSync('npm', ['install', '--no-audit', '--no-fund', join(temp, tarball), ...peers], {
    cwd: app,
    stdio: 'pipe',
  });

  for (const key of Object.keys(exports)) {
    if (key === './package.json' || key.endsWith('.css')) continue;
    const entry = `${name}${key.slice(1)}`;
    const { status, stderr } = spawnSync(process.execPath, ['--input-type=module', '-e', `await import('${entry}');`], {
      cwd: app,
      encoding: 'utf8',
    });
    report(`${entry} resolves`, status === 0, stderr);
  }

  // An app names no class of ours, and changes the main colour after our theme.
  writeFileSync(
    join(app, 'app.css'),
    '@import "@brishstack/css";\n@import "@brishstack/ui/theme.css";\n@theme { --color-primary: #7c2d92; }\n',
  );
  const bscss = join(app, 'node_modules/.bin/bscss');
  const { stdout: css, stderr } = spawnSync(bscss, ['build', 'app.css'], { cwd: app, encoding: 'utf8' });
  for (const part of ['.btn-primary', '.max-w-lg', '.rounded-panel', '--color-surface:', '@keyframes ui-rise-in'])
    report(`theme.css brings ${part}`, css.includes(part), stderr || css.slice(0, 500));
  report('it has a dark theme', /\.dark\s*{[^}]*--color-surface:/.test(css), css.slice(0, 500));
  report(
    "the app's own colour comes last",
    css.lastIndexOf('--color-primary: #7c2d92') > css.indexOf('--color-surface:'),
  );
} finally {
  rmSync(temp, { recursive: true, force: true });
}

if (failures.length > 0) {
  console.error(`\n${failures.join('\n\n')}`);
  process.exit(1);
}
