import { readFileSync } from 'node:fs';
import { compile } from '@brishstack/css';
import { describe, expect, it } from 'vitest';
import {
  contrast,
  createTheme,
  greyNames,
  mainNames,
  type ThemeOptions,
  type ThemeValues,
} from '../src/theme/index.js';

const PAIRS: [keyof ThemeValues, keyof ThemeValues, number][] = [
  ['ink', 'canvas', 4.5],
  ['ink', 'surface', 4.5],
  ['ink', 'soft', 4.5],
  ['quiet', 'canvas', 4.5],
  ['quiet', 'surface', 4.5],
  ['quiet', 'soft', 4.5],
  ['edge', 'surface', 3],
  ['on-primary', 'primary', 4.5],
  ['primary', 'surface', 3],
  ['primary-text', 'surface', 4.5],
  ['primary-text', 'soft', 4.5],
  ...(['danger', 'success', 'warning', 'info'] as const).flatMap(
    (s): [keyof ThemeValues, keyof ThemeValues, number][] => [
      [`on-${s}`, s, 4.5],
      [`${s}-text`, `${s}-soft`, 4.5],
      [`${s}-text`, 'surface', 4.5],
      [`${s}-text`, 'soft', 4.5],
    ],
  ),
  // A soft button on hover, and the grip of a Splitter.
  ['ink', 'line', 4.5],
  ['quiet', 'line', 3],
];
const failures = (theme: ReturnType<typeof createTheme>) =>
  (['light', 'dark'] as const).flatMap((mode) =>
    PAIRS.filter(([a, b, min]) => contrast(theme[mode][a], theme[mode][b]) < min).map(
      ([a, b]) => `${mode} ${a} on ${b}: ${contrast(theme[mode][a], theme[mode][b]).toFixed(2)}`,
    ),
  );

describe('contrast()', () => {
  it('matches the known values', () => {
    expect(contrast('#fff', '#000')).toBeCloseTo(21, 5);
    expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
    expect(contrast('oklch(100% 0 0)', 'oklch(0% 0 0)')).toBeCloseTo(21, 1);
  });
});

