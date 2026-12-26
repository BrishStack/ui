// Copies the fonts of `google-fonts.ts` into public/fonts: the files, their licences, and a stylesheet for each, which
// the page loads once a font is chosen. `names.css` has, for the menu, one small file for each font with only the
// letters of its name.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';
import { googleFonts, idOf } from './google-fonts.ts';

const packages = fileURLToPath(new URL('../node_modules', import.meta.url));
const to = fileURLToPath(new URL('public/fonts', import.meta.url));
const scripts = ['latin', 'latin-ext', 'bengali', 'arabic'];

rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });
let files = 0;
const names = [];
for (const [name, , , listed] of googleFonts) {
  const id = idOf(name);
  const variable = listed.includes('..');
  const folder = join(packages, variable ? '@fontsource-variable' : '@fontsource', id);
  const sheets = variable ? ['index.css'] : ['400.css', '600.css', '700.css'];
  const css = sheets
    .map((sheet) => join(folder, sheet))
    .filter(existsSync)
    .map((sheet) => readFileSync(sheet, 'utf8'));
  const weights = new Set();
  const whole = [];
  let latin;
  for (const [rule] of css.join('\n').matchAll(/@font-face\s*{[^}]+}/g)) {
    const file = /files\/([\w-]+\.woff2)/.exec(rule)?.[1];
    const script = file && /^-(.+)-(?:wght|\d+)-normal\.woff2$/.exec(file.slice(id.length))?.[1];
    if (!scripts.includes(script)) continue;
    if (script === 'latin') latin ??= join(folder, 'files', file);
    weights.add(/font-weight: (\d+)/.exec(rule)[1]);
    copyFileSync(join(folder, 'files', file), join(to, file));
    whole.push(
      rule
        .replace(/font-family: '.+?'/, `font-family: '${name}'`)
        .replace(/src: [^;]+;/, `src: url(${file}) format('woff2');`),
    );
  }
  const found = variable ? '400..700' : [...weights].join(';');
  if (!latin || found !== listed)
    throw new Error(`${name}: the package has ${found || 'nothing'}, the list ${listed}.`);
  writeFileSync(join(to, `${id}.css`), `${whole.join('\n')}\n`);
  files += whole.length;
  copyFileSync(join(folder, 'LICENSE'), join(to, `${id}.LICENSE.txt`));

  const variationAxes = variable ? { wght: 400 } : undefined;
  const small = await subsetFont(readFileSync(latin), name, { targetFormat: 'woff2', variationAxes });
  writeFileSync(join(to, `${id}.name.woff2`), small);
  names.push(
    `@font-face {\n  font-family: '${name} name';\n  font-display: swap;\n  src: url(${id}.name.woff2) format('woff2');\n}`,
  );
}
writeFileSync(join(to, 'names.css'), `${names.join('\n')}\n`);
console.log(`${googleFonts.length} families, ${files} files`);
