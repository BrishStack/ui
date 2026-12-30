import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Button } from '../../src/libraries/brishstack/button/index.js';
import { Dialog } from '../../src/libraries/brishstack/dialog/index.js';
import { ThemeScope } from '../../src/libraries/brishstack/theme-scope/index.js';
import { $, accessible, mount, noSidewaysScroll, settled, style } from './setup.js';

const Example = (props: { lines?: number }) => (
  <Dialog.Root>
    <Dialog.Trigger as={Button}>Edit profile</Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>Edit profile</Dialog.Title>
      <Dialog.Description>Everyone on the team sees this.</Dialog.Description>
      <Dialog.Body>
        <input aria-label="Name" />
        {Array.from({ length: props.lines ?? 0 }, (_, i) => (
          <p>Line {i}</p>
        ))}
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Close as={Button}>Cancel</Dialog.Close>
        <Dialog.Close as={Button} variant="primary">
          Save changes
        </Dialog.Close>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Root>
);
const box = () => $('[role=dialog]').getBoundingClientRect();

test.each(['light', 'dark'] as const)('open, it is accessible in %s', async (theme) => {
  mount(() => <Example />, theme);
  await userEvent.click($('button'));
  await accessible();
});

test('it is centred, over a backdrop, and closes with Escape', async () => {
  mount(() => <Example />);
  await userEvent.click($('button'));
  await settled();
  const { left, right, top, bottom } = box();
  expect(Math.abs(left - (innerWidth - right))).toBeLessThan(20);
  expect(Math.abs(top - (innerHeight - bottom))).toBeLessThan(2);
  expect($('[data-part=overlay]').getBoundingClientRect().height).toBe(innerHeight);
  await userEvent.keyboard('{Escape}');
  await expect.poll(() => $('[role=dialog]')).toBeNull();
  expect(document.activeElement).toBe($('button'));
});

test('taller than the screen: the body scrolls, the title and buttons stay', async () => {
  await page.viewport(320, 480);
  mount(() => <Example lines={60} />);
  await userEvent.click($('button'));
  await settled();
  noSidewaysScroll();
  expect(box().top).toBeGreaterThanOrEqual(0);
  expect(box().bottom).toBeLessThanOrEqual(480);
  const last = [...document.querySelectorAll('[role=dialog] button')].at(-2) as HTMLElement;
  expect(last.textContent).toBe('Save changes');
  expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(480);
  expect($('[role=dialog] h2').getBoundingClientRect().top).toBeGreaterThan(0);
  const body = $('[role=dialog] p + div, [role=dialog] input').closest('div') as HTMLElement;
  expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
});

test('the title does not run under the close button', async () => {
  await page.viewport(320, 600);
  mount(() => (
    <Dialog.Root defaultOpen>
      <Dialog.Content>
        <Dialog.Title>আপনার অ্যাকাউন্ট এবং সমস্ত তথ্য চিরতরে মুছে ফেলবেন?</Dialog.Title>
        <Dialog.Description>No way back.</Dialog.Description>
      </Dialog.Content>
    </Dialog.Root>
  ));
  await settled();
  const range = document.createRange();
  range.selectNodeContents($('h2'));
  const close = $('[data-part=close]').getBoundingClientRect();
  for (const line of range.getClientRects()) expect(line.right <= close.left || line.top >= close.bottom).toBe(true);
});

test('inside a dark ThemeScope on a light page, the dialog is dark', async () => {
  mount(() => (
    <ThemeScope class="dark">
      <Example />
    </ThemeScope>
  ));
  const page = style(document.body).backgroundColor;
  await userEvent.click($('button'));
  await settled();
  expect(style($('[role=dialog]')).backgroundColor).not.toBe(page);
  await accessible();
});
