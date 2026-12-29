import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { run } from '../src/cli/index.js';
import { fromShadcn } from '../src/cli/shadcn.js';
import { contrast, createTheme, decodeTheme, encodeTheme } from '../src/theme/index.js';

let cwd: string;
const write = (path: string, text: string) => {
  mkdirSync(dirname(join(cwd, path)), { recursive: true });
  writeFileSync(join(cwd, path), text);
};
const read = (path: string) => readFileSync(join(cwd, path), 'utf8');
const bsui = async (line: string, ask = async (_: string) => false) => {
  let out = '';
  const exitCode = await run(line.split(' ').filter(Boolean), { cwd, ask, print: (text) => (out += `${text}\n`) });
  return { exitCode, out };
};
beforeEach(() => {
  cwd = mkdtempSync(join(tmpdir(), 'bsui-'));
  write('package.json', '{ "dependencies": { "@brishstack/ui": "*", "@brishstack/css": "*" } }');
});
afterEach(() => rmSync(cwd, { recursive: true, force: true }));

describe('help and mistakes', () => {
  it('says what it can do', async () => {
    expect((await bsui('')).out).toContain('bsui add');
    expect((await bsui('--help')).exitCode).toBe(0);
  });
  it('fails on an unknown command or option, and touches nothing', async () => {
    expect((await bsui('nope')).exitCode).toBe(1);
    expect((await bsui('init --nope')).exitCode).toBe(1);
    expect(readdirSync(cwd)).toEqual(['package.json']);
  });
});

