import { readFileSync } from 'node:fs';
import { compile } from '@brishstack/css';
import { describe, expect, it } from 'vitest';
import { contrast, createTheme, greyNames, mainNames, type ThemeValues } from '../src/theme/index.js';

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
    ],
  ),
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
    expect(kept.changes.some((c) => c.startsWith('light primary'))).toBe(false);
    const moved = createTheme({ color: '#ffeb3b' });
    expect(moved.light.primary).not.toBe('#ffeb3b');
    expect(moved.changes.join('\n')).toMatch(/light primary: #ffeb3b became oklch\(/);
  });

  it('keeps a value set by hand, and warns with a fix when it is hard to read', () => {
    const theme = createTheme({ values: { light: { quiet: '#bbbbbb' }, dark: { canvas: '#101010' } } });
    expect(theme.light.quiet).toBe('#bbbbbb');
    expect(theme.dark.canvas).toBe('#101010');
    expect(theme.warnings).toHaveLength(3);
    const fix = /light: quiet on surface is 1\.9:1 and needs 4\.5:1\. Try (oklch\([^)]+\))\./.exec(
      theme.warnings.join('\n'),
    )?.[1];
    expect(contrast(fix as string, theme.light.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it('writes light, dark, and system dark, with the same dark values', () => {
    const { css } = createTheme({ color: 'lagoon', radius: 4 });
    const blocks = [...css.matchAll(/@theme ?([^{]*?) ?\{([^}]*)\}/g)].map((m) => [m[1], m[2]]);
    expect(blocks.map(([head]) => head)).toEqual(['', 'dark', '(prefers-color-scheme: dark)']);
    expect(blocks[1]?.[1]).toBe(blocks[2]?.[1]);
    expect(css).toContain('--radius-control: 4px');
  });

  it('never lets the corner be rounder than the control', () => {
    expect(createTheme({ radius: 0 }).css).toContain('--radius-corner: 0px');
    expect(createTheme({ radius: 1, corner: 2 }).css).toContain('--radius-corner: 1px');
    expect(createTheme({ radius: 12, corner: 12 }).css).toContain('--radius-corner: 12px');
  });

  it('themes one part of a page through a selector', () => {
    const { css } = createTheme({ color: 'iris', selector: '.brand' });
    expect(css).not.toContain('@theme');
    for (const head of ['.brand {', '.dark .brand, .brand.dark, ', ':root:where(:not(.light, .dark)) .brand {'])
      expect(css).toContain(head);
  });

  it.each([
    [{ color: 'red; } body { display: none' }],
    [{ color: 'constructor' }],
    [{ grey: 'gray' }],
    [{ values: { light: { ink: 'red}' } } }],
    [{ values: { light: { 'ink; x': 'red' } } }],
    [{ font: 'Inter; } * { color: red' }],
    [{ selector: '.a { } .b' }],
    [{ radius: Number.NaN }],
    [{ size: -1 }],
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
