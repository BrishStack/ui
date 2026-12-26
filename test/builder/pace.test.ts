import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { createPace } from '../../builder/pace.js';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

test('single changes are written at once, however quick', () => {
  const write = vi.fn();
  const pace = createPace(write);
  for (let i = 1; i <= 5; i++) {
    pace.changed();
    expect(write).toHaveBeenCalledTimes(i);
  }
  vi.runAllTimers();
  expect(write).toHaveBeenCalledTimes(5);
});

test('while something is held, now and then, and at once when it is let go', () => {
  const write = vi.fn();
  const pace = createPace(write);
  pace.hold(true);
  for (let i = 0; i < 100; i++) {
    pace.changed();
    vi.advanceTimersByTime(10);
  }
  expect(write).toHaveBeenCalledTimes(3);
  pace.changed();
  pace.hold(false);
  expect(write).toHaveBeenCalledTimes(4);
  vi.runAllTimers();
  expect(write).toHaveBeenCalledTimes(4);
});

test('never more than 100 in 30 seconds, whatever a person does, and the last change is written', () => {
  const times: number[] = [];
  const pace = createPace(() => times.push(performance.now()));
  for (let i = 0; i < 6000; i++) {
    if (i % 7 === 0) pace.hold(i % 2 === 0);
    pace.changed();
    vi.advanceTimersByTime(15);
  }
  const end = performance.now();
  vi.advanceTimersByTime(400);
  for (const from of times) expect(times.filter((t) => t >= from && t < from + 30_000).length).toBeLessThan(100);
  expect(times.at(-1)).toBeGreaterThan(end - 15);
});

test('what waits can be written now, or dropped', () => {
  const write = vi.fn();
  const pace = createPace(write);
  pace.hold(true);
  pace.changed();
  pace.changed();
  pace.now();
  pace.now();
  expect(write).toHaveBeenCalledTimes(2);
  pace.changed();
  pace.drop();
  pace.hold(false);
  vi.runAllTimers();
  expect(write).toHaveBeenCalledTimes(2);
});
