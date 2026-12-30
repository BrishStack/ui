import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { compile, scanText } from '@brishstack/css';
import { expect, it } from 'vitest';

// How a component looks is the same in every library, so it is kept apart from what draws it: in `src/components`.
const src = join(import.meta.dirname, '../src');
const read = (file: string) => readFileSync(join(src, file), 'utf8');
const looks = globSync(['components/*/look.ts', 'internal/*.ts'], { cwd: src }).sort();

it('a look needs no library', () => {
  const seen = new Set<string>();
  const foreign: string[] = [];
  const follow = (file: string) => {
    if (seen.has(file)) return;
    seen.add(file);
    for (const [, from] of read(file).matchAll(/from '([^']+)'/g)) {
      if (from?.startsWith('.')) follow(join(file, '..', from.replace(/\.js$/, '.ts')));
      else if (from !== '@brishstack/css/merge') foreign.push(`${file}: ${from}`);
    }
  };
  looks.forEach(follow);
  expect(looks.length).toBeGreaterThan(75);
  expect(foreign).toEqual([]);
});

it('what draws a component has no classes in it', () => {
  const theme = '@import "@brishstack/css"; @theme { --radius-row: 1px; --radius-panel: 1px; }';
  const found = globSync('**/*.tsx', { cwd: src }).flatMap((file) => {
    const code = read(file).replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$|^import .*$/gm, '');
    const texts = [...code.matchAll(/'[^'\n]*'|"[^"\n]*"|`[^`]*`/g)].map(([text]) => text.slice(1, -1));
    const { classes } = compile(theme, { candidates: scanText(texts.filter((text) => /[-:]/.test(text)).join('\n')) });
    return [...classes, ...(code.match(/class="[^"]+"/g) ?? [])].map((name) => `${file}: ${name}`);
  });
  // The timing of an animation has the same name as a class.
  expect(found.filter((name) => name !== 'libraries/brishstack/toast/index.tsx: ease-out')).toEqual([]);
});
