// What a component looks like, read from its own classes: the values of the theme they use, and the states they style.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile, scanText } from '@brishstack/css';

const src = fileURLToPath(new URL('../src/libraries/brishstack', import.meta.url));
const real = (path) => [path.replace(/\.js$/, '.ts'), path.replace(/\.js$/, '.tsx')].find(existsSync);

/** The code of a component, with only those lines of our shared files that it uses. */
function codeOf(file, only, seen = new Set()) {
  const text = readFileSync(file, 'utf8');
  const blocks = text.split(/\n(?=(?:\/\*\*[^\n]*\*\/\n)?(?:export |const |function ))/);
  const named = (name) => blocks.find((block) => new RegExp(`(?:const|function) ${name}\\b`).test(block));
  const own = only ? [] : [text];
  const queue = [...(only ?? [])];
  while (queue.length) {
    const name = queue.pop();
    const key = `${file}#${name}`;
    const block = named(name);
    if (!block || seen.has(key)) continue;
    seen.add(key);
    own.push(block);
    for (const other of blocks) {
      const its = /(?:const|function) (\w+)/.exec(other)?.[1];
      if (its && new RegExp(`\\b${its}\\b`).test(block)) queue.push(its);
    }
  }
  const code = own.join('\n');
  const parts = [code];
  for (const [, names, from] of text.matchAll(/import \{([^}]*)\} from '(\.[^']+)'/g)) {
    const path = real(resolve(dirname(file), from));
    // Another component in it has a guide of its own.
    if (!path?.includes('/internal/')) continue;
    const used = names
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name && !name.startsWith('type '))
      .map((name) => name.split(' as ').at(-1))
      .filter((name) => new RegExp(`\\b${name}\\b`).test(code.replace(/import \{[^}]*\} from[^\n]*/g, '')));
    if (used.length) parts.push(codeOf(path, used, seen));
  }
  for (const [, from] of text.matchAll(/import \* as look from '(\.[^']+)'/g))
    parts.push(
      codeOf(
        real(resolve(dirname(file), from)),
        [...code.matchAll(/\blook\.(\w+)/g)].map(([, name]) => name),
        seen,
      ),
    );
  return parts.join('\n');
}

const theme = '@import "@brishstack/css"; @theme { --radius-row: 1px; --radius-panel: 1px; }';
export function readLook(name) {
  const file = real(`${src}/${name}/index.js`);
  // Not the names in comments.
  const code = codeOf(file)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
  const { css, classes } = compile(theme, { candidates: scanText(code) });
  // `label` and `card` are also words of the code. These two groups are the ones that we use.
  const base = [...css.matchAll(/^ {2}\.(?:btn|badge)[^{]*\{[^}]*\}/gm)].join('\n');
  const rules = base + css.slice(css.indexOf('@layer bs.utilities'));
  const values = [
    ...new Set(
      [...rules.matchAll(/var\((--(?:color|radius|btn)-[\w-]+|--ui-control[\w-]*)/g)].map(([, value]) => value),
    ),
  ]
    .filter((value) => !/-(?:black|white)$/.test(value))
    .sort();
  const states = [
    ...new Set(
      classes.flatMap((each) => /^((?:data|aria)-(?:\[(?!placement)[^\]]+\]|[a-z-]+)):/.exec(each)?.[1] ?? []),
    ),
  ].sort();
  return { values, states };
}
