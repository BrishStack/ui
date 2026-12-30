import { expect, test } from 'vitest';
import { Button } from '../../src/libraries/brishstack/button/index.js';
import { IconButton } from '../../src/libraries/brishstack/icon-button/index.js';
import { Spinner } from '../../src/libraries/brishstack/spinner/index.js';
import { $, accessible, mount, style } from './setup.js';

const frames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

test('Spinner: the drop stands still, and a line runs around it once in 1.1 seconds', async () => {
  mount(() => <Spinner />);
  const [track, line] = [...document.querySelectorAll('path')] as unknown as [SVGPathElement, SVGPathElement];
  const running = document.getAnimations();
  expect(running.map((a) => (a.effect as KeyframeEffect).target)).toEqual([line]);
  const [run] = running as [Animation];
  run.pause();
  const offsets = [0, 550, 1099.99].map((time) => {
    run.currentTime = time;
    return Math.round(Number.parseFloat(style(line).strokeDashoffset));
  });
  expect(offsets).toEqual([0, -50, -100]);
  expect(run.effect?.getComputedTiming().iterations).toBe(Infinity);
  expect(track.getAttribute('d')).toBe(line.getAttribute('d'));
  await accessible();
});

test('Spinner: its three sizes, also in a button, which sizes its other icons', () => {
  mount(() => (
    <>
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
      <Button loading>Saving</Button>
      <IconButton loading label="Save">
        x
      </IconButton>
    </>
  ));
  const drawn = [...document.querySelectorAll('svg')].map((svg) => [
    svg.getBoundingClientRect().width,
    svg.getBoundingClientRect().height,
    style(svg).strokeWidth.replace('px', ''),
  ]);
  expect(drawn).toEqual([
    [16, 16, '3'],
    [22, 22, '2.6'],
    [34, 34, '2.2'],
    [16, 16, '3'],
    [16, 16, '3'],
  ]);
});

test('Spinner: right to left, the crisp corner is on the other side, as on a button', async () => {
  mount(() => (
    <div dir="rtl">
      <Spinner />
    </div>
  ));
  await frames();
  const matrix = ($('path') as unknown as SVGPathElement).getScreenCTM();
  expect(matrix?.a).toBeLessThan(0);
  expect(matrix?.d).toBeGreaterThan(0);
});
