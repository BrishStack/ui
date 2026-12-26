import { expect, test } from 'vitest';
import { start } from '../../builder/look.js';
import { amountOf, pixelsFrom, shown, stepOf, withAmount, withStep } from '../../builder/measures.js';
import { createTheme } from '../../src/theme/index.js';

test('a number is shown in the unit, and may be typed in any', () => {
  expect(shown('size', 38, 'rem')).toBe('2.375');
  expect(shown('size', 38, 'px')).toBe('38');
  expect(shown('size', 38, 'em')).toBe('2.7143');
  expect(pixelsFrom('1.5', 'radius', 'rem')).toBe(24);
  expect(pixelsFrom(' 12PX ', 'radius', 'rem')).toBe(12);
  expect(pixelsFrom('0,5 rem', 'radius', 'px')).toBe(8);
  expect(pixelsFrom('2em', 'largeSize', 'px')).toBe(32);
});

test('nonsense is not a number, and a number stays in its range', () => {
  for (const text of ['', 'big', '-4', '1.2.3', '4vw', 'Infinity', '1e3'])
    expect(pixelsFrom(text, 'radius', 'px')).toBeUndefined();
  expect(pixelsFrom('5', 'size', 'px')).toBe(24);
  expect(pixelsFrom('999', 'radius', 'px')).toBe(100);
});

test('a part follows until it has a number of its own, as in the stylesheet', () => {
  for (const radius of [0, 1, 7, 10, 24, 100])
    for (const size of [24, 27, 38, 100]) {
      const look = { ...start, radius, size, unit: 'px' as const };
      const { css } = createTheme({ radius, size, unit: 'px' });
      const rule = (name: string) => Number(new RegExp(`${name}: ([\\d.]+)px`).exec(css)?.[1]);
      expect(amountOf(look, 'panelRadius')).toBe(rule('--radius-panel'));
      expect(amountOf(look, 'rowRadius')).toBe(rule('--radius-row'));
      expect(amountOf(look, 'smallSize')).toBe(rule('--ui-control-sm'));
      expect(amountOf(look, 'largeSize')).toBe(rule('--ui-control-lg'));
    }
  const own = withAmount(start, 'rowRadius', 0);
  expect([amountOf(own, 'rowRadius'), amountOf(own, 'panelRadius')]).toEqual([0, 14]);
  expect(withAmount(own, 'rowRadius', undefined)).toEqual(start);
});

test('the name of a step, until something is set by hand', () => {
  expect([stepOf(start, 'radius'), stepOf(start, 'size')]).toEqual(['Medium', 'Normal']);
  expect(stepOf({ ...start, radius: 11 }, 'radius')).toBeUndefined();
  const own = withAmount(withAmount(start, 'panelRadius', 3), 'smallSize', 30);
  expect(stepOf(own, 'radius')).toBeUndefined();
  // A step sets its parts free, and leaves those of the other choice.
  expect(withStep(own, 'radius', 'Large')).toEqual({ ...start, radius: 16, own: { smallSize: 30 } });
});
