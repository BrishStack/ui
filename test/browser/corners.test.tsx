import { expect, test } from 'vitest';
import { Carousel } from '../../src/libraries/brishstack/carousel/index.js';
import { Checkbox } from '../../src/libraries/brishstack/checkbox/index.js';
import { panel } from '../../src/internal/pointing.js';
import { Listbox } from '../../src/libraries/brishstack/listbox/index.js';
import { NavigationMenu } from '../../src/libraries/brishstack/navigation-menu/index.js';
import { RadioGroup } from '../../src/libraries/brishstack/radio-group/index.js';
import { SegmentedControl } from '../../src/libraries/brishstack/segmented-control/index.js';
import { Stepper } from '../../src/libraries/brishstack/stepper/index.js';
import { Switch } from '../../src/libraries/brishstack/switch/index.js';
import { Tabs } from '../../src/libraries/brishstack/tabs/index.js';
import { createTheme } from '../../src/theme/index.js';
import { Toolbar } from '../../src/libraries/brishstack/toolbar/index.js';
import { $, mount, settled, style } from './setup.js';

/** Where a panel opens, and the corner nearest to its control. */
const nearest = {
  'bottom-start': 'borderTopLeftRadius',
  'bottom-end': 'borderTopRightRadius',
  'top-start': 'borderBottomLeftRadius',
  'top-end': 'borderBottomRightRadius',
  'right-start': 'borderTopLeftRadius',
  'right-end': 'borderBottomLeftRadius',
  'left-start': 'borderTopRightRadius',
  'left-end': 'borderBottomRightRadius',
} as const;

test('The title of a step of Stepper stands level with its number', () => {
  mount(() => <Stepper current={1} aria-label="Order" steps={[{ title: 'Basket', description: '3 items' }]} />);
  const [number, words] = $('li').children;
  const middle = (el: Element) => (el.getBoundingClientRect().top + el.getBoundingClientRect().bottom) / 2;
  expect(Math.abs(middle(number!) - middle(words!.firstElementChild!))).toBeLessThanOrEqual(1);
});

test('The corner that points is never rounder than the other corners, whatever the theme', async () => {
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
      <NavigationMenu.Root aria-label="Main">
        <NavigationMenu.List>
          <NavigationMenu.Item value="shop">
            <NavigationMenu.Trigger>Shop</NavigationMenu.Trigger>
            <NavigationMenu.Content data-menu="">
              <NavigationMenu.Card href="#pots" title="Pots" />
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>
      {Object.keys(nearest).map((placement) => (
        <div class={panel} data-placement={placement}>
          Panel
        </div>
      ))}
    </>
  ));
  const parts = {
    checkbox: '[role=checkbox]',
    option: '[aria-label=Size] [role=option]',
    'box of an option': '[role=option] > span',
    segment: '[role=radio]',
    tool: '[role=toolbar] button',
  };
  $('nav button').click();
  await settled();
  for (const [radius, corner, panelRadius] of [
    [10, 2],
    [10, 10],
    [5, 5],
    [16, 16],
    [24, 20],
    [24, 24],
    [0, 0],
    [16, 12, 4],
    [10, 2, 0],
    [4, 4, 30],
  ] as const) {
    const theme = `radius ${radius}, corner ${corner}, panel ${panelRadius}`;
    const vars = /--radius-(\w+): ([^;]+);/g;
    for (const [, name, value] of createTheme({ radius, corner, panelRadius }).css.matchAll(vars))
      document.documentElement.style.setProperty(`--radius-${name}`, value as string);
    for (const [name, selector] of Object.entries(parts)) {
      const { borderEndEndRadius: points, borderStartStartRadius: rest } = style($(selector));
      const wanted = corner < radius ? Math.min(corner, Number.parseFloat(rest)) : Number.parseFloat(rest);
      expect(Number.parseFloat(points), `${name}, ${theme}`).toBeCloseTo(wanted);
    }
    const all = panelRadius ?? Math.round(radius * 1.4);
    for (const [placement, points] of [...Object.entries(nearest), ['menu', 'borderTopLeftRadius']] as const) {
      const look = style($(placement === 'menu' ? '[data-menu]' : `[data-placement=${placement}]`));
      for (const side of new Set(Object.values(nearest)))
        expect(Number.parseFloat(look[side]), `${placement} ${side}, ${theme}`).toBeCloseTo(
          side === points && corner < radius ? Math.min(corner, all) : all,
        );
    }
  }
});

