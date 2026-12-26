// The numbers of a look: kept in pixels, and shown and typed in the unit of the theme.
import { type Look, type Part, parts } from './look.js';

/** `text` is the text size of the part, which `em` counts from: the same as in `createTheme`. */
export const amounts = {
  radius: { slide: [0, 24], least: 0, text: 15 },
  corner: { slide: [0, 24], least: 0, text: 15 },
  size: { slide: [32, 52], least: 24, text: 14 },
  panelRadius: { slide: [0, 34], least: 0, text: 15 },
  rowRadius: { slide: [0, 24], least: 0, text: 15 },
  smallSize: { slide: [24, 46], least: 24, text: 14 },
  largeSize: { slide: [32, 60], least: 24, text: 16 },
} as const;
export type Amounts = keyof typeof amounts;
type Unit = Look['unit'];

const isPart = (of: Amounts): of is Part => of !== 'radius' && of !== 'corner' && of !== 'size';
/** What a part has while it follows, as `createTheme` works it out. */
function following(look: Look, part: Part): number {
  const panel = Math.round(look.radius * 1.4);
  return {
    panelRadius: panel,
    rowRadius: Math.max(0, panel - 6),
    smallSize: Math.max(24, look.size - 6),
    largeSize: look.size + 6,
  }[part];
}
export const amountOf = (look: Look, of: Amounts) => (isPart(of) ? (look.own[of] ?? following(look, of)) : look[of]);

/** `undefined` lets a part follow again. */
export function withAmount(look: Look, of: Amounts, pixels: number | undefined): Look {
  if (!isPart(of)) return { ...look, [of]: pixels };
  const { [of]: _, ...others } = look.own;
  return { ...look, own: pixels === undefined ? others : { ...others, [of]: pixels } };
}

const pixelsIn = (of: Amounts, unit: Unit) => ({ px: 1, rem: 16, em: amounts[of].text })[unit];
export const shown = (of: Amounts, pixels: number, unit: Unit) =>
  String(Number((pixels / pixelsIn(of, unit)).toFixed(4)));

/** "1.5", "1,5rem", "1em" and "12px" may be typed whatever the unit is. Nothing for what is not a number. */
export function pixelsFrom(text: string, of: Amounts, unit: Unit): number | undefined {
  const [, number, typed = unit] = /^\s*(\d*[.,]?\d+)\s*(rem|em|px)?\s*$/i.exec(text) ?? [];
  if (!number) return undefined;
  const pixels = Number(number.replace(',', '.')) * pixelsIn(of, typed.toLowerCase() as Unit);
  return Math.min(100, Math.max(amounts[of].least, Math.round(pixels * 100) / 100));
}

export const steps = {
  radius: { None: 0, Small: 6, Medium: 10, Large: 16, Full: 24 },
  size: { Compact: 32, Normal: 38, Roomy: 44 },
} as const;
export type Stepped = keyof typeof steps;

/** The step a choice is on, or nothing when a number or a part was set by hand. */
export const stepOf = (look: Look, of: Stepped): string | undefined =>
  parts[of].some((part) => look.own[part] !== undefined)
    ? undefined
    : Object.entries(steps[of]).find(([, pixels]) => pixels === look[of])?.[0];

/** On a step, all its parts follow. */
export function withStep(look: Look, of: Stepped, step: string): Look {
  const pixels = Object.entries(steps[of]).find(([name]) => name === step)?.[1];
  if (pixels === undefined) return look;
  return parts[of].reduce((next: Look, part) => withAmount(next, part, undefined), { ...look, [of]: pixels });
}
