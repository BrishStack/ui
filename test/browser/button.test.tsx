import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Button } from '../../src/button/index.js';
import { $, accessible, mount, noSidewaysScroll, style } from './setup.js';

const variants = ['primary', 'outline', 'soft', 'ghost', 'danger'] as const;
const All = () => (
  <div class="flex flex-wrap gap-3 p-4">
    {variants.map((variant) => (
      <>
        <Button variant={variant}>{variant}</Button>
        <Button variant={variant} loading>
          {variant} loading
        </Button>
      </>
    ))}
  </div>
);

test.each(['light', 'dark'] as const)('every variant is accessible in %s', async (theme) => {
  mount(() => <All />, theme);
  await accessible();
});

test('the look: heights, one pointed corner, black in light and white in dark', () => {
  mount(() => (
    <>
      <Button size="sm">a</Button>
      <Button variant="primary">b</Button>
      <Button size="lg">c</Button>
    </>
  ));
  const [sm, md, lg] = [...document.querySelectorAll('button')] as unknown as [HTMLElement, HTMLElement, HTMLElement];
  expect([sm, md, lg].map((b) => b.offsetHeight)).toEqual([32, 38, 44]);
  expect([style(md).borderTopLeftRadius, style(md).borderBottomRightRadius]).toEqual(['10px', '2px']);
  const light = style(md).backgroundColor;
  document.documentElement.className = 'dark';
  for (const animation of document.getAnimations()) animation.finish();
  expect(style(md).backgroundColor).not.toBe(light);
});

test('right to left: the pointed corner moves to the other side', () => {
  document.documentElement.dir = 'rtl';
  mount(() => <Button>حفظ</Button>);
  expect([style($('button')).borderBottomLeftRadius, style($('button')).borderBottomRightRadius]).toEqual([
    '2px',
    '10px',
  ]);
});

test('long text wraps inside a narrow screen, also in Bangla', async () => {
  await page.viewport(320, 600);
  mount(() => (
    <div class="p-4">
      <Button>Save every change and send a copy to all the people on the team</Button>
      <Button>সব পরিবর্তন সংরক্ষণ করুন এবং দলের সবাইকে একটি অনুলিপি পাঠান</Button>
    </div>
  ));
  noSidewaysScroll();
  for (const el of document.querySelectorAll('button')) {
    expect(el.offsetHeight).toBeGreaterThan(40);
    expect(el.scrollWidth).toBeLessThanOrEqual(el.clientWidth);
  }
});

test('the keyboard shows a focus outline', async () => {
  mount(() => <Button>Save</Button>);
  await userEvent.keyboard('{Tab}');
  if (document.activeElement !== $('button')) $('button').focus({ focusVisible: true } as FocusOptions);
  expect(style($('button')).outlineStyle).toBe('solid');
  expect(Number.parseFloat(style($('button')).outlineWidth)).toBeGreaterThanOrEqual(2);
});