describe('createTheme()', () => {
  it('is black and white by default', () => {
    const theme = createTheme();
    expect(theme.light.primary).toBe('oklch(14% 0 0)');
    expect(theme.light['on-primary']).toBe('#fff');
    expect(theme.dark.primary).toBe('oklch(97% 0 0)');
    expect(theme.changes).toEqual([]);
    expect(theme.warnings).toEqual([]);
  });

  it.each(['black', ...mainNames])('is readable with %s and every grey, and changes nothing', (color) => {
    for (const grey of greyNames) {
      const theme = createTheme({ color, grey });
      expect(failures(theme)).toEqual([]);
      expect(theme.changes).toEqual([]);
      expect(theme.warnings).toEqual([]);
    }
  });

  // Bright yellow, near white, near black, pure hues, mid grey: colours that fail as they are.
  it.each(['#ffeb3b', '#fefefe', '#010101', '#00ff00', '#0000ff', '#ff0000', '#808080', '#f0f', 'oklch(85% 0.2 110)'])(
    'makes the brand colour %s readable',
    (color) => {
      expect(failures(createTheme({ color }))).toEqual([]);
    },
  );

  it('keeps a readable brand colour as it is, and says when it moved one', () => {
    const kept = createTheme({ color: '#1d4ed8' });
    expect(kept.light.primary).toBe('#1d4ed8');
    expect(kept.changes.some((c) => c.mode === 'light' && c.role === 'primary')).toBe(false);
    const moved = createTheme({ color: '#ffeb3b' });
    expect(moved.light.primary).not.toBe('#ffeb3b');
    const to = moved.light.primary;
    expect(moved.changes[0]).toEqual({
      message: `light primary: #ffeb3b became ${to}, to stand out and keep its text readable`,
      mode: 'light',
      role: 'primary',
      from: '#ffeb3b',
      to,
    });
  });

  it('keeps a value set by hand, and warns with a fix when it is hard to read', () => {
    const theme = createTheme({ values: { light: { quiet: '#bbbbbb' }, dark: { canvas: '#101010' } } });
    expect(theme.light.quiet).toBe('#bbbbbb');
    expect(theme.dark.canvas).toBe('#101010');
    expect(theme.warnings).toHaveLength(3);
    const warning = theme.warnings.find((w) => w.on === 'surface');
    const fix = warning?.fix as string;
    expect(warning).toEqual({
      message: `light: quiet on surface is 1.9:1 and needs 4.5:1. Try ${fix}.`,
      mode: 'light',
      role: 'quiet',
      on: 'surface',
      ratio: 1.9,
      needs: 4.5,
      fix,
    });
    expect(contrast(fix, theme.light.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it('says when a value cannot be checked, with no ratio and no fix', () => {
    const { warnings } = createTheme({ values: { dark: { 'on-danger': 'red' } } });
    expect(warnings).toEqual([
      {
        message: 'dark: on-danger on danger could not be checked. Use a hex or oklch() colour to have it checked.',
        mode: 'dark',
        role: 'on-danger',
        on: 'danger',
        needs: 4.5,
      },
    ]);
  });

  it.each(mainNames)('makes every status readable in %s, and moves nothing', (name) => {
    const status = { danger: name, success: name, warning: name, info: name };
    for (const grey of greyNames) {
      const theme = createTheme({ status, grey });
      expect(failures(theme)).toEqual([]);
      expect(theme.changes).toEqual([]);
    }
    expect(createTheme({ status }).light.info).toBe(createTheme({ color: name }).light.primary);
  });

  it.each(['#ffeb3b', '#fefefe', '#010101', '#00ff00', '#0000ff', '#808080', '#c98a00', 'oklch(85% 0.2 110)'])(
    'makes %s readable as a status, with a soft fill of its own',
    (color) => {
      for (const grey of greyNames) {
        const theme = createTheme({ status: { warning: color }, grey });
        expect(failures(theme)).toEqual([]);
        for (const { mode, role, from, to } of theme.changes) {
          expect(from).toBe(color);
          expect(theme[mode][role]).toBe(to);
        }
        expect(theme.light['warning-soft']).toMatch(/^oklch\(95% /);
        expect(theme.dark['warning-soft']).toMatch(/^oklch\(22% /);
        // The rest stays as it was.
        expect(theme.light.danger).toBe(createTheme().light.danger);
      }
    },
  );

  it('says when it moved a status', () => {
    const { changes, light } = createTheme({ status: { warning: '#ffeb3b' } });
    expect(changes.map((c) => `${c.mode} ${c.role}`)).toEqual(['light warning', 'light warning-text']);
    expect(changes[0]?.message).toBe(
      `light warning: #ffeb3b became ${light.warning}, to stand out and keep its text readable`,
    );
  });

  it('takes a status that is left out, or its own name, as the default', () => {
    const { css } = createTheme();
    expect(createTheme({ status: {} }).css).toBe(css);
    expect(createTheme({ status: { danger: undefined, info: 'cobalt' } }).css).toBe(css);
  });

  it('writes light, dark, and system dark, with the same dark values', () => {
    const { css } = createTheme({ color: 'lagoon', radius: 4 });
    const blocks = [...css.matchAll(/@theme ?([^{]*?) ?\{([^}]*)\}/g)].map((m) => [m[1], m[2]]);
    expect(blocks.map(([head]) => head)).toEqual(['', 'dark', '(prefers-color-scheme: dark)']);
    expect(blocks[1]?.[1]).toBe(blocks[2]?.[1]);
    expect(css).toContain('--radius-control: 0.25rem');
  });

  it('never lets the corner be rounder than the control', () => {
    expect(createTheme({ radius: 0 }).css).toContain('--radius-corner: 0rem');
    expect(createTheme({ radius: 1, corner: 2 }).css).toContain('--radius-corner: 0.0625rem');
    expect(createTheme({ radius: 12, corner: 12 }).css).toContain('--radius-corner: 0.75rem');
  });

  const measures = (options: ThemeOptions) =>
    Object.fromEntries(
      [...createTheme(options).css.matchAll(/--(radius-\w+|ui-[\w-]+): (.*);/g)].map((m) => [m[1], m[2]]),
    );

  it('measures in rem, pixels or em, and never writes a long number', () => {
    expect(measures({})).toEqual({
      'radius-control': '0.625rem',
      'radius-corner': '0.125rem',
      'radius-panel': '0.875rem',
      'radius-row': '0.5rem',
      // A target of 24px stays that large when a person has set a small text size.
      'ui-control': 'max(24px, 2.375rem)',
      'ui-control-sm': 'max(24px, 2rem)',
      'ui-control-lg': 'max(24px, 2.75rem)',
    });
    expect(measures({ unit: 'px' })).toEqual({
      'radius-control': '10px',
      'radius-corner': '2px',
      'radius-panel': '14px',
      'radius-row': '8px',
      'ui-control': '38px',
      'ui-control-sm': '32px',
      'ui-control-lg': '44px',
    });
    // Divided by the text size of the parts they are on: 14px, but 16px in a large button. Corners are on both.
    expect(measures({ unit: 'em' })).toEqual({
      'radius-control': '0.6667em',
      'radius-corner': '0.1333em',
      'radius-panel': '0.9333em',
      'radius-row': '0.5333em',
      'ui-control': 'max(24px, 2.7143em)',
      'ui-control-sm': 'max(24px, 2.2857em)',
      'ui-control-lg': 'max(24px, 2.75em)',
    });
    expect(createTheme({ unit: 'rem' }).css).toBe(createTheme().css);
    const odd = measures({ radius: 10 / 3, size: 100 / 3 });
    expect(odd['radius-control']).toBe('0.2083rem');
    expect(Object.values(odd).join(' ')).not.toMatch(/\.\d{5}/);
    // Who asks for less than 24px gets it, as before.
    expect(measures({ size: 20 })['ui-control']).toBe('max(20px, 1.25rem)');
  });

  it('sets each part on its own; one that is not set follows `radius` and `size`', () => {
    const usual = { unit: 'px', radius: 20, size: 50 } as const;
    const all = measures(usual);
    expect(all).toMatchObject({ 'radius-panel': '28px', 'radius-row': '22px' });
    expect(all).toMatchObject({ 'ui-control-sm': '44px', 'ui-control-lg': '56px' });
    for (const [option, name] of [
      ['panelRadius', 'radius-panel'],
      ['rowRadius', 'radius-row'],
      ['smallSize', 'ui-control-sm'],
      ['largeSize', 'ui-control-lg'],
    ] as const) {
      for (const value of [0, 7, 100])
        expect(measures({ ...usual, [option]: value })).toEqual({ ...all, [name]: `${value}px` });
      expect(measures({ ...usual, [option]: undefined })).toEqual(all);
    }
    expect(measures({ smallSize: 20 })['ui-control-sm']).toBe('max(20px, 1.25rem)');
    expect(measures({ smallSize: 28 })['ui-control-sm']).toBe('max(24px, 1.75rem)');
  });

  it('themes one part of a page through a selector', () => {
    const { css } = createTheme({ color: 'iris', selector: '.brand' });
    expect(css).not.toContain('@theme');
    for (const head of ['.brand {', '.dark .brand, .brand.dark, ', ':root:where(:not(.light, .dark)) .brand {'])
      expect(css).toContain(head);
    // The page itself can be meant too: `:root` or `html`, also while it is dark as the device is.
    expect(createTheme({ selector: ':root' }).css).toContain(':root:root:where(:not(.light, .dark)), ');
  });

  it.each([
    [{ color: 'red; } body { display: none' }],
    [{ color: 'constructor' }],
    [{ grey: 'gray' }],
    [{ status: { danger: 'red; } body { display: none' } }],
    [{ status: { danger: 'black' } }],
    [{ status: { danger: 5 } }],
    [{ status: { error: 'chili' } }],
    [{ status: { constructor: 'chili' } }],
    [{ values: { light: { ink: 'red}' } } }],
    [{ values: { light: { 'ink; x': 'red' } } }],
    [{ font: 'Inter; } * { color: red' }],
    [{ selector: '.a { } .b' }],
    [{ radius: Number.NaN }],
    [{ size: -1 }],
    [{ unit: 'pt' }],
    [{ panelRadius: -1 }],
    [{ rowRadius: 101 }],
    [{ smallSize: Number.NaN }],
    [{ largeSize: '44' }],
  ])('refuses %j', (options) => {
    expect(() => createTheme(options as never)).toThrow(/@brishstack\/ui: /);
  });
});

describe('theme.css', () => {
  const file = readFileSync(new URL('../theme.css', import.meta.url), 'utf8');

  it('holds the default theme, as createTheme() writes it (npm run theme)', () => {
    expect(file).toContain(createTheme().css);
  });

  it('compiles without warnings, and themes the css component classes', () => {
    const { css, warnings } = compile(`@import "@brishstack/css";\n${file}`, {
      candidates: ['btn', 'btn-primary', 'card'],
    });
    expect(warnings).toEqual([]);
    expect(css).toContain('--color-primary: oklch(14% 0 0)');
    expect(css).toMatch(/@media \(prefers-color-scheme: dark\) \{\s*:root:where\(:not\(\.light, \.dark\)\) \{/);
  });
});

it('nothing that stays open gets into the stylesheet, where it would swallow all that follows', () => {
  for (const font of [
    'x(',
    'x)',
    'Foo [, serif',
    '([)]',
    "'x",
    'x"',
    `'a" b`,
    "it's",
    'a\nb',
    '"a\n"',
    "url(a')')",
    'URL(x)',
  ])
    expect(() => createTheme({ font }), font).toThrow('cannot be used');
  for (const font of [`"it's", serif`, "'Foo (Pro) [1', serif", 'var(--font, "a)")'])
    expect(createTheme({ font }).css, font).toContain(`--font-sans: ${font};`);
  const ink = 'color-mix(in oklab, var(--a), rgb(0 0 0 / calc(1 - (0.5))))';
  expect(createTheme({ values: { light: { ink } } }).css).toContain(`--color-ink: ${ink};`);
});
