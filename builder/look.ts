import {
  createTheme,
  decodeTheme,
  greyNames,
  type GreyName,
  mainNames,
  type Theme,
  type ThemeOptions,
} from '../src/theme/index.js';
import { clamp, fitScreen, parseColor, toLinear } from '../src/theme/color.js';
import { fonts } from './fonts.js';

export const statuses = ['danger', 'success', 'warning', 'info'] as const;
export type Status = (typeof statuses)[number];
export type Part = 'panelRadius' | 'rowRadius' | 'smallSize' | 'largeSize';
export const parts = { radius: ['panelRadius', 'rowRadius'], size: ['smallSize', 'largeSize'] } as const;
type Values = Partial<Record<string, string>>;

/** All that a person chose. The options of `createTheme`, with nothing left out. */
export interface Look {
  color: string;
  grey: GreyName;
  status: Record<Status, string>;
  /** Font lists. Empty is the font of the device, or for headings that of the text. */
  font: string;
  headingFont: string;
  /** In pixels, at the usual text size of 16. */
  radius: number;
  corner: number;
  size: number;
  unit: 'rem' | 'px' | 'em';
  /** The parts with a number of their own. The others follow `radius` and `size`. */
  own: { [part in Part]?: number };
  /** Colours set by hand, which came with a code, and what "Fix" set. */
  values: { light: Values; dark: Values };
}
/** A choice that can be locked. */
export type Key = Exclude<keyof Look, 'unit' | 'own' | 'values'>;
export type Locks = Partial<Record<Key, boolean>>;

export const start: Look = {
  color: 'black',
  grey: 'ash',
  status: { danger: 'chili', success: 'leaf', warning: 'mango', info: 'cobalt' },
  font: '',
  headingFont: '',
  radius: 10,
  corner: 2,
  size: 38,
  unit: 'rem',
  own: {},
  values: { light: {}, dark: {} },
};
/** A made theme, so the page shows at once what it is for. */
export const made: Look = {
  ...start,
  color: 'plum',
  grey: 'heather',
  font: "'DM Sans', sans-serif",
  headingFont: "'Lora', serif",
  radius: 16,
  corner: 3,
};

export const isName = (color: string) => (mainNames as readonly string[]).includes(color);
const filled = (object: object) => Object.values(object).some((value) => value !== undefined);

export function optionsOf(look: Look): ThemeOptions {
  const { font, headingFont, own, values, status, ...rest } = look;
  const changed = Object.fromEntries(
    Object.entries(status).filter(([name, color]) => color !== start.status[name as Status]),
  );
  return {
    ...rest,
    ...own,
    corner: Math.min(look.corner, look.radius),
    ...(filled(changed) && { status: changed }),
    ...(font && { font }),
    ...(headingFont && { headingFont }),
    ...((filled(values.light) || filled(values.dark)) && { values: values as ThemeOptions['values'] }),
  };
}

export function lookOf(options: ThemeOptions): Look {
  const { status, values, panelRadius, rowRadius, smallSize, largeSize, selector: _, ...rest } = options;
  const own = Object.entries({ panelRadius, rowRadius, smallSize, largeSize }).filter(([, n]) => n !== undefined);
  return {
    ...start,
    ...(rest as Partial<Look>),
    status: { ...start.status, ...(status as Partial<Look['status']>) },
    own: Object.fromEntries(own),
    values: { light: { ...values?.light }, dark: { ...values?.dark } },
  };
}

/** The theme in a code from the address, or what is wrong with it. */
export function readCode(code: string): { look: Look } | { wrong: 'code' | 'version' } {
  try {
    return { look: lookOf(decodeTheme(code)) };
  } catch (error) {
    return { wrong: String(error).includes('newer version') ? 'version' : 'code' };
  }
}

export type Problem = Theme['warnings'][number];
/** What is hard to read: only colours set by hand can be. First what one can point at in the preview. */
export const problemsOf = (look: Look): Problem[] =>
  createTheme(optionsOf(look)).warnings.sort(
    (a, b) => Number(b.role.endsWith('-text')) - Number(a.role.endsWith('-text')),
  );

/** The same look with its hard to read colours moved. What no other shade can mend stays. */
export function fixed(look: Look): Look {
  let next = look;
  // A colour can be too pale on two backgrounds, and one that moved can need another to move.
  for (let turn = 0; turn < 40; turn++) {
    const first = problemsOf(next).find(({ mode, role, fix }) => fix && next.values[mode][role] !== fix);
    if (!first) break;
    const { mode, role, fix } = first;
    next = { ...next, values: { ...next.values, [mode]: { ...next.values[mode], [role]: fix } } };
  }
  return next;
}

/** A new colour takes the place of the one set by hand before it. */
function without({ light, dark }: Look['values'], ...names: string[]): Look['values'] {
  const roles = names.flatMap((name) => [name, `on-${name}`, `${name}-text`, `${name}-soft`]);
  const kept = (values: Values) => Object.fromEntries(Object.entries(values).filter(([role]) => !roles.includes(role)));
  return { light: kept(light), dark: kept(dark) };
}
export const withColor = (look: Look, color: string): Look => ({
  ...look,
  color,
  values: without(look.values, 'primary', 'ring'),
});
export const withGrey = (look: Look, grey: GreyName): Look => ({
  ...look,
  grey,
  values: without(look.values, 'soft', 'quiet', 'line', 'edge'),
});
export const withStatus = (look: Look, status: Status, color: string): Look => ({
  ...look,
  status: { ...look.status, [status]: color },
  values: without(look.values, status),
});

const oneOf = <T>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)] as T;
// The Bangla and Arabic ones are for those who look for them.
const shuffledFonts = fonts.filter(({ kind }) => kind !== 'Bangla' && kind !== 'Arabic').map(({ list }) => list);

/** Another look, with what is locked as it was. */
export function shuffledFrom(look: Look, locks: Locks): Look {
  let next = look;
  if (!locks.color) next = withColor(next, oneOf(mainNames));
  if (!locks.grey) next = withGrey(next, oneOf(greyNames));
  if (!locks.status) for (const status of statuses) next = withStatus(next, status, start.status[status]);
  const { panelRadius, rowRadius, smallSize, largeSize } = next.own;
  // A new main number: its parts follow it again.
  const round = locks.radius ? { panelRadius, rowRadius } : {};
  const high = locks.size ? { smallSize, largeSize } : {};
  return {
    ...next,
    font: locks.font ? look.font : oneOf(shuffledFonts),
    headingFont: locks.headingFont ? look.headingFont : oneOf(shuffledFonts),
    radius: locks.radius ? look.radius : oneOf([0, 4, 8, 12, 16, 20]),
    corner: locks.corner ? look.corner : oneOf([0, 2, 4, 20]),
    size: locks.size ? look.size : oneOf([34, 38, 42, 46]),
    own: Object.fromEntries(Object.entries({ ...round, ...high }).filter(([, n]) => n !== undefined)),
  };
}

/** The colour picker knows only hex, and an own colour can be `oklch()`. */
export function hexOf(color: string): string {
  const known = parseColor(color);
  if (!known) return color;
  const parts = toLinear(fitScreen(known)).map((part) => {
    const v = clamp(part);
    return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
  });
  return `#${parts.map((part) => part.toString(16).padStart(2, '0')).join('')}`;
}
