#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { createTheme, decodeTheme, encodeTheme, type ThemeOptions } from '../theme/index.js';
import { fromShadcn } from './shadcn.js';

export interface Context {
  cwd: string;
  print: (text: string) => void;
  /** A yes or no question. */
  ask: (question: string) => Promise<boolean>;
}

const usage = `bsui, the commands of @brishstack/ui

  bsui init [--preset <code>] [--css <file>]   add the theme to this project
  bsui apply <code> [--css <file>]             change the theme
  bsui import <file> [--css <file>]            use a shadcn theme, from its stylesheet
  bsui add <names> [--to <folder>] [--yes]     copy components into this project, to change them`;

const MARKED = /\/\* bsui theme [\w-]+: start \*\/[\s\S]*?\/\* bsui theme: end \*\//;
const fail = (message: string): never => {
  throw new Error(message);
};
const save = (file: string, text: string) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};

/** Whether files in this folder find the package, here or in a folder above. */
function isInstalled(folder: string, name: string): boolean {
  if (existsSync(join(folder, 'node_modules', name))) return true;
  const above = dirname(folder);
  return above !== folder && isInstalled(above, name);
}

/** The project's stylesheets that match. */
function stylesheets(cwd: string, test: RegExp): string[] {
  const skip = /^(\..*|node_modules|dist|build|coverage)$/;
  const walk = (folder: string): string[] =>
    readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) return skip.test(entry.name) ? [] : walk(path);
      return entry.isFile() && entry.name.endsWith('.css') && test.test(readFileSync(path, 'utf8')) ? [path] : [];
    });
  return walk(cwd);
}

/** The one stylesheet that is meant; `undefined` when there is none. */
function choose({ cwd }: Context, css: string | undefined, test: RegExp): string | undefined {
  if (css) return resolve(cwd, css);
  const found = stylesheets(cwd, test);
  if (found.length > 1)
    fail(`Which stylesheet? Add --css and one of:\n${found.map((file) => `  ${relative(cwd, file)}`).join('\n')}`);
  return found[0];
}

const block = (options: ThemeOptions, css: string) =>
  `/* bsui theme ${encodeTheme(options)}: start */\n${css}/* bsui theme: end */`;

