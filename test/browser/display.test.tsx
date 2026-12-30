import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Display } from '../../docs/sample/display.js';
import { VisuallyHidden } from '@brishstack/primitives/visually-hidden';
import {
  Accordion,
  Avatar,
  NavigationMenu,
  Pagination,
  Sidebar,
  Splitter,
  Table,
  TreeView,
} from '../../src/libraries/brishstack/index.js';
import { $, accessible, mount, noSidewaysScroll, settled, style } from './setup.js';

const box = (el: Element) => el.getBoundingClientRect();
const button = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('button')].find((el) => el.textContent?.trim() === name) as HTMLElement;

test.each([
  ['light', 1200, 'ltr'],
  ['dark', 1200, 'ltr'],
  ['light', 320, 'ltr'],
  ['light', 320, 'rtl'],
] as const)('in %s at %i px, %s: accessible, and nothing sticks out', async (theme, width, dir) => {
  await page.viewport(width, 700);
  document.documentElement.dir = dir;
  mount(() => <Display />, theme);
  await accessible();
  noSidewaysScroll();
});

test('Accordion unfolds by height, and folds the other', async () => {
  mount(() => (
    <Accordion.Root defaultValue="a">
      <Accordion.Item value="a">
        <Accordion.Trigger>First</Accordion.Trigger>
        <Accordion.Content>one</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="b">
        <Accordion.Trigger>Second</Accordion.Trigger>
        <Accordion.Content>two</Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  ));
  // Heard, not looked for after the click: on a busy computer it is over by then.
  const names: string[] = [];
  const hear = ({ target, animationName }: AnimationEvent) => {
    // The first unfolds as well, when the page starts.
    if ((target as Element).textContent === 'two') names.push(animationName);
  };
  document.addEventListener('animationstart', hear);
  await userEvent.click(button('Second'));
  await expect.poll(() => names).toContain('ui-unfold');
  document.removeEventListener('animationstart', hear);
  await settled();
  await expect.poll(() => document.querySelectorAll('[role=region]').length).toBe(1);
  expect(box($('[role=region]')).height).toBeGreaterThan(20);
});

const Menu = (props: { class?: string }) => (
  <div class={props.class}>
    <NavigationMenu.Root aria-label="Main" class="flex justify-end">
      <NavigationMenu.List>
        <NavigationMenu.Item value="shop">
          <NavigationMenu.Trigger>Shop</NavigationMenu.Trigger>
          <NavigationMenu.Content class="sm:grid-cols-[15rem_15rem]">
            <NavigationMenu.Card href="#a" title="Black tea" description="Assam" />
            <NavigationMenu.Card href="#b" title="Green tea" description="Sencha" />
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  </div>
);
test.each([
  ['light', 1000, 'ltr'],
  ['dark', 1000, 'rtl'],
  ['light', 320, 'ltr'],
  ['light', 660, 'ltr'],
] as const)(
  'a NavigationMenu panel in %s at %i px, %s, stays on the screen, also in a blurred header',
  async (theme, width, dir) => {
    await page.viewport(width, 700);
    document.documentElement.dir = dir;
    mount(() => <Menu class="p-4 backdrop-blur-md" />, theme);
    await userEvent.click(button('Shop'));
    const panel = () => $('a[href="#a"]').parentElement as HTMLElement;
    await expect.poll(() => $('a[href="#a"]')).not.toBeNull();
    await settled();
    expect(box(panel()).left).toBeGreaterThanOrEqual(0);
    expect(box(panel()).right).toBeLessThanOrEqual(width);
    expect(box(panel()).top).toBeGreaterThan(box(button('Shop')).bottom);
    noSidewaysScroll();
    await accessible();
  },
);

test('hidden words in a wide Table do not make the page wider', async () => {
  await page.viewport(320, 600);
  mount(() => (
    <Table.Root aria-label="Orders">
      <Table.Body>
        <Table.Row>
          <Table.Cell class="min-w-200">Sencha</Table.Cell>
          <Table.Cell>
            <VisuallyHidden>Sent</VisuallyHidden>
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  ));
  await settled();
  expect(document.documentElement.scrollWidth).toBe(320);
});

test('a wide Table scrolls in its frame, by keyboard too, and a narrow one is no tab stop', async () => {
  await page.viewport(320, 700);
  const Wide = (props: { words: string }) => (
    <Table.Root aria-label="Orders">
      <Table.Body>
        <Table.Row>
          <Table.Cell class="whitespace-nowrap">{props.words}</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>
  );
  mount(() => (
    <>
      <Wide words={'a long line that does not fit '.repeat(4)} />
      <Wide words="short" />
    </>
  ));
  const [wide, narrow] = [...document.querySelectorAll('table')].map((t) => t.parentElement as HTMLElement);
  await expect.poll(() => wide?.tabIndex).toBe(0);
  expect(narrow?.hasAttribute('tabindex')).toBe(false);
  noSidewaysScroll();
});

test('TreeView: the focus and the choice are drawn on the row, not around its children', async () => {
  mount(() => (
    <TreeView.Root aria-label="Files" defaultExpanded={['a']}>
      <TreeView.Item value="a" label="A">
        <TreeView.Item value="b" label="B" />
      </TreeView.Item>
    </TreeView.Root>
  ));
  await userEvent.keyboard('{Tab}{Enter}');
  const row = $('[data-tree-row]');
  expect(style(row).outlineStyle).toBe('solid');
  expect(style($('[role=treeitem]')).outlineStyle).toBe('none');
  await expect.poll(() => style(row).borderBottomRightRadius).toBe('2px');
  expect(style(document.querySelectorAll('[data-tree-row]')[1] as Element).borderBottomRightRadius).toBe('10px');
});

