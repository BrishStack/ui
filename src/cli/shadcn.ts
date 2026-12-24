import { contrast, nearest, parseColor } from '../theme/color.js';
import { createTheme, type ThemeOptions, type ThemeValues } from '../theme/index.js';

type Vars = Record<string, string>;

/** Their name for each of ours. The first that is there counts. */
const NAMES: [keyof ThemeValues, ...string[]][] = [
  ['canvas', 'background'],
  ['surface', 'card', 'background'],
  ['soft', 'muted', 'secondary'],
  ['ink', 'foreground'],
  ['quiet', 'muted-foreground'],
  ['line', 'border'],
  ['primary', 'primary'],
  ['on-primary', 'primary-foreground'],
  ['ring', 'ring'],
  ['danger', 'destructive'],
  ['on-danger', 'destructive-foreground'],
];

const hex = (rgb: number[]) =>
  `#${rgb
    .map((v) =>
      Math.round(Math.min(255, Math.max(0, v)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

/** Older themes write `221 83% 53%`. Those, `hsl()` and `rgb()` become hex, so that contrast can be checked. */
function color(value: string): string {
  const text = /^[\d.]+(deg)?\s+[\d.]+%\s+[\d.]+%/.test(value) ? `hsl(${value})` : value;
  const m = /^(hsl|rgb)a?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%?[\s,]+([\d.]+)%?\s*\)$/i.exec(text);
  if (!m) return text;
  const [a, b, c] = [Number(m[2]), Number(m[3]), Number(m[4])];
  if (m[1]?.toLowerCase() === 'rgb') return text.includes('%') ? text : hex([a, b, c]);
  const [s, l] = [b / 100, c / 100];
  const channel = (n: number) => {
    const k = (n + a / 30) % 12;
    return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return hex([channel(0), channel(8), channel(4)]);
}

/** The variables that `:root` and `.dark` set. */
function variables(css: string): { light: Vars; dark: Vars } {
  const found = { light: Object.create(null) as Vars, dark: Object.create(null) as Vars };
  for (const [, head = '', body = ''] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{};]+)\{([^{}]*)\}/g)) {
    const selectors = head.split(',').map((part) => part.trim());
    const into = selectors.includes(':root') ? found.light : selectors.includes('.dark') ? found.dark : undefined;
    if (into)
      for (const [, name = '', value = ''] of body.matchAll(/--([\w-]+)\s*:\s*([^;]+)/g)) into[name] = value.trim();
  }
  for (const vars of [found.light, found.dark]) {
    // `--ring: var(--primary)`. What is still a `var()` after that comes from elsewhere, and is left out.
    for (let depth = 0; depth < 5; depth++)
      for (const name of Object.keys(vars))
        vars[name] = (vars[name] as string).replace(/var\(--([\w-]+)\)/g, (all, other) => vars[other] ?? all);
    for (const name of Object.keys(vars)) if (vars[name]?.includes('var(')) delete vars[name];
  }
  return found;
}

function valuesFrom(vars: Vars, mode: 'light' | 'dark'): Partial<ThemeValues> | undefined {
  const values: Partial<ThemeValues> = {};
  for (const [ours, ...theirs] of NAMES) {
    const name = theirs.find((name) => vars[name]);
    if (name) values[ours] = color(vars[name] as string);
  }
  if (!Object.keys(values).length) return undefined;
  const all = { ...createTheme()[mode], ...values };
  if (values.primary && parseColor(values.primary))
    values['primary-text'] = nearest(
      values.primary,
      (c) => contrast(c, all.surface) >= 4.5 && contrast(c, all.soft) >= 4.5,
    );
  // Their input border is often too faint to see where the field is: the same tint, but strong enough.
  const input = vars.input && color(vars.input);
  values.edge = nearest(input && parseColor(input) ? input : all.edge, (c) => contrast(c, all.surface) >= 3);
  for (const role of ['primary', 'danger'] as const) {
    const fill = values[role];
    if (fill && !values[`on-${role}`])
      values[`on-${role}`] = ['#fff', 'oklch(14% 0 0)'].find((c) => contrast(c, fill) >= 4.5) ?? '#fff';
  }
  return values;
}

/** A shadcn theme with our names, and the names in it that have no place here. */
export function fromShadcn(css: string): { options: ThemeOptions; skipped: string[] } {
  const { light, dark } = variables(css);
  const values = { light: valuesFrom(light, 'light'), dark: valuesFrom(dark, 'dark') };
  if (!values.light && !values.dark)
    throw new Error('there is no shadcn theme in this file: no `:root` or `.dark` with values such as `--background`.');
  const options: ThemeOptions = {
    values: { ...(values.light && { light: values.light }), ...(values.dark && { dark: values.dark }) },
  };
  const radius = /^([\d.]+)(rem|em|px)?$/.exec(light.radius ?? '');
  if (radius) options.radius = Math.round(Number(radius[1]) * (radius[2]?.endsWith('em') ? 16 : 1));
  if (light['font-sans']) options.font = light['font-sans'];
  const used = new Set([...NAMES.flatMap(([, ...theirs]) => theirs), 'input', 'radius', 'font-sans']);
  const skipped = [...new Set([...Object.keys(light), ...Object.keys(dark)])].filter((name) => !used.has(name));
  return { options, skipped };
}
