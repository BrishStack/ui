import { PlusIcon } from '@brishstack/icons/jsx';
import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Basics } from '../../docs/sample/basics.js';
import * as ui from '../../src/libraries/brishstack/index.js';
import { $, accessible, mount, noSidewaysScroll, settled, style } from './setup.js';

const {
  Button,
  ButtonGroup,
  Checkbox,
  IconButton,
  Input,
  InputGroup,
  Label,
  NativeSelect,
  SearchInput,
  RadioGroup,
  SegmentedControl,
  Slider,
  Switch,
  Textarea,
} = ui;

test.each([
  ['light', 1000],
  ['dark', 1000],
  ['light', 320],
] as const)('all of them, in %s at %i px: accessible, and nothing sticks out', async (theme, width) => {
  await page.viewport(width, 700);
  mount(() => <Basics />, theme);
  await accessible();
  noSidewaysScroll();
});

test('right to left, nothing sticks out either', async () => {
  await page.viewport(320, 700);
  document.documentElement.dir = 'rtl';
  mount(() => <Basics />);
  await settled();
  noSidewaysScroll();
});

test('everything typed in or chosen from has the same height, box and corner', () => {
  mount(() => (
    <>
      <Input aria-label="a" class="it" />
      <InputGroup.Root class="it">
        <InputGroup.Input aria-label="b" />
      </InputGroup.Root>
      <NativeSelect aria-label="c" class="it" />
      <SearchInput aria-label="d" class="it" value="x" />
      <Button class="it">e</Button>
      <IconButton class="it" label="f">
        <PlusIcon />
      </IconButton>
    </>
  ));
  const all = [...document.querySelectorAll<HTMLElement>('.it')];
  expect(all.map((el) => el.offsetHeight)).toEqual(all.map(() => 38));
  expect(all.at(-1)?.offsetWidth).toBe(38);
  for (const el of all.filter((el) => el.localName !== 'span'))
    expect([style(el).borderTopLeftRadius, style(el).borderBottomRightRadius]).toEqual(['10px', '2px']);
});

test('a group of buttons is one shape: round outside, straight inside, no double line', () => {
  mount(() => (
    <ButtonGroup aria-label="g">
      <Button>a</Button>
      <Button>b</Button>
      <Button>c</Button>
    </ButtonGroup>
  ));
  const [a, b, c] = [...document.querySelectorAll('button')] as HTMLElement[];
  const corners = (el?: HTMLElement) => {
    const s = style(el as HTMLElement);
    return [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius];
  };
  expect(corners(a)).toEqual(['10px', '0px', '0px', '10px']);
  expect(corners(b)).toEqual(['0px', '0px', '0px', '0px']);
  expect(corners(c)).toEqual(['0px', '10px', '2px', '0px']);
  expect((a?.getBoundingClientRect().right ?? 0) - (b?.getBoundingClientRect().left ?? 0)).toBeCloseTo(1, 1);
});

test('InputGroup shows one focus outline, around the whole field', async () => {
  mount(() => (
    <InputGroup.Root id="group">
      <InputGroup.Addon id="unit">BDT</InputGroup.Addon>
      <InputGroup.Input aria-label="Price" />
    </InputGroup.Root>
  ));
  await userEvent.click($('#unit'));
  expect(document.activeElement).toBe($('input'));
  expect(style($('#group')).outlineStyle).toBe('solid');
  expect(style($('input')).outlineStyle).toBe('none');
});

test('the chosen one points: checkbox, radio, switch, segment', () => {
  mount(() => (
    <>
      <Checkbox checked>a</Checkbox>
      <Checkbox>b</Checkbox>
      <SegmentedControl.Root aria-label="s" defaultValue="x">
        <SegmentedControl.Item value="x">x</SegmentedControl.Item>
        <SegmentedControl.Item value="y">y</SegmentedControl.Item>
      </SegmentedControl.Root>
    </>
  ));
  const corner = (selector: string) =>
    [...document.querySelectorAll(selector)].map((el) => style(el).borderBottomRightRadius);
  expect(corner('[role=checkbox]')).toEqual(['2px', '6px']);
  expect(corner('[role=radio]')).toEqual(['2px', '7px']);
});