function init(context: Context, css: string | undefined, preset: string | undefined): void {
  const { cwd, print } = context;
  if (!existsSync(join(cwd, 'package.json')))
    fail('There is no package.json here. Run this in the folder of your project.');
  const options = preset === undefined ? {} : decodeTheme(preset);
  const [old] = stylesheets(cwd, MARKED);
  if (old) fail(`This project has a theme, in ${relative(cwd, old)}. To change it: bsui apply <code>`);

  const app =
    choose(context, css, /@import\s+(url\()?["']@brishstack\/css["']/) ??
    join(cwd, existsSync(join(cwd, 'src')) ? 'src/app.css' : 'app.css');
  const file = join(dirname(app), 'ui-theme.css');
  if (existsSync(file)) fail(`${relative(cwd, file)} is there already, and is not from bsui. Nothing was changed.`);

  const made = !existsSync(app);
  const text = made ? '' : readFileSync(app, 'utf8');
  // Comments are blanked, at the same length. A quoted address may have a `;` in it.
  const code = text.replace(/\/\*[\s\S]*?\*\//g, (comment) => ' '.repeat(comment.length));
  const imports = [...code.matchAll(/@import\s+(?:url\([^)]*\)|"[^"]*"|'[^']*')[^;]*;/g)];
  const last = imports.at(-1) ?? /^\s*@charset[^;]*;/.exec(code);
  const at = last ? last.index + last[0].length : 0;
  const missing = ['@brishstack/css', '@brishstack/ui/theme.css', './ui-theme.css']
    .filter((name) => !imports.some(([line]) => line.includes(`"${name}"`) || line.includes(`'${name}'`)))
    .map((name) => `@import "${name}";`)
    .join('\n');
  const { css: theme } = createTheme(options);
  save(app, `${text.slice(0, at)}${at ? '\n' : ''}${missing}${at ? '' : '\n'}${text.slice(at)}`);
  save(
    file,
    `/* The theme of this project. \`npx bsui apply <code>\` replaces what is between the marks. */\n${block(options, theme)}\n`,
  );
  print(`${made ? 'Made' : 'Changed'} ${relative(cwd, app)}`);
  print(`Made ${relative(cwd, file)}`);
  if (made) print(`Load ${relative(cwd, app)} in your page.`);
  const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'));
  // What the stylesheet imports. With npm, `ui` brings `css` along; with pnpm, a project has to name it.
  const absent = ['@brishstack/ui', '@brishstack/css'].filter(
    (name) => !pkg.dependencies?.[name] && !pkg.devDependencies?.[name] && !isInstalled(cwd, name),
  );
  if (absent.length) print(`Still to install:\n  npm install ${absent.join(' ')}`);
}

/** Writes a theme over the one in the project. */
function apply(context: Context, css: string | undefined, options: ThemeOptions): void {
  const { cwd, print } = context;
  const theme = createTheme(options);
  const file = choose(context, css, MARKED);
  const text = file && existsSync(file) ? readFileSync(file, 'utf8') : '';
  if (!file || !MARKED.test(text)) throw new Error('There is no theme from bsui here yet. First: bsui init');
  save(
    file,
    text.replace(MARKED, () => block(options, theme.css)),
  );
  print(`Changed ${relative(cwd, file)}`);
  for (const { message } of theme.changes) print(`Moved: ${message}`);
  for (const { message } of theme.warnings) print(`Hard to read: ${message}`);
}

async function add({ cwd, print, ask }: Context, names: string[], to: string | undefined, yes: boolean) {
  const source = fileURLToPath(new URL('../../src/', import.meta.url));
  const library = 'libraries/brishstack';
  const known = readdirSync(join(source, library)).filter(
    (name) => name !== 'theme-scope' && existsSync(join(source, library, name, 'index.tsx')),
  );
  const wanted = names.map((name) => name.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase());
  const unknown = wanted.filter((name) => !known.includes(name));
  if (unknown.length || !wanted.length)
    fail(`${unknown.length ? `There is no ${unknown.join(', ')}. ` : ''}Choose from:\n  ${known.join(', ')}`);

  const target = resolve(cwd, to ?? (existsSync(join(cwd, 'src')) ? 'src/components/ui' : 'components/ui'));
  const files = new Map<string, string>();
  /** A project has one library, so there `button/index.tsx` and `button/look.ts` are together. */
  const place = (path: string) => path.replace(/^(?:libraries\/brishstack|components)\//, '');
  const take = (path: string) => {
    if (files.has(place(path))) return;
    const helpers: string[] = [];
    const text = readFileSync(join(source, path), 'utf8').replace(/from '(\.[^']+)\.js'/g, (_, from) => {
      const helper = join(dirname(path), from);
      const to = place(helper);
      const [, other = ''] = /^([\w-]+)\/index$/.exec(to) ?? [];
      // Another component stays in the package, unless it is in this folder too.
      if (other && !wanted.includes(other) && !existsSync(join(target, other, 'index.tsx')))
        return `from '@brishstack/ui/${other}'`;
      if (!other) helpers.push(existsSync(join(source, `${helper}.tsx`)) ? `${helper}.tsx` : `${helper}.ts`);
      const near = relative(dirname(place(path)), to);
      return `from '${near.startsWith('.') ? near : `./${near}`}.js'`;
    });
    files.set(place(path), text);
    for (const helper of helpers) take(helper);
  };
  for (const name of wanted) take(`${library}/${name}/index.tsx`);

  const kept: string[] = [];
  for (const [path, text] of files) {
    const file = join(target, path);
    const name = relative(cwd, file);
    const old = existsSync(file) ? readFileSync(file, 'utf8') : undefined;
    if (old === text) continue;
    if (old !== undefined && !yes && !(await ask(`${name} is different from ours. Replace it?`))) {
      kept.push(name);
      continue;
    }
    save(file, text);
    print(`${old === undefined ? 'Made' : 'Replaced'} ${name}`);
  }
  if (kept.length) print(`Kept yours: ${kept.join(', ')}. To replace: --yes`);
}

/** Runs one command, and gives its exit code. */
export async function run(argv: string[], context: Context): Promise<number> {
  const [command, ...args] = argv;
  const string = { type: 'string' } as const;
  try {
    if (command === undefined || command === '--help' || command === '-h') {
      context.print(usage);
    } else if (command === 'init') {
      const { values } = parseArgs({ args, options: { preset: string, css: string } });
      init(context, values.css, values.preset);
    } else if (command === 'apply' || command === 'import') {
      const { values, positionals } = parseArgs({ args, options: { css: string }, allowPositionals: true });
      const [what] = positionals;
      if (what === undefined || positionals.length > 1) return fail(usage);
      if (command === 'apply') apply(context, values.css, decodeTheme(what));
      else {
        const file = resolve(context.cwd, what);
        if (!existsSync(file)) fail(`There is no file ${what}.`);
        const { options, skipped } = fromShadcn(readFileSync(file, 'utf8'));
        apply(context, values.css, options);
        if (skipped.length) context.print(`Not used here: ${skipped.join(', ')}`);
      }
    } else if (command === 'add') {
      const { values, positionals } = parseArgs({
        args,
        options: { to: string, yes: { type: 'boolean', short: 'y' } },
        allowPositionals: true,
      });
      await add(context, positionals, values.to, Boolean(values.yes));
    } else fail(`There is no command "${command}".\n\n${usage}`);
    return 0;
  } catch (error) {
    context.print((error as Error).message.replace(/^@brishstack\/ui: /, ''));
    return 1;
  }
}

/** Programmatic entry point for `@brishstack/cli` forwarding. */
export async function runCli(
  argv: string[],
  options: { cwd?: string; print?: (text: string) => void; ask?: (question: string) => Promise<boolean> } = {},
): Promise<number> {
  return run(argv, {
    cwd: options.cwd ?? process.cwd(),
    print: options.print ?? ((text) => console.log(text)),
    ask: options.ask ?? (async () => false),
  });
}

/* v8 ignore start */
// npm runs the command through a link named `bsui`, so compare the file it leads to.
const script = process.argv[1];
if (script && existsSync(script) && realpathSync(script) === realpathSync(fileURLToPath(import.meta.url))) {
  process.exitCode = await run(process.argv.slice(2), {
    cwd: process.cwd(),
    print: (text) => console.log(text),
    async ask(question) {
      // With nobody to answer, what is there stays.
      if (!process.stdin.isTTY) return false;
      const lines = createInterface({ input: process.stdin, output: process.stdout });
      const answer = await lines.question(`${question} (y/N) `);
      lines.close();
      return /^y(es)?$/i.test(answer.trim());
    },
  });
}
/* v8 ignore stop */
