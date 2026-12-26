import { createHash } from 'node:crypto';
import { expect, it } from 'vitest';
import { seal } from '../src/theme/code.js';
import { fontLists } from '../src/theme/fonts.js';
import { createTheme, decodeTheme, encodeTheme, greyNames, mainNames, type ThemeOptions } from '../src/theme/index.js';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

const PARTS = ['panelRadius', 'rowRadius', 'smallSize', 'largeSize'] as const;

/** The same numbers in every run. */
function dice(seed = 7) {
  const next = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  return { next, one: <T>(list: readonly T[]) => list[Math.floor(next() * list.length)] as T };
}
/** A theme with only choices that come from a list, or, now and then, with some of its own. */
function anyTheme({ next, one }: ReturnType<typeof dice>, own = false): ThemeOptions {
  const color = () =>
    own && next() < 0.3
      ? `#${Math.floor(next() * 0xfffff)
          .toString(16)
          .padStart(6, '4')}`
      : one(mainNames);
  return {
    color: next() < 0.1 ? 'black' : color(),
    grey: one(greyNames),
    unit: one(['rem', 'px', 'em'] as const),
    radius: own && next() < 0.2 ? next() * 40 : Math.floor(next() * 41),
    corner: Math.floor(next() * 41),
    size: 24 + Math.floor(next() * 40),
    font: next() < 0.3 ? '' : one(fontLists),
    headingFont: next() < 0.3 ? '' : one(fontLists),
    ...(own && next() < 0.5 && Object.fromEntries(PARTS.map((part) => [part, one([undefined, 0, 7, 100, 7.5])]))),
    status: { danger: color(), success: color(), warning: color(), info: color() },
    ...(own && next() < 0.3 && { font: one(['Georgia, serif', 'হিন্দ শিলিগুড়ি', "'A b', x"]) }),
    ...(own && next() < 0.3 && { values: { dark: { edge: '#777', ink: color() } } }),
  };
}
/** Bytes as a code that is whole, to test what comes after the checksum. */
const crafted = (rest: unknown, head = headOf('black')) =>
  seal(Uint8Array.from([...head, ...new TextEncoder().encode(typeof rest === 'string' ? rest : JSON.stringify(rest))]));
/** The version, the choices from lists, and the fonts: all of them the default ones, but for what is asked. */
function headOf(color: 'black' | 'elsewhere', fonts = [0, 0], version = 1) {
  let number = 0;
  for (const [place, length] of [
    [color === 'black' ? 1 : 0, 16],
    [1, 5],
    [1, 3],
    [11, 101],
    [3, 101],
    [39, 101],
    [mainNames.indexOf('chili') + 1, 15],
    [mainNames.indexOf('leaf') + 1, 15],
    [mainNames.indexOf('mango') + 1, 15],
    [mainNames.indexOf('cobalt') + 1, 15],
  ] as const)
    number = number * (length + 1) + place;
  number += version * 2 ** 45;
  return [...[5, 4, 3, 2, 1, 0].map((i) => Math.floor(number / 256 ** i) % 256), ...fonts];
}

it.each<ThemeOptions>([
  {},
  { color: 'jade', grey: 'sage', radius: 0, corner: 0, size: 44, unit: 'px' },
  { color: '#7c2d92', font: '"Noto Sans Bengali", sans-serif', headingFont: 'হেডিং' },
  { color: 'jade', status: { danger: 'lotus', warning: '#c98a00' } },
  { radius: 10.5, size: 100, corner: 0.25 },
  { unit: 'em', panelRadius: 0 },
  { panelRadius: 100, rowRadius: 7, smallSize: 28, largeSize: 52 },
  { rowRadius: 7.5, color: '#7c2d92' },
  { largeSize: 48, font: 'Georgia, serif' },
  { values: { light: { edge: '#777' }, dark: { 'on-primary': 'oklch(14% 0 0)' } } },
])('a theme survives the trip through its code: %j', (options) => {
  const text = encodeTheme(options);
  expect(text).toMatch(/^[A-Za-z][\w-]*$/);
  expect(decodeTheme(text)).toEqual(options);
  expect(createTheme(decodeTheme(text)).css).toBe(createTheme(options).css);
});

it('is short and looks like a hash, for the default theme too', () => {
  expect(encodeTheme({})).toMatch(/^[\w-]{16}$/);
  expect(new Set(encodeTheme({})).size).toBeGreaterThan(8);
  const roll = dice();
  for (let i = 0; i < 200; i++) expect(encodeTheme(anyTheme(roll))).toHaveLength(16);
});

