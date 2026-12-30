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

  // On a server: the same names, and HTML without a page.
  for (const key of Object.keys(exports)) {
    if (!exports[key]['brishstack-server']) continue;
    const entry = `${name}${key.slice(1)}`;
    const { status, stderr } = spawnSync(
      process.execPath,
      [
        ...['--conditions=brishstack-server', '--input-type=module', '-e'],
        `const path = import.meta.resolve('${entry}'); await import(path); if (!path.includes('/server/')) throw path;`,
      ],
      { cwd: app, encoding: 'utf8' },
    );
    report(`${entry} resolves on a server`, status === 0, stderr);
  }
  const drawn = spawnSync(
    process.execPath,
    [
      ...['--conditions=brishstack-server', '--input-type=module', '-e'],
      `import { createComponent } from '@brishstack/js';
       import { renderToString } from '@brishstack/web/server';
       import { Checkbox } from '@brishstack/ui/checkbox';
       console.log(renderToString(() => createComponent(Checkbox, { children: 'Tea', defaultChecked: true })));`,
    ],
    { cwd: app, encoding: 'utf8' },
  );
  report('a server draws a checkbox', /aria-checked="true"[\s\S]*Tea/.test(drawn.stdout), drawn.stdout + drawn.stderr);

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

  // The installed `bsui`, in a project of its own: a theme, then every component as a copy.
  const own = join(app, 'own');
  mkdirSync(join(own, 'src'), { recursive: true });
  writeFileSync(join(own, 'package.json'), '{ "type": "module" }');
  const bsui = (...args) => spawnSync(join(app, 'node_modules/.bin/bsui'), args, { cwd: own, encoding: 'utf8' });
  const init = bsui('init');
  report('bsui init', init.status === 0, init.stdout + init.stderr);
  writeFileSync(join(own, 'theirs.css'), ':root { --background: #fff; --primary: #7c2d92; }');
  const imported = bsui('import', 'theirs.css');
  report('bsui import', imported.status === 0, imported.stdout + imported.stderr);
  const built = spawnSync(bscss, ['build', 'src/app.css', '--content', 'src'], { cwd: own, encoding: 'utf8' });
  report('its theme reaches the styles', built.stdout.includes('--color-primary: #7c2d92'), built.stderr);
  const folders = Object.keys(exports).map((key) => key.slice(2));
  const names = folders.filter((key) => key && !/^(theme|theme-scope)$|\./.test(key));
  const added = bsui('add', ...names);
  report(`bsui add, all ${names.length} components`, added.status === 0, added.stdout + added.stderr);
  const compilerOptions = {
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    target: 'ES2022',
    module: 'ESNext',
    moduleResolution: 'bundler',
    lib: ['ES2023', 'DOM', 'DOM.Iterable'],
    jsx: 'preserve',
    jsxImportSource: '@brishstack/js',
    types: [],
  };
  writeFileSync(join(own, 'tsconfig.json'), JSON.stringify({ compilerOptions, include: ['src'] }));
  const bin = (name) => join(root, 'node_modules/.bin', name);
  const types = spawnSync(bin('tsc'), ['-p', '.'], { cwd: own, encoding: 'utf8' });
  report('the copies pass the type check', types.status === 0, types.stdout.slice(0, 3000));
  const compiled = spawnSync(bin('bsc'), ['src', '--out-dir', 'out'], { cwd: own, encoding: 'utf8' });
  const load = names.map((n) => `await import('./out/components/ui/${n}/index.js');`).join('');
  const loaded = spawnSync(process.execPath, ['--input-type=module', '-e', load], { cwd: own, encoding: 'utf8' });
  report('the copies compile and load', compiled.status === 0 && loaded.status === 0, compiled.stderr + loaded.stderr);
} finally {
  rmSync(temp, { recursive: true, force: true });
}

if (failures.length > 0) {
  console.error(`\n${failures.join('\n\n')}`);
  process.exit(1);
}