/** The corners as they are drawn: a browser makes all of them smaller when two do not fit on one side. */
function drawn(element: Element): { rest: number; points: number } {
  const look = style(element);
  const [start, end] = [look.borderStartStartRadius, look.borderEndEndRadius].map(Number.parseFloat) as [
    number,
    number,
  ];
  const { offsetWidth, offsetHeight } = element as HTMLElement;
  const fits = Math.min(1, Math.min(offsetWidth, offsetHeight) / Math.max(start * 2, start + end));
  return { rest: start * fits, points: end * fits };
}

test('Round parts follow the corner of the theme, and are all round when every corner is', async () => {
  mount(() => (
    <>
      <RadioGroup.Root aria-label="Size" defaultValue="m">
        <RadioGroup.Item value="m">Medium</RadioGroup.Item>
      </RadioGroup.Root>
      <Switch defaultChecked>Gift</Switch>
      <Stepper steps={[{ title: 'Cart' }, { title: 'Pay' }]} current={1} />
      <Carousel.Root aria-label="Pots" class="w-60">
        <Carousel.Slide>One</Carousel.Slide>
        <Carousel.Slide>Two</Carousel.Slide>
      </Carousel.Root>
    </>
  ));
  await settled();
  const parts = {
    radio: '[role=radio] > span',
    switch: '[role=switch]',
    'thumb of a switch': '[role=switch] > *',
    step: '[aria-current=step] > span',
    dot: '[data-part=dots] > [data-state=active]',
  };
  for (const [radius, corner] of [
    [10, 2],
    [16, 5],
    [16, 24],
    [10, 10],
    [4, 4],
    [2, 2],
    [0, 0],
    [10, 0],
  ] as const) {
    for (const [, name, value] of createTheme({ radius, corner }).css.matchAll(/--radius-(\w+): ([^;]+);/g))
      document.documentElement.style.setProperty(`--radius-${name}`, value as string);
    for (const [name, selector] of Object.entries(parts)) {
      const half = ($(selector) as HTMLElement).offsetHeight / 2;
      const { rest, points } = drawn($(selector));
      const theme = `${name}, radius ${radius}, corner ${corner}`;
      expect(rest, theme).toBeCloseTo(half, 0);
      expect(points, theme).toBeCloseTo(corner >= radius ? half : Math.min(corner, half), 0);
    }
  }
});

test('Only the lower end corner of the open Tab follows the corner of the theme', () => {
  mount(() => (
    <Tabs.Root defaultValue="a">
      <Tabs.List aria-label="Tea">
        <Tabs.Trigger value="a">Details</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="a">Mint</Tabs.Content>
    </Tabs.Root>
  ));
  for (const [radius, corner] of [
    [10, 2],
    [16, 7],
    [24, 24],
    [10, 0],
  ] as const) {
    for (const [, name, value] of createTheme({ radius, corner }).css.matchAll(/--radius-(\w+): ([^;]+);/g))
      document.documentElement.style.setProperty(`--radius-${name}`, value as string);
    const look = style($('[role=tab]'));
    const corners = [look.borderStartStartRadius, look.borderEndEndRadius, look.borderEndStartRadius];
    expect(corners.map(Number.parseFloat), `radius ${radius}, corner ${corner}`).toEqual([radius, corner, radius]);
  }
});
