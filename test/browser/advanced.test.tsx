import { expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Advanced } from '../../docs/sample/advanced.js';
import {
  Calendar,
  Carousel,
  ColorPicker,
  DateField,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  Dialog,
  FileUpload,
  NumberInput,
  PinInput,
  TimeField,
} from '../../src/libraries/brishstack/index.js';
import { $, accessible, mount, noSidewaysScroll, settled, style } from './setup.js';

const box = (el: Element) => el.getBoundingClientRect();
const calendarOf = (label: string) => {
  const field = [...document.querySelectorAll('label')].find((el) => el.textContent === label)?.htmlFor as string;
  return document.getElementById(field)?.querySelector('button') as HTMLElement;
};
const inside = (el: Element) => {
  expect(box(el).left).toBeGreaterThanOrEqual(0);
  expect(Math.floor(box(el).right)).toBeLessThanOrEqual(innerWidth);
};

test.each([
  ['light', 1200, 'en-GB'],
  ['dark', 1200, 'en-US'],
  ['light', 320, 'en-GB'],
  ['light', 320, 'bn-BD-u-nu-beng'],
  ['dark', 320, 'ar-EG'],
] as const)('in %s at %i px, %s: accessible, and nothing sticks out', async (theme, width, locale) => {
  await page.viewport(width, 700);
  if (locale === 'ar-EG') document.documentElement.dir = 'rtl';
  mount(() => <Advanced locale={locale} />, theme);
  await accessible();
  noSidewaysScroll();
});

test.each([
  ['Delivery day', 'light', 1000],
  ['Stay', 'dark', 1000],
  ['Stay', 'light', 320],
  ['Pickup', 'light', 320],
] as const)('the calendar of %s, open in %s at %i px', async (label, theme, width) => {
  await page.viewport(width, 800);
  mount(() => <Advanced />, theme);
  await userEvent.click(calendarOf(label));
  await expect.poll(() => $('[role=dialog]')).not.toBeNull();
  await settled();
  inside($('[role=dialog]'));
  // The focus is on a day, so the arrows work at once.
  await expect.poll(() => (document.activeElement as HTMLElement).dataset.date).toBeDefined();
  await accessible();
  await userEvent.keyboard('{Escape}');
  await expect.poll(() => $('[role=dialog]')).toBeNull();
  expect(document.activeElement).toBe(calendarOf(label));
});

test('with text twice as large on a phone, the days of a Calendar do not run into each other', async () => {
  await page.viewport(320, 800);
  document.documentElement.style.fontSize = '200%';
  mount(() => (
    <Calendar locale="bn-BD-u-nu-beng" defaultValue={{ year: 2026, month: 12, day: 29 }} class="max-w-[256px]" />
  ));
  await settled();
  const wide = (e: Element) => {
    const text = document.createRange();
    text.selectNodeContents(e);
    return box(e).width > 0 && text.getBoundingClientRect().width > box(e).width + 1;
  };
  expect([...document.querySelectorAll('td button')].filter(wide).map((e) => e.textContent)).toEqual([]);
  const names = [...document.querySelectorAll('th')];
  expect(names.filter((e) => e.scrollWidth > e.clientWidth && style(e).overflowX === 'visible')).toEqual([]);
  // With room, they have the usual size.
  document.documentElement.style.fontSize = '';
  await settled();
  expect(style($('td button')).fontSize).toBe('14px');
});

test('a range is one bar: round at its ends, straight in between', async () => {
  mount(() => <Advanced />);
  await userEvent.click(calendarOf('Stay'));
  await settled();
  const day = (n: number) => $(`[role=dialog] [data-date="2026-12-${n}"]`);
  expect(style(day(14)).borderTopLeftRadius).toBe('10px');
  expect(style(day(14)).borderTopRightRadius).toBe('0px');
  expect(style(day(16)).borderTopLeftRadius).toBe('0px');
  expect(style(day(18)).borderBottomRightRadius).toBe('2px');
  expect(style(day(18)).borderTopLeftRadius).toBe('0px');
  expect(style(day(16)).backgroundColor).not.toBe(style(day(18)).backgroundColor);
  // No gap between two days.
  expect(box(day(14)).right).toBeGreaterThan(box(day(15)).left);
  expect(box(day(17)).right).toBeGreaterThan(box(day(18)).left);
});

