import { colors } from '@brishstack/css/colors';
import { contrast, fitScreen, formatColor, nearest, parseColor, STATUS } from './color.js';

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

type Status = keyof typeof STATUS;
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
  /** The colours of the four statuses, each one of `css`'s colours, or your own as hex or `oklch()`. */
  status?: { [name in Status]?: MainName | (string & {}) | undefined } | undefined;
  /** Roundness of controls, in pixels. Default: 10. */
  radius?: number | undefined;
  /** Roundness of dialogs, menus and cards, in pixels. Not set, it follows `radius`. */
  panelRadius?: number | undefined;
  /** Roundness of the rows in a menu or list, in pixels. Not set, it follows `radius`. */
  rowRadius?: number | undefined;
  /** The pointed corner, in pixels. Equal to `radius`, nothing points. Default: 2. */
  corner?: number | undefined;
  /** Height of buttons and inputs, in pixels. Default: 38. */
  size?: number | undefined;
  /** Height of small and large buttons, in pixels. Not set, they follow `size`. */
  smallSize?: number | undefined;
  largeSize?: number | undefined;
  /**
   * What the stylesheet measures in. With `'rem'`, the default, all grows with the text size a person has set;
   * the numbers above are pixels at the usual size, 16. `'px'` stays the same. `'em'` grows with the text of the
   * part itself too, such as a button with a larger text.
   */
  unit?: 'rem' | 'px' | 'em' | undefined;
  /** A CSS font list. Default: the device's own font. */
  font?: string | undefined;
  headingFont?: string | undefined;
  /** Colours set by hand. They are never changed; one that is hard to read gives a warning. */
  values?: { light?: Partial<ThemeValues> | undefined; dark?: Partial<ThemeValues> | undefined } | undefined;
  /** Theme only what this selector matches, such as `.brand`. `:root` is the whole page, in plain CSS, for a running app. */
  selector?: string | undefined;
}

type Mode = 'light' | 'dark';

export interface Theme {
  light: ThemeValues;
  dark: ThemeValues;
  /** The stylesheet to load after `@import "@brishstack/css"`. */
  css: string;
  /** What was moved to keep your own colours readable. `message` says it in a sentence. */
  changes: { message: string; mode: Mode; role: Role; from: string; to: string }[];
  /**
   * Values set by hand that are hard to read: `role` on top of `on` has a contrast of `ratio`, and `fix` is a
   * colour for `role` that is enough. Without `ratio` and `fix`, the value could not be checked.
   */
  warnings: {
    message: string;
    mode: Mode;
    role: Role;
    on: Role;
    ratio?: number;
    needs: number;
    fix?: string;
  }[];
}

const fail = (message: string): never => {
  throw new Error(`@brishstack/ui: ${message}`);
};
const palette = new Map(colors);
const shade = (name: string, step: number) => palette.get(`--color-${name}-${step}`) as string;
const INK = 'oklch(14% 0 0)';
const PAPER = 'oklch(97% 0 0)';
const WHITE = '#fff';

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
    [`${s}-text`, 'soft', 4.5],
  ]),
];

const isName = (color: string) => (mainNames as readonly string[]).includes(color);
const parsed = (color: string) =>
  parseColor(color) ?? fail(`"${color}" is not a colour name, a hex colour or oklch(l c h).`);

/** The fill, the text on it, and the text in that colour, for the main colour or a status. */
function filled<R extends 'primary' | Status>(
  role: R,
  color: string,
  mode: Mode,
  surface: string,
  softs: string[],
  changes: Theme['changes'],
) {
  const dark = mode === 'dark';
  const values = (fill: string, on: string, text: string) =>
    ({ [role]: fill, [`on-${role}`]: on, [`${role}-text`]: text }) as Pick<ThemeValues, R | `on-${R}` | `${R}-text`>;
  if (isName(color))
    return dark
      ? values(shade(color, 400), INK, shade(color, 400))
      : values(shade(color, 600), WHITE, shade(color, 700));

  parsed(color);
  const texts = dark ? [INK, WHITE] : [WHITE, INK];
  const textOn = (fill: string) => texts.find((text) => contrast(text, fill) >= 4.5);
  const fill = nearest(color, (c) => contrast(c, surface) >= 3 && textOn(c) !== undefined);
  const text = nearest(color, (c) => [surface, ...softs].every((on) => contrast(c, on) >= 4.5));
  const moved = (role: Role, to: string, why: string) => {
    if (to !== color)
      changes.push({ message: `${mode} ${role}: ${color} became ${to}, ${why}`, mode, role, from: color, to });
  };
  moved(role, fill, 'to stand out and keep its text readable');
  moved(`${role}-text`, text, 'to be readable as text');
  return values(fill, textOn(fill) as string, text);
}