describe('init', () => {
  it('makes a stylesheet and a theme when there is none', async () => {
    const { exitCode, out } = await bsui('init');
    expect(exitCode).toBe(0);
    expect(read('app.css')).toBe(
      '@import "@brishstack/css";\n@import "@brishstack/ui/theme.css";\n@import "./ui-theme.css";\n',
    );
    expect(read('ui-theme.css')).toContain(createTheme().css);
    expect(out).not.toContain('npm install');
  });
  it('names only what its stylesheet needs and the project cannot find', async () => {
    write('package.json', '{ "dependencies": { "@brishstack/ui": "*" } }');
    write('app/package.json', '{}');
    const init = async () => {
      rmSync(join(cwd, 'app/app.css'), { force: true });
      rmSync(join(cwd, 'app/ui-theme.css'), { force: true });
      let out = '';
      await run(['init'], { cwd: join(cwd, 'app'), ask: async () => false, print: (text) => (out += `${text}\n`) });
      return out;
    };
    expect(await init()).toContain('npm install @brishstack/ui @brishstack/css\n');
    // npm puts what ui brings along beside it, also in a folder above.
    write('app/node_modules/@brishstack/ui/package.json', '{}');
    expect(await init()).toContain('npm install @brishstack/css\n');
    write('node_modules/@brishstack/css/package.json', '{}');
    expect(await init()).not.toContain('npm install');
  });
  it("adds its imports after the app's last one, and keeps the rest", async () => {
    const fonts = '@import url("https://fonts.example/css2?family=A:wght@400;700&display=swap");';
    write('src/main.css', `/* @import "old"; */\n${fonts}\n@import '@brishstack/css';\n\n@theme { --x: 1; }\n`);
    await bsui('init');
    expect(read('src/main.css')).toBe(
      `/* @import "old"; */\n${fonts}\n@import '@brishstack/css';\n@import "@brishstack/ui/theme.css";\n@import "./ui-theme.css";\n\n@theme { --x: 1; }\n`,
    );
    expect(existsSync(join(cwd, 'src/ui-theme.css'))).toBe(true);
  });
  it('puts all imports first in a stylesheet without any', async () => {
    write('a.css', '@charset "utf-8";\nbody { margin: 0; }\n');
    await bsui('init --css a.css');
    expect(read('a.css')).toMatch(/^@charset "utf-8";\n@import "@brishstack\/css";\n[\s\S]*ui-theme.css";\nbody/);
  });
  it('takes a theme code', async () => {
    const code = encodeTheme({ color: 'jade' });
    await bsui(`init --preset ${code}`);
    expect(read('ui-theme.css')).toContain(createTheme({ color: 'jade' }).css);
    expect(read('ui-theme.css')).toContain(code);
  });
  it('changes nothing for a bad code, outside a project, or when it cannot choose', async () => {
    expect((await bsui('init --preset 1zzz')).exitCode).toBe(1);
    expect(readdirSync(cwd)).toEqual(['package.json']);
    write('a.css', '@import "@brishstack/css";');
    write('b.css', '@import "@brishstack/css";');
    const both = await bsui('init');
    expect(both.exitCode).toBe(1);
    expect(both.out).toMatch(/--css[\s\S]*a\.css[\s\S]*b\.css/);
    rmSync(join(cwd, 'package.json'));
    expect((await bsui('init')).out).toContain('package.json');
  });
  it('never replaces a theme that is there', async () => {
    await bsui(`init --preset ${encodeTheme({ color: 'jade' })}`);
    const before = [read('app.css'), read('ui-theme.css')];
    const again = await bsui(`init --preset ${encodeTheme({})}`);
    expect(again.exitCode).toBe(1);
    expect(again.out).toContain('bsui apply');
    expect([read('app.css'), read('ui-theme.css')]).toEqual(before);
    rmSync(join(cwd, 'app.css'));
    write('app.css', '@import "@brishstack/css";');
    write('ui-theme.css', 'mine');
    expect((await bsui('init')).exitCode).toBe(1);
    expect(read('ui-theme.css')).toBe('mine');
  });
});

describe('apply', () => {
  it('replaces the theme, and keeps what is around it', async () => {
    await bsui('init');
    write('ui-theme.css', `${read('ui-theme.css')}\n.mine { color: red; }\n`);
    const { exitCode } = await bsui(`apply ${encodeTheme({ color: 'iris', font: "'$& Sans'" })}`);
    expect(exitCode).toBe(0);
    const css = read('ui-theme.css');
    expect(css).toContain(createTheme({ color: 'iris', font: "'$& Sans'" }).css);
    expect(css).toContain('.mine { color: red; }');
    expect(css.match(/@theme dark/g)?.length).toBe(1);
  });
  it('says what is hard to read', async () => {
    await bsui('init');
    const { out } = await bsui(`apply ${encodeTheme({ values: { light: { ink: '#ccc' } } })}`);
    expect(out).toContain('Hard to read: light: ink on canvas is 1.6:1 and needs 4.5:1. Try oklch(');
  });
  it('takes the status colours, and says which were moved', async () => {
    await bsui('init');
    const options = { status: { danger: 'lotus', warning: '#ffeb3b' } };
    const { out } = await bsui(`apply ${encodeTheme(options)}`);
    expect(read('ui-theme.css')).toContain(createTheme(options).css);
    expect(out).toContain('Moved: light warning: #ffeb3b became oklch(');
  });
  it('takes a theme in pixels', async () => {
    await bsui('init');
    await bsui(`apply ${encodeTheme({ unit: 'px' })}`);
    expect(read('ui-theme.css')).toContain('--ui-control: 38px;');
  });
  it('keeps the unit and the measures of each part, in the theme and in its code', async () => {
    const options = { unit: 'em', panelRadius: 4, rowRadius: 0, smallSize: 28, largeSize: 52.5 } as const;
    await bsui(`init --preset ${encodeTheme(options)}`);
    const made = read('ui-theme.css');
    expect(made).toContain(createTheme(options).css);
    const code = /bsui theme ([\w-]+): start/.exec(made)?.[1] as string;
    expect(decodeTheme(code)).toEqual(options);
    await bsui(`apply ${encodeTheme({})}`);
    expect(read('ui-theme.css')).toContain(createTheme().css);
    await bsui(`apply ${code}`);
    expect(read('ui-theme.css')).toBe(made);
  });
  it('needs a theme file and a good code', async () => {
    expect((await bsui(`apply ${encodeTheme({})}`)).out).toContain('bsui init');
    await bsui('init');
    const before = read('ui-theme.css');
    expect((await bsui('apply 1zz')).exitCode).toBe(1);
    expect((await bsui('apply')).exitCode).toBe(1);
    expect(read('ui-theme.css')).toBe(before);
  });
});

describe('add', () => {
  it('copies a component and its helpers; other components stay in the package', async () => {
    const { exitCode } = await bsui('add ConfirmDialog');
    expect(exitCode).toBe(0);
    const text = read('components/ui/confirm-dialog/index.tsx');
    expect(text).toContain("from '@brishstack/ui/button'");
    expect(text).not.toMatch(/from '\.\.\/(?!internal)/);
    await bsui('add date-picker --to lib');
    const internal = readdirSync(join(cwd, 'lib/internal'));
    // Those that its helpers need, too.
    expect(internal).toEqual(expect.arrayContaining(['date-picker.tsx', 'month.tsx', 'segmented.ts', 'pointing.ts']));
    expect(internal).not.toContain('menu.tsx');
    expect(read('lib/internal/date-picker.tsx')).toContain("from '@brishstack/ui/theme-scope'");
  });
  it('links components that are copied together, or were there before', async () => {
    mkdirSync(join(cwd, 'src'));
    await bsui('add button');
    await bsui('add icon-button spinner');
    expect(read('src/components/ui/icon-button/index.tsx')).toContain("from '../button/index.js'");
  });
  it('asks before it replaces something that was changed, and not otherwise', async () => {
    await bsui('add kbd');
    const ask = vi.fn(async () => false);
    await bsui('add kbd', ask);
    expect(ask).not.toHaveBeenCalled();
    write('components/ui/kbd/index.tsx', 'mine');
    const { out } = await bsui('add kbd', ask);
    expect(ask).toHaveBeenCalledOnce();
    expect(read('components/ui/kbd/index.tsx')).toBe('mine');
    expect(out).toContain('--yes');
    await bsui('add kbd', async () => true);
    expect(read('components/ui/kbd/index.tsx')).not.toBe('mine');
    write('components/ui/kbd/index.tsx', 'mine');
    await bsui('add kbd --yes', ask);
    expect(read('components/ui/kbd/index.tsx')).not.toBe('mine');
    expect(ask).toHaveBeenCalledOnce();
  });
  it.each(['nope', '../theme', 'internal', 'theme-scope', 'cli', 'button nope', ''])('refuses "%s"', async (names) => {
    const { exitCode, out } = await bsui(`add ${names}`);
    expect(exitCode).toBe(1);
    expect(out).toContain('accordion');
    expect(readdirSync(cwd)).toEqual(['package.json']);
  });
});

const SHADCN = `
@import "tailwindcss";
@theme inline { --color-primary: var(--primary); --font-sans: var(--font-geist); }
:root {
  --radius: 0.625rem; --background: oklch(1 0 0); --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0); --primary: oklch(0.55 0.2 260); --primary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.97 0 0); --muted-foreground: oklch(0.5 0 0); --border: oklch(0.922 0 0);
  --input: oklch(0.922 0.01 260); --ring: var(--primary); --destructive: oklch(0.55 0.22 27);
  --chart-1: red; --accent: #eee;
}
.dark {
  --background: oklch(0.145 0 0); --foreground: oklch(0.985 0 0); --card: oklch(0.205 0 0);
  --primary: oklch(0.75 0.12 260); --primary-foreground: oklch(0.2 0 0); --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0); --border: oklch(1 0 0 / 10%); --input: oklch(1 0 0 / 15%);
}`;
describe('import', () => {
  it('turns their names into ours', () => {
    const { options, skipped } = fromShadcn(SHADCN);
    expect(options.radius).toBe(10);
    expect(options.font).toBeUndefined();
    expect(options.values?.light).toMatchObject({
      canvas: 'oklch(1 0 0)',
      ink: 'oklch(0.145 0 0)',
      primary: 'oklch(0.55 0.2 260)',
      ring: 'oklch(0.55 0.2 260)',
      'on-primary': 'oklch(0.985 0 0)',
      quiet: 'oklch(0.5 0 0)',
    });
    expect(options.values?.dark).toMatchObject({ surface: 'oklch(0.205 0 0)', line: 'oklch(1 0 0 / 10%)' });
    expect(skipped).toEqual(expect.arrayContaining(['chart-1', 'accent']));
    expect(skipped).not.toContain('input');
  });
  it('works out what they do not have, so that it can be read', () => {
    const { options } = fromShadcn(SHADCN);
    const { light, dark, warnings } = createTheme(options);
    expect(warnings).toEqual([]);
    for (const mode of [light, dark]) {
      expect(contrast(mode.edge, mode.surface)).toBeGreaterThanOrEqual(3);
      expect(contrast(mode['primary-text'], mode.soft)).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('chooses a readable text for a main colour that comes without one', () => {
    const text = (primary: string) =>
      fromShadcn(`:root { --primary: ${primary} }`).options.values?.light?.['on-primary'];
    expect(text('#ffe066')).toBe('oklch(14% 0 0)');
    expect(text('#7c2d92')).toBe('#fff');
  });
  it('reads the older format, in a layer', () => {
    const { options } = fromShadcn(
      '@layer base { :root { --background: 0 0% 100%; --primary: 221.2 83.2% 53.3%; --radius: 8px; --font-sans: Inter, sans-serif } }',
    );
    expect(options.values?.light).toMatchObject({ canvas: '#ffffff', surface: '#ffffff', primary: '#2563eb' });
    expect(options).toMatchObject({ radius: 8, font: 'Inter, sans-serif' });
    expect(options.values?.dark).toBeUndefined();
  });
  it('writes it into the project, and gives its code', async () => {
    await bsui('init');
    write('theirs.css', SHADCN);
    const { exitCode, out } = await bsui('import theirs.css');
    expect(exitCode).toBe(0);
    expect(read('ui-theme.css')).toContain('--color-primary: oklch(0.55 0.2 260);');
    expect(out).toContain('chart-1');
    expect(read('ui-theme.css')).toContain(encodeTheme(fromShadcn(SHADCN).options));
  });
  it('refuses a file with no theme in it, a missing one, and one with a trick in it', async () => {
    await bsui('init');
    const before = read('ui-theme.css');
    write('x.css', 'body { color: red; }');
    write('y.css', ':root { --background: red\\3b x; --primary: #123456 }');
    for (const file of ['x.css', 'y.css', 'z.css']) expect((await bsui(`import ${file}`)).exitCode, file).toBe(1);
    expect(read('ui-theme.css')).toBe(before);
  });
});
