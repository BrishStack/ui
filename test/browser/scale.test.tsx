import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { Advanced } from '../../docs/sample/advanced.js';
import { Basics } from '../../docs/sample/basics.js';
import { Display } from '../../docs/sample/display.js';
import { Panels } from '../../docs/sample/panels.js';
import { Button, Calendar, IconButton, Input, Select, TagsInput } from '../../src/index.js';
import { createTheme } from '../../src/theme/index.js';
import { ThemeScope } from '../../src/theme-scope/index.js';
import { $, accessible, mount, noSidewaysScroll, settled, style } from './setup.js';

const views = { Basics, Panels, Display, Advanced };
const everything = () => [...document.querySelectorAll('main *')] as HTMLElement[];

test.each(Object.keys(views) as (keyof typeof views)[])(
  '%s: at the usual text size, rem looks exactly as pixels do',
  async (name) => {
    const View = views[name];
    const sheet = document.body.appendChild(document.createElement('style'));
    sheet.textContent = createTheme({ unit: 'px', selector: '.pixels' }).css;
    mount(() => (
      <ThemeScope>
        <View />
      </ThemeScope>
    ));
    await settled();
    const look = () =>
      everything().map((el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        const { borderStartStartRadius, borderEndEndRadius } = style(el);
        return [el.tagName, x, y, width, height, borderStartStartRadius, borderEndEndRadius].join(' ');
      });
    const rem = look();
    ($('main > div') as HTMLElement).classList.add('pixels');
    expect(style($('main > div')).getPropertyValue('--ui-control')).toBe('38px');
    expect(look()).toEqual(rem);
  },
);

/** Text that is cut above or below, or sticks out of its button or field. */
const cut = () =>
  everything().flatMap((el) => {
    if (!el.matches('button, a, input, select, textarea, [role=combobox], [role=option], [role=tab], label, td, th'))
      return [];
    if (!el.checkVisibility() || el.closest('.sr-only')) return [];
    const box = el.getBoundingClientRect();
    if (el.matches('input, select'))
      return box.height + 0.5 >= Number.parseFloat(style(el).fontSize) * 1.2 || box.height < 3 ? [] : [el.outerHTML];
    const range = document.createRange();
    range.selectNodeContents(el);
    const text = range.getBoundingClientRect();
    return text.top >= box.top - 1.5 && text.bottom <= box.bottom + 1.5 ? [] : [el.outerHTML.slice(0, 200)];
  });

test.each(
  [20, 32].flatMap((size) => (Object.keys(views) as (keyof typeof views)[]).map((name) => [size, name] as const)),
)('text of %i px: %s grows, and nothing is cut', async (size, name) => {
  const View = views[name];
  mount(() => <View />);
  const before = cut();
  document.documentElement.style.fontSize = `${size}px`;
  await settled();
  expect(cut()).toEqual(before);
  noSidewaysScroll();
});

test.each([10, 16, 20, 32])('text of %i px: controls in one row keep one height, of 24 px or more', async (size) => {
  document.documentElement.style.fontSize = `${size}px`;
  mount(() => (
    <div class="flex items-start gap-2">
      <Button>Save</Button>
      <IconButton label="Save">x</IconButton>
      <Input aria-label="Name" class="w-20" />
      <Select.Root defaultValue="a">
        <Select.Trigger aria-label="Roast" class="w-30" />
        <Select.Content>
          <Select.Item value="a">Light</Select.Item>
        </Select.Content>
      </Select.Root>
      <TagsInput aria-label="Tags" class="w-30" />
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
    </div>
  ));
  const row = [...$('main > div').children].map((el) => Math.round(el.getBoundingClientRect().height * 10) / 10);
  const height = (n: number) => Math.max(24, (n / 16) * size);
  const wanted = [...Array(5).fill(height(38)), height(32), height(44)] as number[];
  // Half a pixel more is the tags' own text, when the text is that small.
  for (const [i, h] of wanted.entries()) expect(Math.abs((row[i] ?? 0) - h), `${row}`).toBeLessThanOrEqual(0.5);
  await accessible();
});

test('a Calendar grows with the text, and its names stay apart', async () => {
  await page.viewport(700, 800);
  document.documentElement.style.fontSize = '32px';
  mount(() => <Calendar defaultValue={{ year: 2026, month: 12, day: 29 }} locale="en-GB" />);
  await settled();
  expect(style($('th')).fontSize).toBe('26px');
  expect([...document.querySelectorAll('th')].filter((th) => th.scrollWidth > th.clientWidth)).toEqual([]);
  expect(cut()).toEqual([]);
});