it('grows by at most 6 when a part has a measure of its own', () => {
  const roll = dice(5);
  for (const part of PARTS)
    for (const value of [0, 1, 50, 100]) {
      const options = { ...anyTheme(roll), [part]: value };
      expect(encodeTheme(options).length, `${part} ${value}`).toBeLessThanOrEqual(22);
      expect(encodeTheme({ ...options, [part]: undefined })).toHaveLength(16);
    }
  const all = { panelRadius: 100, rowRadius: 100, smallSize: 100, largeSize: 100 };
  expect(encodeTheme(all).length).toBeLessThanOrEqual(22);
});

it('keeps a well known font short, and any other as text', () => {
  for (const font of fontLists) {
    const [text, heading] = [encodeTheme({ font }), encodeTheme({ headingFont: font })];
    expect([text.length, heading.length, text === heading]).toEqual([16, 16, false]);
    expect([decodeTheme(text), decodeTheme(heading)]).toEqual([{ font }, { headingFont: font }]);
  }
  const both = { color: 'plum', font: "'Hind Siliguri', sans-serif", headingFont: "'Galada', sans-serif" };
  expect(encodeTheme(both)).toHaveLength(16);
  expect(decodeTheme(encodeTheme(both))).toEqual(both);
  expect(encodeTheme({ font: "'Hind Siliguri', serif" }).length).toBeGreaterThan(16);
});

// Old links depend on these. A test that fails here means: undo the change, or make a new version of the code.
it('never moves, changes or removes a font, and never changes what a code means', () => {
  const first = fontLists.slice(0, 59);
  expect(createHash('sha256').update(first.join('\n')).digest('hex')).toBe(
    '6fdabd9e820e1b32a4bed5bc5532ffcc2b29f8838f070b7e9f5180c20cac9f0b',
  );
  expect(new Set(fontLists).size).toBe(fontLists.length);
  expect(fontLists.length).toBeLessThanOrEqual(254);
  expect(['fcrVm_JkVs35Bwu-', 'SEjzaarNyq1OCFpG', 'AaK_8Ft2chAaYIjkUoicNQ'].map(decodeTheme)).toEqual([
    {},
    { color: 'jade', grey: 'sage', radius: 12, status: { danger: 'lotus' }, font: "'Hind Siliguri', sans-serif" },
    { color: 'jade', unit: 'em', panelRadius: 4, largeSize: 52 },
  ]);
});

it('gives the same choices the same code, however they are written', () => {
  const plain = encodeTheme({});
  expect(encodeTheme({ color: 'black', grey: 'ash', radius: 10, corner: 2, size: 38, unit: 'rem' })).toBe(plain);
  expect(encodeTheme({ status: { danger: 'chili', info: undefined }, values: { light: {} }, font: '' })).toBe(plain);
  expect(encodeTheme({ values: { light: { ink: '#111', edge: '#777' } } })).toBe(
    encodeTheme({ values: { light: { edge: '#777', ink: '#111' }, dark: undefined } }),
  );
  // Where a theme applies is for each project.
  expect(encodeTheme({ selector: '.brand' })).toBe(plain);
});

it('gives a theme that is nearly the same a wholly different code', () => {
  const codes = Array.from({ length: 41 }, (_, radius) => encodeTheme({ radius }));
  for (let i = 1; i < codes.length; i++) {
    const same = [...(codes[i] as string)].filter((char, at) => char === codes[i - 1]?.[at]);
    expect(same.length, `${codes[i - 1]} ${codes[i]}`).toBeLessThan(5);
  }
});

it('1000 themes: each comes back whole, and no two have the same code', () => {
  const roll = dice(11);
  const seen = new Map<string, string>();
  for (let i = 0; i < 1000; i++) {
    const options = anyTheme(roll, i % 2 === 0);
    const code = encodeTheme(options);
    const back = decodeTheme(code);
    expect(createTheme(back)).toEqual(createTheme(options));
    const choices = JSON.stringify(back);
    expect(seen.get(code) ?? choices).toBe(choices);
    seen.set(code, choices);
  }
  expect(seen.size).toBe(new Set(seen.values()).size);
  // A second, but several while the coverage is measured.
}, 30_000);

// The checksum misses about one in two billion, so a mistake found here is one of the code, not of chance.
it('refuses a code with one other character, in any place, and one that is cut', () => {
  const roll = dice(3);
  for (const code of [encodeTheme({}), ...Array.from({ length: 12 }, (_, i) => encodeTheme(anyTheme(roll, i > 8)))]) {
    for (let at = 0; at < code.length; at++) {
      for (const char of LETTERS)
        if (char !== code[at])
          expect(() => decodeTheme(code.slice(0, at) + char + code.slice(at + 1))).toThrow(/not a theme code/);
      expect(() => decodeTheme(code.slice(0, at))).toThrow(/not a theme code/);
      expect(() => decodeTheme(code.slice(at + 1))).toThrow(/not a theme code/);
    }
    expect(() => decodeTheme(`${code}A`)).toThrow(/not a theme code/);
  }
});

