import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Panels } from '../../docs/sample/panels.js';
import {
  Button,
  createToaster,
  Drawer,
  MultiSelect,
  Sheet,
  ThemeScope,
  Toaster,
} from '../../src/libraries/brishstack/index.js';
import { $, accessible, mount, noSidewaysScroll, settled, style } from './setup.js';

const button = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('button, a')].find(
    (el) => el.textContent?.trim() === name || el.getAttribute('aria-label') === name,
  ) as HTMLElement;
const corners = (el: Element) => {
  const s = style(el);
  return [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius];
};
const shown = async (selector: string) => {
  await expect.poll(() => $(selector)).not.toBeNull();
  await settled();
  return $(selector);
};
const inside = (el: Element) => {
  const r = el.getBoundingClientRect();
  expect(r.left).toBeGreaterThanOrEqual(0);
  expect(r.top).toBeGreaterThanOrEqual(0);
  expect(Math.floor(r.right)).toBeLessThanOrEqual(innerWidth);
  expect(Math.floor(r.bottom)).toBeLessThanOrEqual(innerHeight);
};

test.each([
  ['light', 1000],
  ['dark', 1000],
  ['light', 320],
] as const)('closed, in %s at %i px: accessible, and nothing sticks out', async (theme, width) => {
  await page.viewport(width, 700);
  mount(() => <Panels />, theme);
  await accessible();
  noSidewaysScroll();
});

/** How each one opens, and what it opens. */
const openers: [name: string, open: () => Promise<unknown>, panel: string][] = [
  ['AlertDialog', () => userEvent.click(button('Leave')), '[role=alertdialog]'],
  ['ConfirmDialog', () => userEvent.click(button('Delete')), '[role=alertdialog]'],
  ['Sheet', () => userEvent.click(button('Filters')), '[role=dialog]'],
  ['Drawer', () => userEvent.click(button('Basket')), '[role=dialog]'],
  ['Toast', () => userEvent.click(button('Send')), 'ol > li'],
  ['Popover', () => userEvent.click(button('Share')), '[role=dialog]'],
  ['Tooltip', () => userEvent.hover(button('Copy link')), '[role=tooltip]'],
  ['HoverCard', () => userEvent.hover(button('@nadia')), '[data-hover-card]'],
  ['DropdownMenu', () => userEvent.click(button('Order')), '[role=menu]'],
  ['SplitButton', () => userEvent.click(button('More ways to publish')), '[role=menu]'],
  ['Menubar', () => userEvent.click(button('View')), '[role=menu]'],
  ['ContextMenu', () => userEvent.click($('.border-dashed'), { button: 'right' }), '[role=menu]'],
  ['Combobox', () => userEvent.type($('input[role=combobox]'), 'dar'), '[role=listbox]:not([aria-label=Size])'],
  ['MultiSelect', () => userEvent.click($('button[role=combobox]')), '[role=dialog]'],
];
test.each(openers)('%s, open: accessible in light and dark', async (_, open, panel) => {
  mount(() => <Panels />);
  await open();
  inside(await shown(panel));
  await accessible();
  document.documentElement.className = 'dark';
  await accessible();
});

test.each(openers)('%s, opened on a phone, stays on the screen', async (_, open, panel) => {
  await page.viewport(320, 700);
  mount(() => <Panels />);
  await open();
  inside(await shown(panel));
  noSidewaysScroll();
});

test('panels leave a gap and point at what opened them', async () => {
  mount(() => <Panels />);
  await userEvent.click(button('Order'));
  const menu = await shown('[role=menu]');
  expect(Math.round(menu.getBoundingClientRect().top - button('Order').getBoundingClientRect().bottom)).toBe(6);
  expect(corners(menu)).toEqual(['2px', '14px', '14px', '14px']);
  await userEvent.keyboard('{Escape}');
  await expect.poll(() => $('[role=menu]')).toBeNull();
  await userEvent.click(button('More ways to publish'));
  const more = await shown('[role=menu]');
  expect(corners(more)).toEqual(['14px', '2px', '14px', '14px']);
  expect(more.getBoundingClientRect().right).toBeCloseTo(
    button('More ways to publish').getBoundingClientRect().right,
    0,
  );
});

test('a tooltip points down at its button, from its own start', async () => {
  mount(() => (
    <div class="pt-20">
      <Panels />
    </div>
  ));
  await userEvent.hover(button('Copy link'));
  expect(corners(await shown('[role=tooltip]'))).toEqual(['10px', '10px', '10px', '2px']);
});

