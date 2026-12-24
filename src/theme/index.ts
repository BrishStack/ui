import { colors } from '@brishstack/css/colors';
import { contrast, nearest, parseColor } from './color.js';

export { decodeTheme, encodeTheme } from './code.js';
export { contrast } from './color.js';

export const mainNames = [
  'chili',
  'clay',
  'mango',
  'turmeric',
  'moss',
  'leaf',
  'jade',
  'lagoon',
  'river',
  'cobalt',
  'dusk',
  'iris',
  'plum',
  'orchid',
  'lotus',
] as const;
export const greyNames = ['ash', 'steel', 'heather', 'sage', 'sand'] as const;
export type MainName = (typeof mainNames)[number];
export type GreyName = (typeof greyNames)[number];

type Status = 'danger' | 'success' | 'warning' | 'info';
type Role =
  | 'canvas'
  | 'surface'
  | 'soft'
  | 'ink'
  | 'quiet'
  | 'line'
  | 'edge'
  | 'primary'
  | 'on-primary'
  | 'primary-text'
  | 'ring'
  | Status
  | `on-${Status}`
  | `${Status}-text`
  | `${Status}-soft`;
/** Every colour of a theme, by what it is for. `bg-surface` and `text-quiet` use them in your own markup. */
export type ThemeValues = Record<Role, string>;

export interface ThemeOptions {
  /** `'black'` (the default), one of `css`'s colours, or your own as hex or `oklch()`. */
  color?: 'black' | MainName | (string & {}) | undefined;
  /** The tint of borders, quiet text and soft fills. Default: `'ash'`, no tint. */
  grey?: GreyName | undefined;
  /** Roundness of controls, in pixels. Default: 10. */
  radius?: number | undefined;
  /** The pointed corner, in pixels. Equal to `radius`, nothing points. Default: 2. */
  corner?: number | undefined;
  /** Height of buttons and inputs, in pixels. Default: 38. */
  size?: number | undefined;
  /** A CSS font list. Default: the device's own font. */
  font?: string | undefined;
  headingFont?: string | undefined;
  /** Colours set by hand. They are never changed; one that is hard to read gives a warning. */
  values?: { light?: Partial<ThemeValues> | undefined; dark?: Partial<ThemeValues> | undefined } | undefined;
  /** Theme only what this selector matches, such as `.brand`, instead of the whole page. */
  selector?: string | undefined;
}

export interface Theme {
  light: ThemeValues;
  dark: ThemeValues;
  /** The stylesheet to load after `@import "@brishstack/css"`. */
  css: string;
  /** What was moved to keep your main colour readable. */
  changes: string[];
  /** Values set by hand that are hard to read, each with a fix. */
  warnings: string[];
}

const fail = (message: string): never => {
  throw new Error(`@brishstack/ui: ${message}`);
};
const palette = new Map(colors);
const shade = (name: string, step: number) => palette.get(`--color-${name}-${step}`) as string;
const INK = 'oklch(14% 0 0)';
const PAPER = 'oklch(97% 0 0)';
const WHITE = '#fff';
const STATUS: Record<Status, MainName> = { danger: 'chili', success: 'leaf', warning: 'mango', info: 'cobalt' };

/** Text and controls that must be told apart from what is behind them: 4.5 for text, 3 for shapes. */
const PAIRS: [Role, Role, number][] = [
  ...(['ink', 'quiet'] as const).flatMap((text) =>
    (['canvas', 'surface', 'soft'] as const).map((on): [Role, Role, number] => [text, on, 4.5]),
  ),
  ['edge', 'surface', 3],
  ['on-primary', 'primary', 4.5],
  ['primary', 'surface', 3],
  ['primary-text', 'surface', 4.5],
  ['primary-text', 'soft', 4.5],
  ...(Object.keys(STATUS) as Status[]).flatMap((s): [Role, Role, number][] => [
    [`on-${s}`, s, 4.5],
    [`${s}-text`, `${s}-soft`, 4.5],
    [`${s}-text`, 'surface', 4.5],
  ]),
];

type Mode = 'light' | 'dark';

function primary(color: string, mode: Mode, base: Pick<ThemeValues, 'surface' | 'soft'>, changes: string[]) {
  const dark = mode === 'dark';
  const ink = dark ? PAPER : INK;
  if (color === 'black') return { primary: ink, 'on-primary': dark ? INK : WHITE, 'primary-text': ink };
  if ((mainNames as readonly string[]).includes(color))
    return dark
      ? { primary: shade(color, 400), 'on-primary': INK, 'primary-text': shade(color, 400) }
      : { primary: shade(color, 600), 'on-primary': WHITE, 'primary-text': shade(color, 700) };
  if (!parseColor(color)) return fail(`"${color}" is not a colour name, a hex colour or oklch(l c h).`);

  const texts = dark ? [INK, WHITE] : [WHITE, INK];
  const textOn = (fill: string) => texts.find((text) => contrast(text, fill) >= 4.5);
  const fill = nearest(color, (c) => contrast(c, base.surface) >= 3 && textOn(c) !== undefined);
  const text = nearest(color, (c) => contrast(c, base.surface) >= 4.5 && contrast(c, base.soft) >= 4.5);
  if (fill !== color) changes.push(`${mode} primary: ${color} became ${fill}, to stand out and keep its text readable`);
  if (text !== color) changes.push(`${mode} primary-text: ${color} became ${text}, to be readable as text`);
  return { primary: fill, 'on-primary': textOn(fill) as string, 'primary-text': text };
}

