import { STATUS } from './color.js';
import { fontLists } from './fonts.js';
import { createTheme, greyNames, mainNames, type ThemeOptions } from './index.js';

// A code is base64url of: 4 bytes of checksum, then, mixed with it: 6 bytes with the version and all choices that come
// from a list, 2 bytes for the fonts, 4 for the parts when one of them is set, and the rest as JSON. Any change here,
// also a new colour in a list, needs a new version, except a font added at the end of `fontLists`.
const VERSION = 1;
/** The version is in the first 3 of 48 bits; the choices need just under 45. */
const ROOM = 2 ** 45;
/** The place, in a byte, of a value that is not listed: it is in the JSON. 0 is not set. */
const OTHER = 255;

const pixels = Array.from({ length: 101 }, (_, i) => i);
/** What has a byte of its own: the fonts, then the parts. */
const single: [key: string, choices: readonly unknown[]][] = [
  ['font', fontLists],
  ['headingFont', fontLists],
  ['panelRadius', pixels],
  ['rowRadius', pixels],
  ['smallSize', pixels],
  ['largeSize', pixels],
];

type Field = [key: string, choices: readonly unknown[], standard: unknown];
/** What comes from a list. A function, because the names are made after this file is read. */
const fields = (): Field[] => [
  ['color', ['black', ...mainNames], 'black'],
  ['grey', greyNames, 'ash'],
  ['unit', ['rem', 'px', 'em'], 'rem'],
  ['radius', pixels, 10],
  ['corner', pixels, 2],
  ['size', pixels, 38],
  ...Object.entries(STATUS).map(([key, standard]): Field => [key, mainNames, standard]),
];

type Bytes = Uint8Array<ArrayBuffer>;
const scramble = (h: number) => Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) + 0x9e3779b9;
const mix = (bytes: Bytes, seed: number) =>
  bytes.map((byte) => {
    seed = scramble(seed);
    return byte ^ (seed >>> 24);
  });
/** 31 bits, so that a code begins with a letter: a `-` would look like an option to a command. */
const checksum = (bytes: Bytes) =>
  scramble(scramble(bytes.reduce((h, byte) => Math.imul(h ^ byte, 16777619), 2166136261))) >>> 1;

/** The text of these bytes. A small change in them gives a wholly different text. For this file and its tests. */
export function seal(bytes: Bytes): string {
  const sum = checksum(bytes);
  const all = [sum >>> 24, sum >>> 16, sum >>> 8, sum, ...mix(bytes, sum)];
  const text = btoa(all.map((byte) => String.fromCharCode(byte & 255)).join(''));
  return text.replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function open(code: string): Bytes | undefined {
  if (code.length > 8000 || !/^[\w-]{7,}$/.test(code) || code.length % 4 === 1) return undefined;
  const all = Uint8Array.from(atob(code.replaceAll('-', '+').replaceAll('_', '/')), (char) => char.charCodeAt(0));
  const sum = new DataView(all.buffer).getUint32(0);
  const bytes = mix(all.slice(4), sum);
  return checksum(bytes) === sum ? bytes : undefined;
}

/**
 * A theme as a short text for a link or `bsui`. It holds the choices themselves, so nothing is stored
 * anywhere. `selector` is left out: where a theme applies is for each project.
 */
export function encodeTheme(options: ThemeOptions): string {
  // A theme that is not right gets no code.
  createTheme(options);
  const all: Record<string, unknown> = { ...options, ...options.status, ...options.values };
  const rest: Record<string, unknown> = {};
  let number = 0;
  for (const [key, choices, standard] of fields()) {
    const value = all[key] ?? standard;
    const place = choices.indexOf(value) + 1;
    number = number * (choices.length + 1) + place;
    if (!place) rest[key] = value;
  }
  for (const key of ['light', 'dark']) {
    const set = Object.entries(all[key] ?? {}).filter(([, color]) => color !== undefined);
    if (set.length) rest[key] = Object.fromEntries(set.sort(([a], [b]) => (a < b ? -1 : 1)));
  }
  number += VERSION * ROOM;
  const head = [5, 4, 3, 2, 1, 0].map((i) => Math.floor(number / 256 ** i) % 256);
  for (const [key, choices] of single) {
    const value = all[key];
    const place = value === undefined || value === '' ? 0 : choices.indexOf(value) + 1 || OTHER;
    head.push(place);
    if (place === OTHER) rest[key] = value;
  }
  // The four parts take no room when none is set.
  if (!head.slice(8).some(Boolean)) head.length = 8;
  const json = Object.keys(rest).length ? JSON.stringify(rest) : '';
  return seal(Uint8Array.from([...head, ...new TextEncoder().encode(json)]));
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** The JSON at the end. `undefined` when it is not what we write. */
function restOf(bytes: Bytes): Record<string, unknown> | undefined {
  if (!bytes.length) return {};
  try {
    const data: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    return isRecord(data) ? data : undefined;
  } catch {
    return undefined;
  }
}

/** The choices in a theme code. A code can come from anyone: one that is not right throws. */
export function decodeTheme(code: string): ThemeOptions {
  const bad = () => new Error('@brishstack/ui: this is not a theme code, or a part of it is missing.');
  const bytes = open(code);
  if (!bytes) throw bad();
  let number = bytes.slice(0, 6).reduce((n, byte) => n * 256 + byte, 0);
  // JSON begins with a `{`, 123, and no part is 123.
  const end = bytes[8] === 123 ? 8 : 12;
  const places = [...bytes.slice(6, end)];
  if ((bytes[0] ?? 0) >> 5 !== VERSION || places.slice(0, 2).some((at) => at > fontLists.length && at !== OTHER))
    throw new Error('@brishstack/ui: this theme code needs a newer version.');
  const rest = restOf(bytes.slice(end));
  if (!rest) throw bad();

  const options: Record<string, unknown> = {};
  const status: Record<string, unknown> = {};
  const values: Record<string, unknown> = {};
  number %= ROOM;
  for (const [key, choices, standard] of fields().reverse()) {
    const value = choices[(number % (choices.length + 1)) - 1];
    number = Math.floor(number / (choices.length + 1));
    if (value !== undefined && value !== standard) (Object.hasOwn(STATUS, key) ? status : options)[key] = value;
  }
  for (const [i, [key, choices]] of single.entries()) {
    const value = choices[(places[i] ?? 0) - 1];
    if (value !== undefined) options[key] = value;
  }
  for (const [key, value] of Object.entries(rest)) {
    const choices = [...fields(), ...single].find(([name]) => name === key)?.[1];
    if (key === 'light' || key === 'dark') {
      if (!isRecord(value) || Object.values(value).some((color) => typeof color !== 'string')) throw bad();
      values[key] = value;
    } else if (typeof value !== typeof choices?.[0]) throw bad();
    else (Object.hasOwn(STATUS, key) ? status : options)[key] = value;
  }
  if (Object.keys(status).length) options.status = status;
  if (Object.keys(values).length) options.values = values;
  // Names, ranges and anything that could break out of the stylesheet are checked here too. Each theme has one code.
  if (encodeTheme(options) !== code) throw bad();
  return options;
}
