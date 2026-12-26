import { expect, test } from 'vitest';
import { alsoDrawn } from '../../builder/draw-states.js';

test('a rule for a real state is also for a drawn one', () => {
  const both = (state: string) => `:is(:${state}, [data-look~="${state}"])`;
  expect(alsoDrawn('.btn:hover')).toBe(`.btn${both('hover')}`);
  // The colons in the name of a class stay, and each state is its own.
  expect(alsoDrawn('.focus-visible\\:after\\:outline-2:focus-visible::after')).toBe(
    `.focus-visible\\:after\\:outline-2${both('focus-visible')}::after`,
  );
  expect(alsoDrawn('.a button:not([data-selected]):hover, .b:focus')).toBe(
    `.a button:not([data-selected])${both('hover')}, .b${both('focus')}`,
  );
  // Inside `:not`, one with the real state still has it.
  expect(alsoDrawn('.x :not(:focus)')).toBe(`.x :not(${both('focus')})`);
  expect(alsoDrawn('.has-\\[input\\:focus-visible\\]\\:z-1:has(input:focus-visible)')).toBe(
    `.has-\\[input\\:focus-visible\\]\\:z-1:has(input${both('focus-visible')})`,
  );
  for (const other of ['.y:focus-within', '.z:active', '.hover\\:underline']) expect(alsoDrawn(other)).toBe(other);
});