test('the halves of a SplitButton are one shape', () => {
  mount(() => <Panels />);
  expect(corners(button('Publish'))).toEqual(['10px', '0px', '0px', '10px']);
  expect(corners(button('More ways to publish'))).toEqual(['0px', '10px', '2px', '0px']);
});

test('a submenu opens beside its row, and the row stays marked', async () => {
  mount(() => <Panels />);
  await userEvent.click(button('Order'));
  await shown('[role=menu]');
  const parent = [...document.querySelectorAll<HTMLElement>('[role=menuitem]')].find((el) =>
    el.textContent?.startsWith('Move to'),
  ) as HTMLElement;
  await userEvent.hover(parent);
  await expect.poll(() => document.querySelectorAll('[role=menu]').length).toBe(2);
  await settled();
  const sub = document.querySelectorAll('[role=menu]')[1] as HTMLElement;
  expect(sub.getBoundingClientRect().left).toBeGreaterThan(parent.getBoundingClientRect().left + 50);
  expect(corners(sub)[0]).toBe('2px');
  expect(style(parent).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
});

test.each(['ltr', 'rtl'])('on a phone a submenu opens under its row, on the screen, %s', async (dir) => {
  await page.viewport(320, 700);
  document.documentElement.dir = dir;
  mount(() => <Panels />);
  await userEvent.click(button('Order'));
  await shown('[role=menu]');
  const parent = [...document.querySelectorAll<HTMLElement>('[role=menuitem]')].find((el) =>
    el.textContent?.startsWith('Move to'),
  ) as HTMLElement;
  await userEvent.click(parent);
  await expect.poll(() => document.querySelectorAll('[role=menu]').length).toBe(2);
  await settled();
  const sub = document.querySelectorAll('[role=menu]')[1] as HTMLElement;
  inside(sub);
  expect(sub.getBoundingClientRect().top).toBeCloseTo(parent.getBoundingClientRect().bottom, 0);
  await accessible();
});

test.each([
  ['ltr', 'end', 'right'],
  ['rtl', 'end', 'left'],
  ['ltr', 'start', 'left'],
  ['rtl', 'start', 'right'],
] as const)('Sheet in %s: %s is the %s side, full height, round only inside', async (dir, side, edge) => {
  document.documentElement.dir = dir;
  mount(() => (
    <Sheet.Root defaultOpen>
      <Sheet.Content side={side}>
        <Sheet.Title>Filters</Sheet.Title>
      </Sheet.Content>
    </Sheet.Root>
  ));
  const sheet = await shown('[role=dialog]');
  const r = sheet.getBoundingClientRect();
  expect(Math.round(edge === 'left' ? r.left : innerWidth - r.right)).toBe(0);
  expect(Math.round(r.height)).toBe(innerHeight);
  expect(corners(sheet)).toEqual(edge === 'right' ? ['14px', '0px', '0px', '14px'] : ['0px', '14px', '14px', '0px']);
});

const Basket = () => (
  <Drawer.Root>
    <Drawer.Trigger as={Button}>Basket</Drawer.Trigger>
    <Drawer.Content>
      <Drawer.Title>Your basket</Drawer.Title>
      <div class="h-60" />
    </Drawer.Content>
  </Drawer.Root>
);
/** Pulls the handle down with the events a finger makes. */
const pull = (distance: number) => {
  const handle = $('[data-part=handle]');
  const { left, top, width } = handle.getBoundingClientRect();
  const at = (type: string, y: number) =>
    handle.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        clientX: left + width / 2,
        clientY: top + 10 + y,
      }),
    );
  handle.setPointerCapture = () => {};
  at('pointerdown', 0);
  at('pointermove', distance / 2);
  at('pointermove', distance);
  const { top: during } = $('[role=dialog]').getBoundingClientRect();
  at('pointerup', distance);
  handle.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
  return during;
};

test('Drawer sits on the bottom edge; a short pull springs back, a long one closes', async () => {
  mount(() => <Basket />);
  await userEvent.click(button('Basket'));
  const drawer = await shown('[role=dialog]');
  const { top, bottom } = drawer.getBoundingClientRect();
  expect(Math.round(bottom)).toBe(innerHeight);
  expect(pull(30) - top).toBeCloseTo(30, 0);
  await settled();
  expect($('[role=dialog]').getBoundingClientRect().top).toBeCloseTo(top, 0);
  pull(200);
  await expect.poll(() => $('[role=dialog]')).toBeNull();
});

