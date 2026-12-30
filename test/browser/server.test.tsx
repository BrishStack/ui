import type { Renderable } from '@brishstack/js';
import { render } from '@brishstack/web';
import { hydrate } from '@brishstack/web/hydrate';
import { renderToString } from '@brishstack/web/server';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
// @ts-expect-error: every example of the guides, compiled for a page and for a server (see vitest.config.ts).
import guides from 'virtual:guides';
import './setup.js';

type Load = () => Promise<{ default: () => Renderable }>;

const said: string[] = [];
beforeEach(() => {
  said.length = 0;
  for (const kind of ['error', 'warn'] as const)
    vi.spyOn(console, kind).mockImplementation((...all) => void said.push(all.join(' ')));
});
afterEach(() => vi.restoreAllMocks());

/** Each element of the page with its attributes in order, without the numbers in ids. */
const html = () =>
  [...document.body.querySelectorAll('*')].map((el) => {
    const own = [...el.attributes].map(({ name, value }) => `${name}="${value}"`).sort();
    const text = [...el.childNodes].map((node) => (node.nodeType === 3 ? node.nodeValue : '')).join('');
    return `${el.localName} ${own.join(' ')} ${text}`.replace(/\bbs-\d+/g, 'bs-n');
  });
const place = () => {
  document.body.textContent = '';
  return document.body.appendChild(document.createElement('main'));
};

test.each(guides as { name: string; page: Load; server: Load }[])(
  '$name: a server draws it, and the page takes it over',
  async ({ page, server }) => {
    const [{ default: Page }, { default: Server }] = await Promise.all([page(), server()]);
    let host = place();
    let stop = render(() => <Page />, host);
    const expected = html();
    stop();

    host = place();
    host.innerHTML = renderToString(() => <Server />);
    expect(host.textContent!.length + host.querySelectorAll('*').length).toBeGreaterThan(0);
    const before = [...host.querySelectorAll('*')];
    stop = hydrate(() => <Page />, host);
    try {
      expect(html()).toEqual(expected);
      // Made again, they would lose the focus and what was typed.
      expect(before.filter((el) => !el.isConnected).map((el) => el.outerHTML.slice(0, 200))).toEqual([]);
      expect(said).toEqual([]);
    } finally {
      stop();
    }
  },
);