function colorsFor(mode: Mode, color: string, grey: GreyName, changes: string[]): ThemeValues {
  const dark = mode === 'dark';
  const surface = dark ? 'oklch(19% 0 0)' : WHITE;
  const soft = dark ? 'oklch(27% 0 0)' : shade(grey, 100);
  const main = primary(color, mode, { surface, soft }, changes);
  return {
    canvas: dark ? INK : WHITE,
    surface,
    soft,
    ink: dark ? PAPER : INK,
    quiet: shade(grey, dark ? 400 : 600),
    line: dark ? 'oklch(30% 0 0)' : shade(grey, 200),
    edge: shade(grey, 500),
    ...main,
    ring: main.primary,
    ...(Object.fromEntries(
      (Object.entries(STATUS) as [Status, MainName][]).flatMap(([status, hue]) => [
        [status, shade(hue, dark ? 400 : 600)],
        [`on-${status}`, dark ? INK : WHITE],
        [`${status}-text`, shade(hue, dark ? 400 : 700)],
        [`${status}-soft`, shade(hue, dark ? 950 : 100)],
      ]),
    ) as Pick<ThemeValues, Status | `on-${Status}` | `${Status}-text` | `${Status}-soft`>),
  };
}

function applyByHand(mode: Mode, values: ThemeValues, byHand: Partial<ThemeValues> = {}, warnings: string[]) {
  const set = Object.entries(byHand).filter(([, value]) => value !== undefined) as [Role, string][];
  for (const [role, value] of set) {
    if (!Object.hasOwn(values, role)) fail(`there is no theme value called "${role}".`);
    safe(value, role);
    values[role] = value;
  }
  // The ring follows the main colour unless it was set itself.
  if (byHand.primary && !byHand.ring) values.ring = byHand.primary;
  const touched = new Set(set.map(([role]) => role));
  for (const [a, b, min] of PAIRS) {
    if (!touched.has(a) && !touched.has(b)) continue;
    const ratio = contrast(values[a], values[b]);
    if (ratio >= min) continue;
    if (Number.isNaN(ratio)) {
      warnings.push(`${mode}: ${a} on ${b} could not be checked. Use a hex or oklch() colour to have it checked.`);
      continue;
    }
    const fix = nearest(values[a], (c) => contrast(c, values[b]) >= min);
    // Rounded down, so that 4.46 does not read as "4.5 and needs 4.5".
    warnings.push(`${mode}: ${a} on ${b} is ${Math.floor(ratio * 10) / 10}:1 and needs ${min}:1. Try ${fix}.`);
  }
}

/** Values are written into a stylesheet, so nothing that could end the declaration gets in. */
function safe(value: string, name: string): string {
  if (typeof value !== 'string' || !value.trim() || /[;{}<>\\@]|\/\*/.test(value))
    fail(`"${value}" cannot be used for ${name}.`);
  return value.trim();
}

function pixels(value: number, name: string, max: number): number {
  if (!Number.isFinite(value) || value < 0 || value > max) fail(`${name} must be a number from 0 to ${max}.`);
  return value;
}

const list = (entries: [string, string][], indent = '  ') => entries.map(([k, v]) => `${indent}${k}: ${v};\n`).join('');

/** A whole theme, light and dark, from a few choices. Plain data in and out: it works anywhere. */
export function createTheme(options: ThemeOptions = {}): Theme {
  const { color = 'black', grey = 'ash', selector } = options;
  if (!greyNames.includes(grey)) fail(`"${grey}" is not a grey. Use one of: ${greyNames.join(', ')}.`);
  const radius = pixels(options.radius ?? 10, 'radius', 100);
  const corner = Math.min(radius, pixels(options.corner ?? 2, 'corner', 100));
  const size = pixels(options.size ?? 38, 'size', 100);
  const changes: string[] = [];
  const warnings: string[] = [];
  const light = colorsFor('light', color, grey, changes);
  const dark = colorsFor('dark', color, grey, changes);
  applyByHand('light', light, options.values?.light, warnings);
  applyByHand('dark', dark, options.values?.dark, warnings);

  const vars = (values: ThemeValues) =>
    Object.entries(values).map(([role, value]): [string, string] => [`--color-${role}`, value]);
  const shape: [string, string][] = [
    ['--radius-control', `${radius}px`],
    ['--radius-corner', `${corner}px`],
    ['--radius-panel', `${Math.round(radius * 1.4)}px`],
    ['--radius-row', `${Math.max(0, Math.round(radius * 1.4) - 6)}px`],
    ['--ui-control', `${size}px`],
    ['--ui-control-sm', `${Math.max(24, size - 6)}px`],
    ['--ui-control-lg', `${size + 6}px`],
  ];
  if (options.font) shape.push(['--font-sans', safe(options.font, 'font')]);
  shape.push(['--font-heading', options.headingFont ? safe(options.headingFont, 'headingFont') : 'var(--font-sans)']);

  if (selector !== undefined) {
    if (!selector.trim() || /[;{}<\\@,]|\/\*/.test(selector)) fail(`"${selector}" cannot be used as a selector.`);
    const rule = (head: string, entries: [string, string][]) => `  ${head} {\n${list(entries, '    ')}  }\n`;
    const s = selector;
    // The `.light .dark` forms win over the last rule: a dark part of a light page is dark.
    const css = `@layer bs.theme {
${rule(s, [...vars(light), ...shape])}${rule(`.dark ${s}, ${s}.dark, .light .dark ${s}, .light ${s}.dark`, vars(dark))}  @media (prefers-color-scheme: dark) {
${rule(`:root:where(:not(.light, .dark)) ${s}`, vars(dark))}  }
${rule(`.light ${s}, ${s}.light`, vars(light))}}
`;
    return { light, dark, css, changes, warnings };
  }
  const css = `@theme {
${list([...vars(light), ...shape])}}
@theme dark {
${list(vars(dark))}}
@theme (prefers-color-scheme: dark) {
${list(vars(dark))}}
`;
  return { light, dark, css, changes, warnings };
}