test('Drawer: the handle also works as a button, by press and by keyboard, even after a short pull', async () => {
  mount(() => <Basket />);
  await userEvent.click(button('Basket'));
  await shown('[role=dialog]');
  await userEvent.click($('[data-part=handle]'));
  await expect.poll(() => $('[role=dialog]')).toBeNull();
  await userEvent.click(button('Basket'));
  await shown('[role=dialog]');
  pull(30);
  $('[data-part=handle]').focus();
  await userEvent.keyboard('{Enter}');
  await expect.poll(() => $('[role=dialog]')).toBeNull();
});

test('ConfirmDialog by keyboard: type the word, press Enter', async () => {
  mount(() => <Panels />);
  await userEvent.click(button('Delete'));
  await shown('[role=alertdialog]');
  await userEvent.keyboard('delete{Enter}');
  await expect.poll(() => $('[role=alertdialog] [aria-busy]')).not.toBeNull();
  await expect.poll(() => $('[role=alertdialog]'), { timeout: 3000 }).toBeNull();
  expect(document.activeElement).toBe(button('Delete'));
});

test('toasts: only they take the pointer, and hovering one keeps it', async () => {
  mount(() => <Panels />);
  await userEvent.click(button('Send'));
  const toast = await shown('ol > li');
  expect(style($('[role=region]')).pointerEvents).toBe('none');
  expect(style(toast).pointerEvents).toBe('auto');
  await userEvent.click(button('Undo'));
  await expect.poll(() => $('ol').textContent).toBe('Order taken back');
});

test.each(['bottom-end', 'top'] as const)(
  'toasts at the %s: a stack, spread out by the pointer or the focus',
  async (placement) => {
    const toaster = createToaster({ duration: Number.POSITIVE_INFINITY });
    mount(() => (
      <>
        <p class="fixed start-2 top-1/2">Away</p>
        <Toaster toaster={toaster} placement={placement} />
      </>
    ));
    const leave = () => userEvent.hover($('main p'));
    const add = (title: string, description = 'It arrives on Tuesday.') => toaster.add({ title, description });
    for (const title of ['1', '2', '3']) add(title);
    add('4', 'A text of many words. '.repeat(12));
    add('5');
    // From the newest, at the edge of the screen, to the oldest; positions count from that edge.
    const boxes = () =>
      [...document.querySelectorAll('ol > li')].reverse().map((li) => {
        const { top, bottom, height } = li.getBoundingClientRect();
        const [near, far] = placement === 'top' ? [top, bottom] : [innerHeight - bottom, innerHeight - top];
        const words = li.querySelector('div.grid') as Element;
        return { near, far, height, seen: Number(style(li).opacity) * Number(style(words).opacity) };
      });
    const stacked = async () => {
      await expect.poll(() => $('[role=region]').matches('[data-spread]')).toBe(false);
      await settled();
      const [front, second, third, fourth] = boxes();
      expect([front?.near, front?.seen]).toEqual([16, 1]);
      // Two edges stick out behind the front one, and no words, however long the texts are.
      expect(second?.far).toBeCloseTo((front?.far ?? 0) + 10, 0);
      expect(third?.far).toBeCloseTo((front?.far ?? 0) + 20, 0);
      for (const behind of [second, third, fourth]) expect(behind?.near).toBeGreaterThanOrEqual(16);
      expect([second?.seen, third?.seen, fourth?.seen]).toEqual([0, 0, 0]);
    };
    const spread = async () => {
      await settled();
      const all = boxes();
      expect(all.map(({ seen }) => seen)).toEqual([1, 1, 1, 1, 1]);
      all.slice(1).forEach(({ near }, i) => {
        expect(near).toBeCloseTo((all[i]?.far ?? 0) + 10, 0);
      });
      expect(all[1]?.height).toBeGreaterThan((all[0]?.height ?? 0) + 20);
    };
    const newest = $('ol > li:last-child');
    await leave();
    await stacked();
    await accessible();
    await userEvent.hover(newest);
    await spread();
    await accessible();
    // Between two toasts it stays open.
    const { left, top, bottom } = newest.getBoundingClientRect();
    const between = document.elementFromPoint(left + 40, placement === 'top' ? bottom + 5 : top - 5);
    expect(between?.closest('ol')).not.toBeNull();
    await leave();
    await stacked();
    $('ol > li').focus();
    await spread();
    $('ol > li').blur();
    await stacked();
  },
);