/** The quiet fill of a status: as light, or as dark, as that of the named colours. */
function tint(color: string, dark: boolean): string {
  if (isName(color)) return shade(color, dark ? 950 : 100);
  const { c, h } = parsed(color);
  return formatColor(fitScreen({ l: dark ? 0.22 : 0.95, c: Math.min(c, dark ? 0.036 : 0.026), h }));
}

function colorsFor(
  mode: Mode,
  color: string,
  grey: GreyName,
  status: Record<Status, string>,
  changes: Theme['changes'],
): ThemeValues {
  const dark = mode === 'dark';
  const surface = dark ? 'oklch(19% 0 0)' : WHITE;
  const soft = dark ? 'oklch(27% 0 0)' : shade(grey, 100);
  const ink = dark ? PAPER : INK;
  const main =
    color === 'black'
      ? { primary: ink, 'on-primary': dark ? INK : WHITE, 'primary-text': ink }
      : filled('primary', color, mode, surface, [soft], changes);
  return {
    canvas: dark ? INK : WHITE,
    surface,
    soft,
    ink,
    quiet: shade(grey, dark ? 400 : 600),
    line: dark ? 'oklch(30% 0 0)' : shade(grey, 200),
    edge: shade(grey, 500),
    ...main,
    ring: main.primary,
    ...(Object.fromEntries(
      (Object.entries(status) as [Status, string][]).flatMap(([name, hue]) => {
        const own = tint(hue, dark);
        return [...Object.entries(filled(name, hue, mode, surface, [soft, own], changes)), [`${name}-soft`, own]];
      }),
    ) as Pick<ThemeValues, Status | `on-${Status}` | `${Status}-text` | `${Status}-soft`>),
  };
}

function applyByHand(mode: Mode, values: ThemeValues, byHand: Partial<ThemeValues> = {}, warnings: Theme['warnings']) {
  const set = Object.entries(byHand).filter(([, value]) => value !== undefined) as [Role, string][];
  for (const [role, value] of set) {
    if (!Object.hasOwn(values, role)) fail(`there is no theme value called "${role}".`);
    safe(value, role);
    values[role] = value;
  }
  // The ring follows the main colour unless it was set itself.
  if (byHand.primary && !byHand.ring) values.ring = byHand.primary;
  const touched = new Set(set.map(([role]) => role));
  for (const [role, on, needs] of PAIRS) {
    if (!touched.has(role) && !touched.has(on)) continue;
    const exact = contrast(values[role], values[on]);
    if (exact >= needs) continue;
    const parts = { mode, role, on, needs };
    if (Number.isNaN(exact)) {
      const message = `${mode}: ${role} on ${on} could not be checked. Use a hex or oklch() colour to have it checked.`;
      warnings.push({ message, ...parts });
      continue;
    }
    const fix = nearest(values[role], (c) => contrast(c, values[on]) >= needs);
    // Rounded down, so that 4.46 does not read as "4.5 and needs 4.5".
    const ratio = Math.floor(exact * 10) / 10;
    const message = `${mode}: ${role} on ${on} is ${ratio}:1 and needs ${needs}:1. Try ${fix}.`;
    warnings.push({ message, ...parts, ratio, fix });
  }
}

/**
 * The fill of a button on hover, for `css`. Mixed with `ink`, unless the fill is too near to it for a change to be
 * seen (a black button), or `ink` is on the side of the text on the fill: then with `canvas`.
 */
const hovers = (values: ThemeValues) =>
  (['primary', 'danger'] as const).map((role): [string, string] => {
    const { [role]: fill, [`on-${role}` as const]: text, ink } = values;
    const other = contrast(ink, fill) < 1.8 || contrast(ink, text) < contrast(fill, text);
    const mixed = other ? '88%, var(--color-canvas)' : '85%, var(--color-ink)';
    return [`--btn-${role}-hover`, `color-mix(in oklab, var(--color-${role}) ${mixed})`];
  });

