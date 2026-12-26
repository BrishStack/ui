// OKLCH and contrast, the little of it a theme needs.
type Rgb = [number, number, number];
export interface Oklch {
  l: number;
  c: number;
  h: number;
}

/** The statuses, and the colour each has when a theme does not say. */
export const STATUS = { danger: 'chili', success: 'leaf', warning: 'mango', info: 'cobalt' } as const;

const linear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

function toOklch([r, g, b]: Rgb): Oklch {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const c = Math.hypot(A, B);
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    c: c < 1e-4 ? 0 : c,
    h: c < 1e-4 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360,
  };
}

export function toLinear({ l: L, c, h }: Oklch): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

export const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** The colour with only as much of its chroma as a screen (sRGB) can show. */
export function fitScreen(color: Oklch): Oklch {
  const shows = (c: number) => toLinear({ ...color, c }).every((v) => v >= -1e-4 && v <= 1.0001);
  if (shows(color.c)) return color;
  let low = 0;
  let high = color.c;
  for (let i = 0; i < 20; i++) {
    const mid = (low + high) / 2;
    if (shows(mid)) low = mid;
    else high = mid;
  }
  return { ...color, c: low };
}

/** A hex colour or `oklch(l c h)`; null for anything else. */
export function parseColor(text: string): Oklch | null {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim())?.[1];
  if (hex) {
    const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex;
    return toOklch([0, 2, 4].map((i) => linear(Number.parseInt(full.slice(i, i + 2), 16) / 255)) as Rgb);
  }
  const m = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*\)$/i.exec(text.trim());
  if (!m) return null;
  const [l, c, h] = [Number(m[1]) / (m[2] ? 100 : 1), Number(m[3]), Number(m[4])];
  return l <= 1 && c <= 0.5 && Number.isFinite(h) ? { l, c, h: h % 360 } : null;
}

const round = (n: number, digits: number) => String(Number(n.toFixed(digits)));
export const formatColor = ({ l, c, h }: Oklch) => `oklch(${round(l * 100, 2)}% ${round(c, 4)} ${round(h, 2)})`;

function luminance(text: string): number {
  const color = parseColor(text);
  if (!color) return Number.NaN;
  const [r, g, b] = toLinear(color).map(clamp) as Rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The WCAG contrast of two colours, from 1 to 21. `NaN` when one is not a hex or `oklch()` colour. */
export function contrast(a: string, b: string): number {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** `color` at the nearest lightness that passes `test`, with the same hue. */
export function nearest(color: string, test: (candidate: string) => boolean): string {
  if (test(color)) return color;
  const base = parseColor(color) as Oklch;
  for (let step = 0.005; step <= 1; step += 0.005)
    for (const l of [base.l - step, base.l + step]) {
      if (l < 0 || l > 1) continue;
      const candidate = formatColor(fitScreen({ ...base, l }));
      if (test(candidate)) return candidate;
    }
  return color;
}