test('the stack stays open while toasts are closed one by one, and closes once, never with empty cards', async () => {
  const toaster = createToaster({ duration: Number.POSITIVE_INFINITY });
  mount(() => (
    <>
      <p class="fixed start-2 top-1/2">Away</p>
      <Toaster toaster={toaster} />
    </>
  ));
  for (const title of ['1', '2', '3', '4', '5']) toaster.add({ title, description: 'It arrives on Tuesday.' });
  await userEvent.hover($('ol > li:last-child'));
  await settled();
  /** Does it, and looks at the oldest toast in every frame of what follows. */
  const watch = async (act: () => Promise<void>) => {
    const seen: { stacked: boolean; empty: boolean }[] = [];
    let on = true;
    const look = () => {
      if (!on) return;
      const [oldest, newest] = [$('ol > li'), $('ol > li:last-child')];
      const away = newest.getBoundingClientRect().bottom - oldest.getBoundingClientRect().bottom;
      const words = Number(style(oldest.querySelector('div.grid') as Element).opacity);
      seen.push({ stacked: style(oldest).position === 'absolute', empty: away > 60 && words === 0 });
      requestAnimationFrame(look);
    };
    look();
    await act();
    await new Promise((r) => setTimeout(r, 900));
    on = false;
    expect(seen.length).toBeGreaterThan(10);
    expect(seen.filter(({ empty }) => empty).length, 'frames with empty cards').toBe(0);
    return seen.filter(({ stacked }, i) => i > 0 && stacked !== seen[i - 1]?.stacked).length;
  };
  // The pointer does not move after the press: the next toast comes to it.
  for (const title of ['3', '4']) {
    const toast = [...document.querySelectorAll('ol > li')].find((li) => li.textContent?.startsWith(title));
    const changes = await watch(() => userEvent.click(toast?.querySelector('button') as Element));
    expect(changes, `closing ${title}`).toBe(0);
  }
  expect(await watch(() => userEvent.hover($('main p')))).toBe(1);
  expect(style($('ol > li')).position).toBe('absolute');
});

test('an urgent toast looks like the others, and is accessible beside them', async () => {
  const toaster = createToaster({ duration: Number.POSITIVE_INFINITY });
  mount(() => <Toaster toaster={toaster} />);
  toaster.add({ title: 'Not sent', variant: 'warning' });
  toaster.add({ title: 'Not sent', variant: 'danger' });
  await accessible();
  await userEvent.hover($('ol > li:last-child'));
  await settled();
  const [calm, urgent] = [...document.querySelectorAll('ol > li')].map((li) => {
    const from = li.getBoundingClientRect();
    return [...li.querySelectorAll('svg, button, div.grid')].map((el) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      return [left - from.left, top - from.top, width, height, from.height].map(Math.round);
    });
  });
  expect(document.querySelector('ol > li:last-child [role=alert]')).not.toBeNull();
  expect(urgent).toEqual(calm);
  expect(calm?.[0]?.slice(2, 4)).toEqual([18, 18]);
});

test('Combobox by keyboard: type, move, choose', async () => {
  mount(() => <Panels />);
  const input = $('input[role=combobox]') as HTMLInputElement;
  await userEvent.type(input, 'dar{ArrowDown}{ArrowDown}');
  const row = $('[data-highlighted]');
  expect(row.textContent).toBe('Cedar smoked');
  expect(style(row).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  await userEvent.keyboard('{Enter}');
  expect(input.value).toBe('Cedar smoked');
});

test('MultiSelect: a press anywhere in the box opens it, a press on a tag’s cross does not', async () => {
  mount(() => (
    <div class="w-60 p-4">
      <MultiSelect
        aria-label="Add"
        defaultValue={['a', 'b']}
        options={[
          { value: 'a', label: 'A long name that does not fit in the box at all' },
          { value: 'b', label: 'Honey' },
        ]}
      />
    </div>
  ));
  const box = $('[data-part=multi-select]');
  await settled();
  expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth);
  await userEvent.click($('[aria-label="Remove Honey"]'));
  expect($('[role=listbox]')).toBeNull();
  expect(document.activeElement).toBe($('[role=combobox]'));
  await userEvent.click(box, { position: { x: 20, y: 6 } });
  const list = await shown('[role=dialog]');
  expect(list.offsetWidth).toBeGreaterThanOrEqual(box.offsetWidth);
  await userEvent.keyboard('{ArrowDown}{Enter}');
  expect($('[aria-label="Remove Honey"]')).not.toBeNull();
  expect($('[role=listbox]')).not.toBeNull();
});

test('a sheet opened inside a dark part of a light page is dark', async () => {
  mount(() => (
    <ThemeScope class="dark">
      <Panels />
    </ThemeScope>
  ));
  await userEvent.click(button('Filters'));
  await accessible();
  const [r = 255] = (style(await shown('[role=dialog]')).color.match(/[\d.]+/g) ?? []).map(Number);
  expect(r > 0.9 || r > 200).toBe(true);
});