test('CommandDialog: open by its keys, narrowed by typing, run with Enter', async () => {
  await page.viewport(320, 600);
  mount(() => <Advanced />);
  await userEvent.keyboard('{Control>}k{/Control}');
  await expect.poll(() => $('[role=dialog]')).not.toBeNull();
  await settled();
  inside($('[role=dialog]'));
  expect((document.activeElement as HTMLElement).getAttribute('role')).toBe('combobox');
  const top = box($('[role=dialog]')).top;
  await userEvent.keyboard('cre');
  const seen = () =>
    [...document.querySelectorAll<HTMLElement>('[role=dialog] [role=option]')].filter((el) => el.offsetParent);
  await expect.poll(() => seen().map((el) => el.textContent?.trim())).toEqual(['New order']);
  expect(box($('[role=dialog]')).top).toBe(top);
  await accessible();
  await userEvent.keyboard('{Enter}');
  await expect.poll(() => $('[role=dialog]')).toBeNull();
});

test('FileUpload: the whole place is the input, and a form gets only the files that fit', async () => {
  const onFiles = vi.fn();
  mount(() => (
    <form>
      <FileUpload.Root label="Photos" name="photos" accept="image/*" multiple onFiles={onFiles} />
    </form>
  ));
  const input = $('input') as HTMLInputElement;
  expect(box(input).width).toBeGreaterThan(box(input.parentElement as Element).width - 6);
  const data = new DataTransfer();
  data.items.add(new File(['a'], 'a.png', { type: 'image/png' }));
  data.items.add(new File(['b'], 'b.txt', { type: 'text/plain' }));
  input.files = data.files;
  input.dispatchEvent(new Event('change', { bubbles: true }));
  expect(onFiles.mock.calls[0]?.[1][0].reason).toBe('type');
  expect(new FormData($('form') as HTMLFormElement).getAll('photos').map((f) => (f as File).name)).toEqual(['a.png']);
});

test('ColorPicker: the mark sits where the colour is, and a drag moves it', async () => {
  const onValueChange = vi.fn();
  mount(() => <ColorPicker defaultValue="#ff0000" onValueChange={onValueChange} />);
  const area = $('[role=slider]');
  expect(style(area, '::after').left).toBe(`${box(area).width}px`);
  await userEvent.click(area, { position: { x: box(area).width / 2, y: 1 } });
  expect(onValueChange).toHaveBeenCalled();
  expect(Number.parseFloat(style(area, '::after').left)).toBeCloseTo(box(area).width / 2, -1);
});

test('NumberInput and PinInput have the approved sizes, and typing walks on', async () => {
  mount(() => (
    <>
      <NumberInput aria-label="Packs" />
      <PinInput aria-label="Code" length={4} />
    </>
  ));
  expect(box($('[aria-label=Increase]')).width).toBe(38);
  const first = $('[aria-label="Digit 1"]');
  expect([box(first).width, box(first).height]).toEqual([36, 42]);
  await userEvent.click(first);
  await userEvent.keyboard('40');
  expect((document.activeElement as HTMLElement).getAttribute('aria-label')).toBe('Digit 3');
});

test('Carousel centres each slide, the last one too', async () => {
  await page.viewport(600, 500);
  mount(() => (
    <Carousel.Root aria-label="Teas">
      <Carousel.Slide>1</Carousel.Slide>
      <Carousel.Slide>2</Carousel.Slide>
    </Carousel.Root>
  ));
  const strip = $('[aria-label=Slides]');
  const middle = (el: Element) => (box(el).left + box(el).right) / 2;
  await userEvent.click($('[aria-label=Next]'));
  await expect.poll(() => Math.abs(middle(strip.children[1] as Element) - middle(strip))).toBeLessThan(2);
  expect(box(strip.children[0] as Element).right).toBeGreaterThan(box(strip).left);
});

test.each([
  // Well below the width where one line fits, which differs with the font of each system.
  [200, 2],
  [600, 1],
] as const)('DateRangePicker in %i px has its dates on %i lines, clear of the border', async (width, lines) => {
  await page.viewport(width === 200 ? 360 : 1000, 700);
  const at = (day: number) => ({ year: 2026, month: 12, day });
  mount(() => (
    <div style={{ width: `${width}px` }}>
      <DateRangePicker aria-label="Stay" locale="en-GB" defaultValue={{ start: at(24), end: at(28) }} />
    </div>
  ));
  const field = box($('[aria-label=Stay]'));
  const dates = [...document.querySelectorAll('[data-segment]')].map(box);
  expect(new Set(dates.map((date) => date.top)).size).toBe(lines);
  expect(Math.min(...dates.map((date) => date.top)) - field.top).toBeGreaterThanOrEqual(5);
  expect(field.bottom - Math.max(...dates.map((date) => date.bottom))).toBeGreaterThanOrEqual(5);
  if (lines === 1) expect(field.height).toBe(38);
  noSidewaysScroll();
});

