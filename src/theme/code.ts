import { createTheme, type ThemeOptions, type ThemeValues } from './index.js';

const VERSION = '1';
const KEYS = { c: 'color', g: 'grey', r: 'radius', k: 'corner', s: 'size', f: 'font', h: 'headingFont' } as const;
const NUMBERS: readonly string[] = ['radius', 'corner', 'size'];
const DEFAULTS: ThemeOptions = { color: 'black', grey: 'ash', radius: 10, corner: 2, size: 38 };

/**
 * A theme as a short text for a link or `bsui`. It holds the choices themselves, so nothing is stored
 * anywhere. `selector` is left out: where a theme applies is for each project.
 */
export function encodeTheme(options: ThemeOptions): string {
  const data: Record<string, unknown> = {};
  for (const [short, key] of Object.entries(KEYS))
    if (options[key] !== undefined && options[key] !== DEFAULTS[key]) data[short] = options[key];
  if (options.values?.light) data.l = options.values.light;
  if (options.values?.dark) data.d = options.values.dark;
  if (!Object.keys(data).length) return VERSION;
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  const text = btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''));
  return VERSION + text.replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function read(code: string): Record<string, unknown> | undefined {
  if (code === VERSION) return {};
  if (code.length > 8000 || !/^1[\w-]+$/.test(code)) return undefined;
  try {
    const text = atob(code.slice(1).replaceAll('-', '+').replaceAll('_', '/'));
    const bytes = Uint8Array.from(text, (char) => char.charCodeAt(0));
    const data: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    return isRecord(data) ? data : undefined;
  } catch {
    return undefined;
  }
}

/** The choices in a theme code. A code can come from anyone: one that is not right throws. */
export function decodeTheme(code: string): ThemeOptions {
  const bad = () => new Error('@brishstack/ui: this is not a theme code, or a part of it is missing.');
  if (/^[2-9][\w-]*$/.test(code)) throw new Error('@brishstack/ui: this theme code needs a newer version.');
  const data = read(code);
  if (!data) throw bad();
  const options: Record<string, unknown> = {};
  const values: { light?: Partial<ThemeValues>; dark?: Partial<ThemeValues> } = {};
  for (const [short, value] of Object.entries(data)) {
    if (short === 'l' || short === 'd') {
      if (!isRecord(value) || Object.values(value).some((color) => typeof color !== 'string')) throw bad();
      values[short === 'l' ? 'light' : 'dark'] = value;
      continue;
    }
    if (!Object.hasOwn(KEYS, short)) throw bad();
    const key = KEYS[short as keyof typeof KEYS];
    if (typeof value !== (NUMBERS.includes(key) ? 'number' : 'string')) throw bad();
    options[key] = value;
  }
  if (values.light || values.dark) options.values = values;
  // Names, ranges and anything that could break out of the stylesheet.
  createTheme(options);
  return options;
}
