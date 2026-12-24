import { expect, it } from 'vitest';
import { createTheme, decodeTheme, encodeTheme, type ThemeOptions } from '../src/theme/index.js';

const code = (data: unknown) => `1${Buffer.from(JSON.stringify(data)).toString('base64url')}`;

it.each<ThemeOptions>([
  {},
  { color: 'jade', grey: 'sage', radius: 0, corner: 0, size: 44 },
  { color: '#7c2d92', font: '"Noto Sans Bengali", sans-serif', headingFont: 'হেডিং' },
  { values: { light: { edge: '#777' }, dark: { 'on-primary': 'oklch(14% 0 0)' } } },
])('a theme survives the trip through its code: %j', (options) => {
  const text = encodeTheme(options);
  expect(text).toMatch(/^1[\w-]*$/);
  expect(decodeTheme(text)).toEqual(options);
  expect(createTheme(decodeTheme(text)).css).toBe(createTheme(options).css);
});

it('leaves out defaults, so the default theme is the shortest code', () => {
  expect(encodeTheme({ color: 'black', grey: 'ash', radius: 10, corner: 2, size: 38 })).toBe('1');
  expect(encodeTheme({ color: 'cobalt' }).length).toBeLessThan(25);
});

it('has no selector: where a theme applies is for each project', () => {
  expect(encodeTheme({ selector: '.brand' })).toBe('1');
});

it.each([
  ['', /not a theme code/],
  ['hello world', /not a theme code/],
  ['1%%%', /not a theme code/],
  ['1abc', /not a theme code/],
  ['2abcd', /newer version/],
  [`1${'a'.repeat(9000)}`, /not a theme code/],
  [code(null), /not a theme code/],
  [code([1]), /not a theme code/],
  [code({ z: 1 }), /not a theme code/],
  [code({ __proto__x: 1 }), /not a theme code/],
  [code({ c: 5 }), /not a theme code/],
  [code({ r: '10' }), /not a theme code/],
  [code({ l: 'red' }), /not a theme code/],
  [code({ l: { ink: 5 } }), /not a theme code/],
  [code({ c: 'nope' }), /not a colour name/],
  [code({ g: 'constructor' }), /not a grey/],
  [code({ r: 1e9 }), /radius/],
  [code({ l: { constructor: '#fff' } }), /no theme value/],
  [code({ l: { ink: '#fff;} body{display:none' } }), /cannot be used/],
  [code({ f: 'x*/ @import "y"' }), /cannot be used/],
])('refuses %s', (text, message) => {
  expect(() => decodeTheme(text)).toThrow(message);
});
