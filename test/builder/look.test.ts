import { expect, test } from 'vitest';
import { googleFonts } from '../../builder/google-fonts.js';
import { fontFrom, fontLink, fontName, fonts } from '../../builder/fonts.js';
import {
  fixed,
  hexOf,
  type Look,
  made,
  optionsOf,
  problemsOf,
  readCode,
  shuffledFrom,
  start,
  withColor,
  withGrey,
  withStatus,
} from '../../builder/look.js';
import { fontLists } from '../../src/theme/fonts.js';
import { createTheme, encodeTheme } from '../../src/theme/index.js';

const code = (look: Look) => encodeTheme(optionsOf(look));

test('a theme comes back from its code as it was', () => {
  const all: Look = {
    color: '#8a3b7a',
    grey: 'sand',
    status: { danger: 'lotus', success: 'leaf', warning: '#c98a00', info: 'cobalt' },
    font: "'Inter', sans-serif",
    headingFont: "'My Own', sans-serif",
    radius: 12.5,
    corner: 3,
    size: 44,
    unit: 'em',
    own: { panelRadius: 4, largeSize: 60 },
    values: { light: { quiet: '#bbb' }, dark: {} },
  };
  for (const look of [start, made, all]) expect(readCode(code(look))).toEqual({ look });
});

test('a code from someone else can be wrong, or from a newer version', () => {
  const right = code(made);
  for (const text of ['', '1', 'preview', `${right.slice(0, -1)}`, `${right}x`, '%E0%A4%A', '<script>'])
    expect(readCode(text), text).toEqual({ wrong: 'code' });
});

test('a corner is never rounder than its part, and is back when there is room again', () => {
  const look = { ...start, radius: 4, corner: 8 };
  expect(optionsOf(look).corner).toBe(4);
  expect(optionsOf({ ...look, radius: 12 }).corner).toBe(8);
});

test('an own status colour is moved, not left hard to read', () => {
  const theme = createTheme(optionsOf(withStatus(start, 'warning', '#ffeb3b')));
  expect(theme.warnings).toEqual([]);
  expect(theme.changes.every(({ role }) => role.startsWith('warning'))).toBe(true);
  expect(theme.changes.length).toBeGreaterThan(0);
});

const byHand: Look = {
  ...start,
  values: { light: { quiet: '#bbb', 'warning-text': '#c98a00', primary: '#ffd' }, dark: { quiet: '#333' } },
};

test('fixing mends all that was set by hand, and only that', () => {
  expect(problemsOf(byHand).length).toBeGreaterThan(3);
  const after = fixed(byHand);
  expect(problemsOf(after)).toEqual([]);
  expect({ ...after, values: byHand.values }).toEqual(byHand);
});

test('what cannot be fixed ends too, and stays a problem', () => {
  const impossible: Look = { ...start, values: { light: { surface: '#000', soft: '#777', canvas: '#fff' }, dark: {} } };
  expect(problemsOf(fixed(impossible)).length).toBeGreaterThan(0);
  // A colour we cannot measure has no fix.
  const unknown: Look = { ...start, values: { light: { quiet: 'rebeccapurple' }, dark: {} } };
  expect(problemsOf(unknown)[0]?.fix).toBeUndefined();
  expect(fixed(unknown)).toEqual(unknown);
});

test('a new colour takes the place of the one set by hand', () => {
  expect(withColor(byHand, 'jade').values.light).toEqual({ quiet: '#bbb', 'warning-text': '#c98a00' });
  expect(withStatus(byHand, 'warning', 'clay').values.light).toEqual({ quiet: '#bbb', primary: '#ffd' });
  expect(withGrey(byHand, 'sage').values).toEqual({
    light: { 'warning-text': '#c98a00', primary: '#ffd' },
    dark: {},
  });
});

test('shuffle keeps what is locked, and its parts and hand-set colours', () => {
  const look: Look = { ...byHand, own: { panelRadius: 3, smallSize: 30 }, unit: 'px' };
  const all = {
    color: true,
    grey: true,
    status: true,
    font: true,
    headingFont: true,
    radius: true,
    corner: true,
    size: true,
  };
  expect(shuffledFrom(look, all)).toEqual(look);
  for (let i = 0; i < 50; i++) {
    const next = shuffledFrom(look, { size: true });
    expect(next).toMatchObject({ size: 38, own: { smallSize: 30 }, unit: 'px' });
    expect(next.own.panelRadius).toBeUndefined();
    expect(problemsOf(next)).toEqual([]);
    expect(readCode(code(next))).toHaveProperty('look');
  }
});

test('every font of the menu has a number of its own in a code', () => {
  expect(new Set(fonts.map(({ list }) => list))).toEqual(new Set(['', ...fontLists]));
  expect(googleFonts).toHaveLength(52);
});

test('a typed font: a name of the menu, a name, or a whole list', () => {
  expect(fontFrom('  dm sans ')).toBe("'DM Sans', sans-serif");
  expect(fontFrom('Device')).toBe('');
  expect(fontFrom('')).toBe('');
  // Quoted, because a name such as this is not one word of CSS.
  expect(fontFrom('Studio 54')).toBe("'Studio 54', sans-serif");
  expect(fontFrom('Georgia, serif')).toBe('Georgia, serif');
  expect(fontFrom('monospace')).toBe('monospace');
  for (const bad of ['a; b', 'x}', '@y', "it's", 'a\\b', 'Foo [, serif', 'x('])
    expect(fontFrom(bad), bad).toBeUndefined();
  for (const text of ['Studio 54', 'Lora', 'Device', 'Georgia, serif']) expect(fontName(fontFrom(text)!)).toBe(text);
});

test('the link that loads the fonts has each one once, with the weights it has', () => {
  const [lora, lato] = ["'Lora', serif", "'Lato', sans-serif"];
  expect(fontLink('', "'Own', sans-serif")).toBe('');
  expect(fontLink(lora, lora).match(/family=/g)).toHaveLength(1);
  expect(fontLink(lora, lato)).toContain('family=Lato:wght@400;600;700&family=Lora:wght@400..700&display=swap');
});

test('the colour picker gets every colour as hex', () => {
  expect(hexOf('#8a3b7a')).toBe('#8a3b7a');
  expect(hexOf('#fff')).toBe('#ffffff');
  expect(hexOf('oklch(0% 0 0)')).toBe('#000000');
  expect(hexOf('oklch(62.8% 0.2577 29.23)')).toBe('#ff0000');
  // More colourful than a screen can show.
  expect(hexOf('oklch(60% 0.4 30)')).toMatch(/^#[0-9a-f]{6}$/);
});