/** Values are written into a stylesheet, so nothing gets in that could end the declaration, or that stays open. */
function safe(value: string, name: string): string {
  let open = String(value).replace(/'[^']*'|"[^"]*"/g, '');
  for (let before = ''; before !== open; ) [before, open] = [open, open.replace(/\([^()[\]]*\)|\[[^()[\]]*\]/g, '')];
  if (
    typeof value !== 'string' ||
    !value.trim() ||
    /[;{}<>\\@\n\r\f]|\/\*|url\(/i.test(value) ||
    /[()[\]'"]/.test(open)
  )
    fail(`"${value}" cannot be used for ${name}.`);
  return value.trim();
}

const list = (entries: [string, string][], indent = '  ') => entries.map(([k, v]) => `${indent}${k}: ${v};\n`).join('');

/** A whole theme, light and dark, from a few choices. Plain data in and out: it works anywhere. */
export function createTheme(options: ThemeOptions = {}): Theme {
  const { color = 'black', grey = 'ash', unit = 'rem', selector } = options;
  if (!greyNames.includes(grey)) fail(`"${grey}" is not a grey. Use one of: ${greyNames.join(', ')}.`);
  const pixels = (
    name: 'radius' | 'panelRadius' | 'rowRadius' | 'corner' | 'size' | 'smallSize' | 'largeSize',
    standard: number,
  ): number => {
    const value = options[name];
    if (value === undefined) return standard;
    if (!Number.isFinite(value) || value < 0 || value > 100) fail(`${name} must be a number from 0 to 100.`);
    return value;
  };
  const radius = pixels('radius', 10);
  const corner = Math.min(radius, pixels('corner', 2));
  const size = pixels('size', 38);
  if (!['rem', 'px', 'em'].includes(unit)) fail('unit must be rem, px or em.');
  const status: Record<Status, string> = { ...STATUS };
  for (const [name, value] of Object.entries(options.status ?? {})) {
    if (!Object.hasOwn(STATUS, name)) fail(`there is no status called "${name}".`);
    if (value !== undefined) status[name as Status] = String(value);
  }
  const changes: Theme['changes'] = [];
  const warnings: Theme['warnings'] = [];
  const light = colorsFor('light', color, grey, status, changes);
  const dark = colorsFor('dark', color, grey, status, changes);
  applyByHand('light', light, options.values?.light, warnings);
  applyByHand('dark', dark, options.values?.dark, warnings);

  const vars = (values: ThemeValues) => [
    ...Object.entries(values).map(([role, value]): [string, string] => [`--color-${role}`, value]),
    ...hovers(values),
  ];
  /** `text` is the text size, in pixels, of the parts it is for: that is what `em` counts from. */
  const measure = (n: number, text: number) => Number((n / { px: 1, rem: 16, em: text }[unit]).toFixed(4)) + unit;
  // A small text size must not make a target smaller than 24px.
  const height = (n: number, text: number) =>
    unit === 'px' ? measure(n, text) : `max(${Math.min(24, n)}px, ${measure(n, text)})`;
  // Corners are on parts with 14px and with 16px text: from 15, both are within 1px.
  const round = (n: number) => measure(n, 15);
  const panel = Math.round(radius * 1.4);
  const shape: [string, string][] = [
    ['--radius-control', round(radius)],
    ['--radius-corner', round(corner)],
    ['--radius-panel', round(pixels('panelRadius', panel))],
    ['--radius-row', round(pixels('rowRadius', Math.max(0, panel - 6)))],
    ['--ui-control', height(size, 14)],
    ['--ui-control-sm', height(pixels('smallSize', Math.max(24, size - 6)), 14)],
    ['--ui-control-lg', height(pixels('largeSize', size + 6), 16)],
  ];
  if (options.font) shape.push(['--font-sans', safe(options.font, 'font')]);
  shape.push(['--font-heading', options.headingFont ? safe(options.headingFont, 'headingFont') : 'var(--font-sans)']);

  if (selector !== undefined) {
    if (!selector.trim() || /[;{}<\\@,]|\/\*/.test(selector)) fail(`"${selector}" cannot be used as a selector.`);
    const rule = (head: string, entries: [string, string][]) => `  ${head} {\n${list(entries, '    ')}  }\n`;
    const s = selector;
    // The page has its font on `body`: a part with a font of its own has to say so.
    const font: [string, string][] = options.font ? [['font-family', 'var(--font-sans)']] : [];
    // The `.light .dark` forms win over the last rule: a dark part of a light page is dark.
    const css = `@layer bs.theme {
${rule(s, [...vars(light), ...shape, ...font])}${rule(`.dark ${s}, ${s}.dark, .light .dark ${s}, .light ${s}.dark`, vars(dark))}  @media (prefers-color-scheme: dark) {
${rule(`${s}:root:where(:not(.light, .dark)), :root:where(:not(.light, .dark)) ${s}`, vars(dark))}  }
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
