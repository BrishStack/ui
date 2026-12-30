import { expect, test } from 'vitest';
import { Button } from '../../src/libraries/brishstack/button/index.js';
import { Dialog } from '../../src/libraries/brishstack/dialog/index.js';
import { createTheme } from '../../src/theme/index.js';
import { ThemeScope } from '../../src/libraries/brishstack/theme-scope/index.js';
import { $, accessible, mount, settled, style } from './setup.js';

test.each([
  ['light', 'dark'],
  ['dark', 'light'],
] as const)(
  'a page in %s with a part in %s: that part looks like a whole page in its theme',
  async (pageTheme, part) => {
    const look = () => ['color', 'background-color'].map((p) => style($('#part')).getPropertyValue(p));
    const Part = () => (
      <ThemeScope class={part} id="part">
        Plain text <Button>Save</Button>
      </ThemeScope>
    );
    mount(() => <Part />, pageTheme);
    const { color, backgroundColor } = style(document.body);
    expect(look()[0]).not.toBe(color);
    expect(look()[1]).not.toBe(backgroundColor);
    await accessible();
    const inside = look();
    document.documentElement.className = part;
    expect([style(document.body).color, style(document.body).backgroundColor]).toEqual(inside);
  },
);

test('a scope with only a class of its own keeps the page theme', () => {
  mount(() => <ThemeScope class="p-4">Text</ThemeScope>, 'dark');
  expect(style($('main > div')).color).toBe(style(document.body).color);
});

test('the font of a theme shows in its part of the page, and in what is opened there', async () => {
  const sheet = document.body.appendChild(document.createElement('style'));
  sheet.textContent = `${createTheme({ font: 'Georgia, serif', selector: '.book' }).css}${createTheme({ selector: '.plain' }).css}`;
  mount(() => (
    <>
      <ThemeScope class="book" id="book">
        Text <Button>Save</Button>
        <Dialog.Root defaultOpen>
          <Dialog.Content>
            <Dialog.Title>Sizes</Dialog.Title>
            <p id="inside">Text</p>
          </Dialog.Content>
        </Dialog.Root>
        <ThemeScope class="font-mono" id="own">
          Text
        </ThemeScope>
      </ThemeScope>
      <div class="font-mono">
        <ThemeScope class="plain" id="plain">
          Text
        </ThemeScope>
      </div>
    </>
  ));
  await settled();
  const font = (selector: string) => style($(selector)).fontFamily;
  expect([font('#book'), font('#book button'), font('#inside')]).toEqual(Array(3).fill('Georgia, serif'));
  expect(font('[role=dialog] h2')).toBe('Georgia, serif');
  // A class still wins, and a theme that names no font leaves the one around it.
  expect(font('#own')).toMatch(/mono/i);
  expect(font('#plain')).toBe(font('#own'));
});

test("a brand's theme follows the nearest light or dark around it", () => {
  const { css, light, dark } = createTheme({ color: 'jade', selector: '.brand' });
  const sheet = document.body.appendChild(document.createElement('style'));
  sheet.textContent = css;
  // [the page, the part, on the brand element itself, what it should be]
  const cases = [
    ['light', '', '', light],
    ['dark', '', '', dark],
    ['light', 'dark', '', dark],
    ['dark', 'light', '', light],
    ['light', '', 'dark', dark],
    ['dark', '', 'light', light],
  ] as const;
  for (const [pageTheme, part, own, expected] of cases) {
    document.documentElement.className = pageTheme;
    const outer = document.body.appendChild(document.createElement('div'));
    outer.className = part;
    outer.innerHTML = `<div class="brand ${own}"></div>`;
    const value = style(outer.firstElementChild as Element)
      .getPropertyValue('--color-primary')
      .trim();
    expect(value, `${pageTheme} > ${part} > brand ${own}`).toBe(expected.primary);
  }
});