it.each<[ThemeOptions, RegExp]>([
  [{ color: 'nope' }, /not a colour name/],
  [{ radius: 1e9 }, /radius/],
  [{ size: Number.NaN }, /size/],
])('makes no code of a theme that is not right: %j', (options, message) => {
  expect(() => encodeTheme(options)).toThrow(message);
});

it('reads what is crafted by hand, when it is what we would write', () => {
  expect(crafted('')).toBe(encodeTheme({}));
  expect(decodeTheme(crafted({ color: '#123456' }, headOf('elsewhere')))).toEqual({ color: '#123456' });
});

const own = headOf('elsewhere');
it.each([
  ['nothing', '', /not a theme code/],
  ['words', 'hello world', /not a theme code/],
  ['other characters', '%'.repeat(16), /not a theme code/],
  ['a very long text', 'a'.repeat(9000), /not a theme code/],
  ['a later version', crafted('', headOf('black', [0, 0], 2)), /newer version/],
  ['a font that a later version added', crafted('', headOf('black', [254, 0])), /newer version/],
  ['a font that is missing', crafted('', headOf('black', [0, 255])), /not a theme code/],
  ['a listed font as text', crafted({ font: "'Inter', sans-serif" }, headOf('black', [255, 0])), /not a theme code/],
  ['a head that is cut', crafted('', [32, 0, 0]), /not a theme code/],
  ['numbers out of their lists', crafted('', [63, 255, 255, 255, 255, 255, 0, 0]), /not a theme code/],
  ['parts that say nothing', crafted('\0\0\0\0'), /not a theme code/],
  ['parts that are cut', crafted('\x01\x01'), /not a theme code/],
  ['a part out of its list', crafted('\x01\x01\x01\x7f'), /not a theme code/],
  ['a part that belongs in its byte', crafted({ panelRadius: 5 }), /not a theme code/],
  ['a text as a part', crafted({ panelRadius: '5' }), /not a theme code/],
  ['a part out of range', crafted({ largeSize: 1e9 }), /largeSize/],
  ['no JSON', crafted('{'), /not a theme code/],
  ['null', crafted('\x01\x01\x01\x01null'), /not a theme code/],
  ['a list', crafted('\x01\x01\x01\x01[1]'), /not a theme code/],
  ['an unknown key', crafted({ z: '1' }), /not a theme code/],
  ['a prototype', crafted('{"__proto__":{"color":"jade"}}'), /not a theme code/],
  ['an own colour that is missing', crafted('', own), /not a theme code/],
  ['a colour said twice', crafted({ color: '#123456' }), /not a theme code/],
  ['a colour that belongs in the head', crafted({ color: 'jade' }, own), /not a theme code/],
  ['a second way to write a theme', crafted('{ "font": "serif" }', headOf('black', [255, 0])), /not a theme code/],
  ['a number as a colour', crafted({ color: 5 }, own), /not a theme code/],
  ['a text as a number', crafted({ radius: '10' }), /not a theme code/],
  ['a text as values', crafted({ light: 'red' }), /not a theme code/],
  ['a number as a value', crafted({ light: { ink: 5 } }), /not a theme code/],
  ['a colour that is none', crafted({ color: 'nope' }, own), /not a colour name/],
  ['a number out of range', crafted({ radius: 1e9 }), /radius/],
  ['another unit', crafted({ unit: 'pt' }), /unit must be/],
  ['another grey', crafted({ grey: 'constructor' }), /not a grey/],
  ['a status that is none', crafted({ danger: 'nope' }), /not a colour name/],
  ['a value that is none', crafted({ light: { constructor: '#fff' } }), /no theme value/],
  ['a value that ends the rule', crafted({ light: { ink: '#fff;} body{display:none' } }), /cannot be used/],
  ['a font that ends the rule', crafted({ font: 'x*/ @import "y"' }, headOf('black', [255, 0])), /cannot be used/],
  ['a font with an open bracket', crafted({ font: 'x(' }, headOf('black', [255, 0])), /cannot be used/],
  ['a value with an open bracket', crafted({ light: { ink: 'red(' } }), /cannot be used/],
])('refuses %s', (_, text, message) => {
  expect(() => decodeTheme(text)).toThrow(message);
});
