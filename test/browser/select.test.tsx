import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Select } from '../../src/libraries/brishstack/select/index.js';
import { $, accessible, mount, noSidewaysScroll, settled, style } from './setup.js';

const Roast = (props: { class?: string; long?: boolean }) => (
  <div class={props.class ?? 'w-60 p-4'}>
    <Select.Root defaultValue="medium">
      <Select.Trigger aria-label="Roast" />
      <Select.Content>
        <Select.Item value="light">Light</Select.Item>
        <Select.Item value="medium">Medium</Select.Item>
        <Select.Item value="dark" disabled>
          Dark, sold out
        </Select.Item>
        {props.long ? (
          <Select.Item value="long">খুব ধীরে ভাজা এবং দীর্ঘ সময় ধরে ঠান্ডা করা বিশেষ কফি বিন, সীমিত সংস্করণ</Select.Item>
        ) : null}
      </Select.Content>
    </Select.Root>
  </div>
);
const trigger = () => $('[role=combobox]');
const list = () => $('[role=listbox]');
const corners = (el: Element) => {
  const s = style(el);
  return [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius];
};

test.each(['light', 'dark'] as const)('open, it is accessible in %s', async (theme) => {
  mount(() => <Roast />, theme);
  await userEvent.click(trigger());
  await accessible();
});

test('the list is as wide as its button and points at it; the chosen row has the check', async () => {
  mount(() => <Roast />);
  await userEvent.click(trigger());
  await settled();
  expect(list().offsetWidth).toBeGreaterThanOrEqual(trigger().offsetWidth);
  expect(Math.round(list().getBoundingClientRect().top - trigger().getBoundingClientRect().bottom)).toBe(6);
  expect(list().dataset.placement).toBe('bottom-start');
  expect(corners(list())).toEqual(['2px', '14px', '14px', '14px']);
  const checks = [...document.querySelectorAll('[role=option] svg')].map((el) => style(el).visibility);
  expect(checks).toEqual(['hidden', 'visible', 'hidden']);
});

test('no room below: the list opens above and points down', async () => {
  mount(() => <Roast class="absolute bottom-0 w-60 p-4" />);
  await userEvent.click(trigger());
  await settled();
  expect(list().dataset.placement).toBe('top-start');
  expect(corners(list())).toEqual(['14px', '14px', '14px', '2px']);
});

test('right to left: it points from the other side', async () => {
  document.documentElement.dir = 'rtl';
  mount(() => <Roast />);
  await userEvent.click(trigger());
  await settled();
  expect(corners(list())).toEqual(['14px', '2px', '14px', '14px']);
});

test('the keyboard chooses, and the row it is on is marked', async () => {
  mount(() => <Roast />);
  trigger().focus();
  await userEvent.keyboard('{Enter}');
  await settled();
  const row = document.activeElement as HTMLElement;
  expect(row.textContent).toBe('Medium');
  expect(style(row).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  await userEvent.keyboard('{ArrowUp}{Enter}');
  expect(trigger().textContent).toBe('Light');
});

test('long options wrap on a narrow screen', async () => {
  await page.viewport(320, 600);
  mount(() => <Roast long class="p-4" />);
  await userEvent.click(trigger());
  await settled();
  noSidewaysScroll();
  expect(list().getBoundingClientRect().right).toBeLessThanOrEqual(320);
  await userEvent.click($('[role=option]:last-child'));
  expect(trigger().scrollWidth).toBeLessThanOrEqual(trigger().clientWidth);
});
