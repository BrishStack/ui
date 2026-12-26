import { expect, test } from 'vitest';
import { Checkbox } from '../../src/checkbox/index.js';
import { Listbox } from '../../src/listbox/index.js';
import { SegmentedControl } from '../../src/segmented-control/index.js';
import { createTheme } from '../../src/theme/index.js';
import { Toolbar } from '../../src/toolbar/index.js';
import { $, mount, style } from './setup.js';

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

test('The corner that points is never rounder than the other corners, whatever the theme', () => {
  mount(() => (
    <>
      <Checkbox defaultChecked>Gift</Checkbox>
      <Listbox.Root aria-label="Days" type="multiple" defaultValue={['mon']}>
        <Listbox.Item value="mon">Monday</Listbox.Item>
      </Listbox.Root>
      <Listbox.Root aria-label="Size" defaultValue="m">
        <Listbox.Item value="m">Medium</Listbox.Item>
      </Listbox.Root>
      <SegmentedControl.Root aria-label="View" defaultValue="day">
        <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
      </SegmentedControl.Root>
      <Toolbar.Root aria-label="Text">
        <Toolbar.Button aria-pressed="true">Bold</Toolbar.Button>
      </Toolbar.Root>
    </>
  ));
  const parts = {
    checkbox: '[role=checkbox]',
    option: '[aria-label=Size] [role=option]',
    'box of an option': '[role=option] > span',
    segment: '[role=radio]',
    tool: '[role=toolbar] button',
  };
  for (const [radius, corner] of [
    [10, 2],
    [10, 10],
    [5, 5],
    [16, 16],
    [24, 20],
    [0, 0],
  ] as const) {
    const vars = /--radius-(\w+): ([^;]+);/g;
    for (const [, name, value] of createTheme({ radius, corner }).css.matchAll(vars))
      document.documentElement.style.setProperty(`--radius-${name}`, value as string);
    for (const [name, selector] of Object.entries(parts)) {
      const { borderEndEndRadius: points, borderStartStartRadius: rest } = style($(selector));
      const wanted = Math.min(corner, Number.parseFloat(rest));
      expect(Number.parseFloat(points), `${name}, radius ${radius}, corner ${corner}`).toBeCloseTo(wanted);
    }
  }
});
