import { expect, test } from 'vitest';
import { createHistory } from '../../builder/history.js';

test('undo and redo, and a change after undo ends what was undone', () => {
  const h = createHistory(1, [0]);
  h.change(2);
  h.undo();
  h.undo();
  expect([h.now(), h.canUndo(), h.canRedo()]).toEqual([0, false, true]);
  expect(h.undo()).toBe(false);
  h.redo();
  expect(h.now()).toBe(1);
  h.change(5);
  expect([h.now(), h.canRedo(), h.redo()]).toEqual([5, false, false]);
});

test('one press is one step, however many values it goes through', () => {
  const h = createHistory(10);
  h.press();
  for (const n of [11, 12, 13]) h.change(n, 'radius');
  h.release();
  h.press();
  h.change(20, 'radius');
  h.release();
  h.undo();
  expect(h.now()).toBe(13);
  h.undo();
  expect(h.now()).toBe(10);
});

test('two things changed by one press are two steps', () => {
  // A press on a slider also ends the typing in a field.
  const h = createHistory(0);
  h.press();
  h.change(1, 'size');
  h.change(2, 'radius');
  h.change(3, 'radius');
  h.release();
  h.undo();
  expect(h.now()).toBe(1);
});

test('without a press, such as from a screen reader, each change is a step', () => {
  const h = createHistory(0);
  h.change(1, 'radius');
  h.change(2, 'radius');
  h.undo();
  expect(h.now()).toBe(1);
});

test('a slider moved and put back leaves no step', () => {
  const h = createHistory({ a: 1 });
  h.press();
  h.change({ a: 2 }, 'a');
  h.change({ a: 1 }, 'a');
  h.release();
  expect(h.canUndo()).toBe(false);
});

test('the same again is not a step', () => {
  const h = createHistory({ a: 1 });
  h.change({ a: 1 });
  expect(h.canUndo()).toBe(false);
});
