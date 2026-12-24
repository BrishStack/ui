import { render } from '@brishstack/web';
import axe from 'axe-core';
import { afterEach, expect } from 'vitest';
import { page } from 'vitest/browser';
import './app.css';

let dispose: (() => void) | undefined;
afterEach(async () => {
  dispose?.();
  dispose = undefined;
  document.body.textContent = '';
  for (const name of ['class', 'dir', 'style']) document.documentElement.removeAttribute(name);
  await page.viewport(1000, 700);
});

/** Shows the view with the size and the theme a test needs. Animations are ended by `settled`. */
export function mount(view: () => unknown, theme: 'light' | 'dark' = 'light'): void {
  document.documentElement.className = theme;
  dispose = render(view as never, document.body.appendChild(document.createElement('main')));
}
export const $ = (selector: string) => document.querySelector(selector) as HTMLElement;
export const style = (el: Element, pseudo?: string) => getComputedStyle(el, pseudo);

/** After opening animations, so that colours and positions are the final ones. */
export async function settled(): Promise<void> {
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  // A spinner never finishes.
  const ending = document.getAnimations().filter((a) => a.effect?.getComputedTiming().endTime !== Infinity);
  await Promise.allSettled(ending.map((a) => a.finished));
}

/** No accessibility mistakes, colour contrast included. */
export async function accessible(): Promise<void> {
  await settled();
  const { violations } = await axe.run(document, {
    rules: {
      region: { enabled: false },
      'page-has-heading-one': { enabled: false },
      'document-title': { enabled: false },
      'html-has-lang': { enabled: false },
    },
  });
  // axe compares a branch of a tree with all the text nested in it; its name is that of its own row.
  const real = violations.filter(
    (v) => v.id !== 'label-content-name-mismatch' || v.nodes.some((n) => !n.html.includes('role="treeitem"')),
  );
  expect(real.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(' ')}`)).toEqual([]);
}

/** Nothing sticks out sideways: the page itself does not scroll. */
export const noSidewaysScroll = () =>
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth);