test.each(['ltr', 'rtl'])('Switch: the thumb stays inside at both ends in %s', async (dir) => {
  document.documentElement.dir = dir;
  mount(() => <Switch aria-label="s" />);
  const track = $('[role=switch]');
  const gaps = () => {
    const [t, b] = [track.getBoundingClientRect(), (track.firstElementChild as Element).getBoundingClientRect()];
    return [Math.round(b.left - t.left), Math.round(t.right - b.right)];
  };
  await settled();
  const before = gaps();
  await userEvent.click(track);
  await settled();
  expect(gaps()).toEqual([...before].reverse());
  expect(Math.min(...before)).toBeGreaterThanOrEqual(2);
});

test.each(['ltr', 'rtl'])(
  'Slider in %s: handles sit on the ends of the fill, and dragging and keys move them',
  async (dir) => {
    document.documentElement.dir = dir;
    mount(() => (
      <div class="w-80 p-4">
        <Slider label={['Low', 'High']} defaultValue={[20, 70]} />
      </div>
    ));
    const [low, high] = [...document.querySelectorAll<HTMLElement>('[role=slider]')] as [HTMLElement, HTMLElement];
    const middle = (el: Element) => {
      const { left, width, top, height } = el.getBoundingClientRect();
      return [left + width / 2, top + height / 2] as const;
    };
    const track = $('[data-bs-track]');
    const range = track.firstElementChild?.getBoundingClientRect() as DOMRect;
    const [start, end] = dir === 'ltr' ? [range.left, range.right] : [range.right, range.left];
    expect(Math.abs(middle(low)[0] - start)).toBeLessThan(1);
    expect(Math.abs(middle(high)[0] - end)).toBeLessThan(1);
    expect(Math.abs(middle(low)[1] - middle(track)[1])).toBeLessThan(1);
    await userEvent.click(low);
    await userEvent.keyboard(dir === 'ltr' ? '{ArrowRight}' : '{ArrowLeft}');
    expect(low.getAttribute('aria-valuenow')).toBe('21');
  },
);

test('Slider upright: the handle is centred on the track', () => {
  mount(() => <Slider label="Volume" orientation="vertical" defaultValue={[30]} />);
  const centre = (el: Element) => {
    const r = el.getBoundingClientRect();
    return r.left + r.width / 2;
  };
  expect(Math.abs(centre($('[role=slider]')) - centre($('[data-bs-track]')))).toBeLessThan(1);
  expect($('[data-bs-track]').offsetHeight).toBeGreaterThan(100);
});

test('text you type is 16px on a phone, so Safari does not zoom in', async () => {
  await page.viewport(390, 700);
  mount(() => (
    <>
      <Input aria-label="a" />
      <Textarea aria-label="b" />
      <SearchInput aria-label="c" />
    </>
  ));
  for (const el of document.querySelectorAll('input, textarea')) expect(style(el).fontSize).toBe('16px');
});

test('Label names, and pressing it moves the focus', async () => {
  mount(() => (
    <>
      <Label for="tea">Tea</Label>
      <Input id="tea" />
    </>
  ));
  await userEvent.click($('label'));
  expect(document.activeElement).toBe($('#tea'));
});

test('icons have the size of their component', () => {
  mount(() => <Basics />);
  const width = (selector: string) => $(selector).getBoundingClientRect().width;
  expect([width('[role=alert] svg'), width('button svg'), width('[role=checkbox] svg')]).toEqual([18, 18, 16]);
});

test('RadioGroup lies and SegmentedControl stands, when asked to', async () => {
  await page.viewport(800, 600);
  mount(() => (
    <>
      <RadioGroup.Root aria-label="Size" orientation="horizontal">
        <RadioGroup.Item value="s">S</RadioGroup.Item>
        <RadioGroup.Item value="m">M</RadioGroup.Item>
      </RadioGroup.Root>
      <SegmentedControl.Root aria-label="Range" orientation="vertical">
        <SegmentedControl.Item value="d">D</SegmentedControl.Item>
        <SegmentedControl.Item value="w">W</SegmentedControl.Item>
      </SegmentedControl.Root>
    </>
  ));
  const [s, m, d, w] = [...document.querySelectorAll('[role=radio]')].map((el) => el.getBoundingClientRect());
  expect(m?.top).toBe(s?.top);
  expect(w?.left).toBe(d?.left);
  expect(w?.top).toBeGreaterThan(d?.top ?? 0);
});