test.each([
  [280, 'ar', 'rtl'],
  [280, 'bn', 'ltr'],
  [296, 'bn', 'ltr'],
  [296, 'en-GB', 'ltr'],
] as const)('a Calendar of %i px in %s: the names of the days are whole and apart', async (width, locale, dir) => {
  mount(() => (
    <div dir={dir} style={`width: ${width}px`}>
      <Calendar locale={locale} defaultValue={{ year: 2026, month: 12, day: 29 }} />
    </div>
  ));
  await settled();
  const names = [...document.querySelectorAll('th')].map((th) => {
    const range = document.createRange();
    range.selectNodeContents(th);
    const [text, cell] = [range.getBoundingClientRect(), th.getBoundingClientRect()];
    const cut = style(th).overflowX !== 'visible' && th.scrollWidth > th.clientWidth;
    // In the middle of its column, also when it is wider.
    const aside = Math.abs(text.left + text.right - cell.left - cell.right) / 2;
    return { left: text.left, right: text.right, wrong: cut || aside > 1.5 };
  });
  expect(names.filter((name) => name.wrong)).toEqual([]);
  names.sort((a, b) => a.left - b.left);
  const gaps = names.slice(1).map((name, i) => name.left - (names[i]?.right ?? 0));
  expect(Math.min(...gaps)).toBeGreaterThanOrEqual(4);
  // The size it was approved with, where there is room.
  if (width === 296) expect(style($('th')).fontSize).toBe('13px');
  noSidewaysScroll();
});

test('a narrow Calendar with text twice as large keeps its arrows inside', () => {
  document.documentElement.style.fontSize = '200%';
  mount(() => (
    <div style={{ width: '256px' }}>
      <Calendar defaultValue={{ year: 2026, month: 12, day: 29 }} class="it" />
    </div>
  ));
  const right = $('.it').getBoundingClientRect().right;
  for (const button of document.querySelectorAll('[aria-label$=" month"]'))
    expect(button.getBoundingClientRect().right).toBeLessThan(right);
});

test('a tap behind a Dialog that closes the calendar of its DatePicker keeps the focus in the Dialog', async () => {
  mount(() => (
    <Dialog.Root defaultOpen closeOnOutsidePress={false}>
      <Dialog.Content>
        <Dialog.Title>Order</Dialog.Title>
        <DatePicker aria-label="Day" />
      </Dialog.Content>
    </Dialog.Root>
  ));
  await userEvent.click($('[aria-label="Choose from a calendar"]'));
  await expect.poll(() => (document.activeElement as HTMLElement).dataset.date).toBeDefined();
  const touch = { bubbles: true, cancelable: true, pointerType: 'touch' };
  document.body.dispatchEvent(new PointerEvent('pointerdown', touch));
  // The browser moves the focus to the page, unless this is prevented.
  if (document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true })))
    (document.activeElement as HTMLElement).blur();
  document.body.dispatchEvent(new PointerEvent('click', touch));
  await expect.poll(() => document.querySelectorAll('[role=dialog]').length).toBe(1);
  expect($('[role=dialog]').contains(document.activeElement)).toBe(true);
});

test.each([
  // What `Intl` writes in these, from left to right.
  ['en-GB', ['day', 'month', 'year'], ['hour', 'minute']],
  ['he', ['day', 'month', 'year'], ['hour', 'minute']],
  ['ar-EG', ['year', 'month', 'day'], ['dayPeriod', 'hour', 'minute']],
] as const)(
  'right to left, %s: dates and times stand as plain text does, in every field',
  async (locale, date, time) => {
    document.documentElement.dir = 'rtl';
    const day = { year: 2026, month: 12, day: 24 };
    const clock = { hour: 9, minute: 35, second: 0 };
    mount(() => (
      <>
        <DateField aria-label="Day" locale={locale} defaultValue={day} />
        <TimeField aria-label="Time" locale={locale} defaultValue={clock} />
        <DatePicker aria-label="Picker" locale={locale} defaultValue={day} />
        <DateTimePicker aria-label="Both" locale={locale} defaultValue={{ ...day, ...clock }} />
        <DateRangePicker aria-label="Range" locale={locale} defaultValue={{ start: day, end: day }} />
      </>
    ));
    const shown = (name: string) =>
      [...document.querySelectorAll<HTMLElement>(`[aria-label="${name}"] [data-segment]`)]
        .sort((a, b) => box(a).left - box(b).left)
        .map((el) => el.dataset.segment);
    expect(shown('Day')).toEqual(date);
    expect(shown('Time')).toEqual(time);
    expect(shown('Picker')).toEqual(date);
    // The date first, so on the right.
    expect(shown('Both')).toEqual([...time, ...date]);
    expect(shown('Range')).toEqual([...date, ...date]);
    const [start, end] = [$('[aria-label="Start date"]'), $('[aria-label="End date"]')];
    expect(box(start).left).toBeGreaterThan(box(end).right);
    await accessible();
  },
);