test('Splitter moves by keyboard, and its bar fits both directions', async () => {
  mount(() => (
    <>
      <Splitter.Root class="h-40" defaultSize={30}>
        <Splitter.Panel>a</Splitter.Panel>
        <Splitter.Handle aria-label="Width" />
        <Splitter.Panel>b</Splitter.Panel>
      </Splitter.Root>
      <Splitter.Root class="h-40" orientation="vertical">
        <Splitter.Panel>a</Splitter.Panel>
        <Splitter.Handle aria-label="Height" />
        <Splitter.Panel>b</Splitter.Panel>
      </Splitter.Root>
    </>
  ));
  const [across, down] = [...document.querySelectorAll('[role=separator]')] as [HTMLElement, HTMLElement];
  expect(box(across).width).toBe(14);
  expect(box(across).height).toBeGreaterThan(100);
  expect(box(down).height).toBe(14);
  expect(box(down).width).toBeGreaterThan(100);
  const before = box(across).left;
  across.focus();
  await userEvent.keyboard('{ArrowRight}{ArrowRight}');
  await expect.poll(() => box(across).left).toBeGreaterThan(before);
});

test('a Splitter panel that scrolls takes the focus, and shows it', async () => {
  mount(() => (
    <Splitter.Root class="h-24">
      <Splitter.Panel>{'many words '.repeat(80)}</Splitter.Panel>
      <Splitter.Handle aria-label="Width" />
      <Splitter.Panel class="p-3">b</Splitter.Panel>
    </Splitter.Root>
  ));
  const [long, , short] = [...($('[role=separator]').parentElement as HTMLElement).children] as HTMLElement[];
  await expect.poll(() => long?.tabIndex).toBe(0);
  expect(short?.hasAttribute('tabindex')).toBe(false);
  await accessible();
  await userEvent.tab();
  expect(document.activeElement).toBe(long);
  // Inside the edge: the frame around the panels cuts off what is outside.
  expect([style(long as Element).outlineWidth, style(long as Element).outlineOffset]).toEqual(['2px', '-2px']);
});

test('the status dot and the pointed corner of the current page sit where they mean something', async () => {
  mount(() => (
    <>
      <Avatar name="Nadia" status="Online" size="lg" />
      <Pagination count={3} href={(n) => `#${n}`} />
    </>
  ));
  const avatar = box($('[data-part=avatar]'));
  const dot = box($('[data-part=avatar] > span:last-child'));
  expect(Math.round(dot.right)).toBe(Math.round(avatar.right));
  expect(Math.round(dot.bottom)).toBe(Math.round(avatar.bottom));
  expect(style($('[aria-current=page]')).borderBottomRightRadius).toBe('2px');
  await accessible();
});

test.each([1, 6, 12])('Pagination of 12 is one line on a phone, at page %i, with targets of 24 px', async (now) => {
  await page.viewport(360, 700);
  mount(() => (
    <div style={{ width: '270px' }}>
      <Pagination count={12} defaultPage={now} />
    </div>
  ));
  const cells = [...document.querySelectorAll('nav > button')].map(box);
  expect(new Set(cells.map((cell) => cell.top)).size).toBe(1);
  expect(Math.max(...cells.map((cell) => cell.right)) - box($('nav')).left).toBeLessThanOrEqual(270);
  for (const { width, height } of cells) expect(Math.min(width, height)).toBeGreaterThanOrEqual(24);
  expect($('[aria-current=page]').textContent).toBe(String(now));
  await accessible();
});

test('Pagination keeps its size where there is room, also as wide as its pages; with too many it wraps', async () => {
  mount(() => (
    <>
      <Pagination count={12} />
      <div class="flex">
        <Pagination count={12} />
      </div>
      <div style={{ width: '270px' }}>
        <Pagination count={30} siblings={3} defaultPage={15} />
      </div>
    </>
  ));
  const [wide, shrunk, many] = [...document.querySelectorAll('nav')].map((nav) =>
    [...nav.querySelectorAll('button')].map(box),
  ) as [DOMRect[], DOMRect[], DOMRect[]];
  for (const cell of [...wide, ...shrunk]) expect([cell.width, cell.height]).toEqual([34, 34]);
  expect(new Set(many.map((cell) => cell.top)).size).toBe(2);
  for (const cell of many) expect(cell.width).toBeGreaterThanOrEqual(24);
  noSidewaysScroll();
});

test('Sidebar marks the page, and softly the part it is in', () => {
  mount(() => (
    <Sidebar.Root aria-label="Main">
      <Sidebar.Group>
        <Sidebar.Item href="#home">Home</Sidebar.Item>
        <Sidebar.Item href="#orders" data-active="">
          Orders
        </Sidebar.Item>
        <Sidebar.Item href="#stock" active>
          Stock
        </Sidebar.Item>
      </Sidebar.Group>
    </Sidebar.Root>
  ));
  const look = (name: string) => {
    const item = [...document.querySelectorAll('a')].find((el) => el.textContent?.trim() === name) as HTMLElement;
    return [style(item).backgroundColor, style(item).fontWeight];
  };
  const [none, plain] = look('Home');
  const [soft, bold] = look('Stock');
  expect(soft).not.toBe(none);
  expect(bold).not.toBe(plain);
  expect(look('Orders')).toEqual([soft, plain]);
});
