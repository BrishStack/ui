import { expect, test } from 'vitest';
import { Checkbox } from '../../src/libraries/brishstack/checkbox/index.js';
import { mount } from './setup.js';

const places = () =>
  [...document.querySelectorAll('[data-line], [data-line] > *, [role=checkbox]')].map((e) => {
    const { x, y, width, height } = e.getBoundingClientRect();
    return [x, y, width, height];
  });

test('Checkbox: nothing moves when it is checked, with a label or in a line of text', async () => {
  mount(() => (
    <>
      <div data-line="">
        <Checkbox>Gift</Checkbox>
      </div>
      <p data-line="">
        <span>Before</span> <Checkbox aria-label="Alone" class="inline-grid" /> <span>after</span>
      </p>
    </>
  ));
  const before = places();
  for (const box of document.querySelectorAll<HTMLElement>('[role=checkbox]')) box.click();
  await new Promise((r) => requestAnimationFrame(r));
  expect(document.querySelectorAll('[role=checkbox][data-state=checked]').length).toBe(2);
  expect(places()).toEqual(before);
});
