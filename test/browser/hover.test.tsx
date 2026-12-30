import { signal } from '@brishstack/js';
import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import { Button } from '../../src/libraries/brishstack/button/index.js';
import { contrast, createTheme, greyNames, mainNames, type ThemeOptions } from '../../src/theme/index.js';
import { ThemeScope } from '../../src/libraries/brishstack/theme-scope/index.js';
import { Toggle } from '../../src/libraries/brishstack/toggle/index.js';
import { $, mount, settled, style } from './setup.js';

const canvas = document
  .createElement('canvas')
  .getContext('2d', { willReadFrequently: true }) as CanvasRenderingContext2D;
/** Any colour as the browser paints it. */
const hex = (color: string) => {
  canvas.fillStyle = color;
  canvas.fillRect(0, 0, 1, 1);
  return `#${[...canvas.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};

/** What the stylesheet says for `selector`. A script cannot hover, so the test puts it on the element itself. */
function declared(selector: string): string {
  const find = (rules: CSSRuleList): string | undefined => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule && rule.selectorText === selector) return rule.style.backgroundColor;
      const inside = 'cssRules' in rule && find(rule.cssRules as CSSRuleList);
      if (inside) return inside;
    }
    return undefined;
  };
  for (const sheet of document.styleSheets) {
    const found = find(sheet.cssRules);
    if (found) return found;
  }
  throw new Error(`no rule for ${selector}`);
}

/** The text, the fill, and the fill on hover, of one button in one theme. */
function look(options: ThemeOptions, mode: 'light' | 'dark', button: string) {
  const sheet = document.body.appendChild(document.createElement('style'));
  sheet.textContent = createTheme({ ...options, selector: '.brand' }).css;
  const scope = document.body.appendChild(document.createElement('div'));
  scope.className = `brand ${mode}`;
  scope.innerHTML = `<button class="btn ${button}" style="transition: none">Save</button>`;
  const el = scope.firstElementChild as HTMLElement;
  const [text, rest] = [hex(style(el).color), hex(style(el).backgroundColor)];
  el.style.backgroundColor = declared(`.${button}:hover`);
  const hover = hex(style(el).backgroundColor);
  sheet.remove();
  scope.remove();
  return { text, rest, hover };
}

/** Text stays readable on hover, and the hover can be seen. */
function faults(name: string, options: ThemeOptions, button: string): string[] {
  return (['light', 'dark'] as const).flatMap((mode) => {
    const { text, rest, hover } = look(options, mode, button);
    const [read, seen] = [contrast(text, hover), contrast(rest, hover)];
    return read >= 4.5 && seen >= 1.1 ? [] : [`${mode} ${name}: text ${read.toFixed(2)}, change ${seen.toFixed(2)}`];
  });
}

// Bright, near white, near black, and those whose text is dark in light, or white in dark.
const own = [
  '#ffeb3b',
  '#fefefe',
  '#010101',
  '#00ff00',
  '#0000ff',
  '#ff6600',
  '#808080',
  '#7c2d92',
  '#001f3f',
  '#3a3a3a',
  '#c8c8c8',
  '#b9c4d0',
];

test('the main button stays readable on hover, in every colour', () => {
  expect(['black', ...mainNames, ...own].flatMap((color) => faults(color, { color }, 'btn-primary'))).toEqual([]);
});

test('the danger and secondary buttons stay readable on hover', () => {
  expect([...mainNames, ...own].flatMap((danger) => faults(danger, { status: { danger } }, 'btn-danger'))).toEqual([]);
  expect(greyNames.flatMap((grey) => faults(grey, { grey }, 'btn-secondary'))).toEqual([]);
});

test('the main button of the black theme looks as it was approved, on a real hover', async () => {
  const fills = {
    light: 'color-mix(in oklab, oklch(14% 0 0) 88%, #fff)',
    dark: 'color-mix(in oklab, oklch(97% 0 0) 88%, oklch(14% 0 0))',
  };
  const [part, setPart] = signal('');
  mount(() => (
    <ThemeScope class={part()}>
      <Button variant="primary">Save</Button>
    </ThemeScope>
  ));
  for (const [page, inside, mode] of [
    ['light', '', 'light'],
    ['dark', '', 'dark'],
    ['light', 'dark', 'dark'],
    ['dark', 'light', 'light'],
  ] as const) {
    document.documentElement.className = page;
    setPart(inside);
    await userEvent.hover($('main button'));
    await settled();
    expect(hex(style($('main button')).backgroundColor), `${page} > ${inside}`).toBe(hex(fills[mode]));
    await userEvent.unhover($('main button'));
  }
});

test('a button with a border shows a hover, and not while it is disabled', async () => {
  mount(() => (
    <>
      <Button>Cancel</Button>
      <Toggle>Bold</Toggle>
      <Button disabled>Sold out</Button>
    </>
  ));
  const fill = (name: string) => hex(style(byText(name)).backgroundColor);
  const byText = (name: string) => [...document.querySelectorAll('main button')].find((e) => e.textContent === name)!;
  for (const name of ['Cancel', 'Bold']) {
    const rest = fill(name);
    await userEvent.hover(byText(name));
    await settled();
    expect(contrast(rest, fill(name)), name).toBeGreaterThan(1.05);
    await userEvent.unhover(byText(name));
  }
  const rest = fill('Sold out');
  await userEvent.hover(byText('Sold out'), { force: true });
  await settled();
  expect(fill('Sold out')).toBe(rest);
});
