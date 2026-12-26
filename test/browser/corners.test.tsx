import { expect, test } from 'vitest';
import { Checkbox } from '../../src/checkbox/index.js';
import { panel } from '../../src/internal/pointing.js';
import { Listbox } from '../../src/listbox/index.js';
import { NavigationMenu } from '../../src/navigation-menu/index.js';
import { SegmentedControl } from '../../src/segmented-control/index.js';
import { createTheme } from '../../src/theme/index.js';
import { Toolbar } from '../../src/toolbar/index.js';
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
      const wanted = Math.min(corner, Number.parseFloat(rest));
      expect(Number.parseFloat(points), `${name}, ${theme}`).toBeCloseTo(wanted);
    }
    const all = panelRadius ?? Math.round(radius * 1.4);
    for (const [placement, points] of [...Object.entries(nearest), ['menu', 'borderTopLeftRadius']] as const) {
      const look = style($(placement === 'menu' ? '[data-menu]' : `[data-placement=${placement}]`));
      for (const side of new Set(Object.values(nearest)))
        expect(Number.parseFloat(look[side]), `${placement} ${side}, ${theme}`).toBeCloseTo(
          side === points ? Math.min(corner, all) : all,
        );
    }
  }
});
