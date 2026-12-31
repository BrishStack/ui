import { fileURLToPath } from 'node:url';
import axe from 'axe-core';
import { type Browser, type BrowserContextOptions, chromium, firefox, type Frame, type Page, webkit } from 'playwright';
import { type PreviewServer, preview } from 'vite';
import { afterAll, afterEach, beforeAll, describe, expect, test } from 'vitest';
import { encodeTheme } from '../../src/theme/index.js';
import { groups, guideOf, nameOf } from '../component-list.js';
import { googleFonts } from '../google-fonts.js';

const PORT = 4411;
const SITE = `http://127.0.0.1:${PORT}/`;
let server: PreviewServer;
beforeAll(async () => {
  const configFile = fileURLToPath(new URL('../vite.config.ts', import.meta.url));
  server = await preview({ configFile, logLevel: 'error', preview: { port: PORT } });
});
afterAll(() => server.close());

describe.each([
  ['chromium', chromium],
  ['firefox', firefox],
  ['webkit', webkit],
] as const)('%s', (engine, type) => {
  let browser: Browser;
  let page: Page;
  let inside: Frame;
  /** What must stay empty: errors, warnings, and requests to another place. */
  let faults: string[] = [];
  let asked: string[] = [];
  beforeAll(async () => {
    browser = await type.launch();
  });
  afterAll(() => browser.close());
  afterEach(async () => {
    await page.context().close();
    expect(faults).toEqual([]);
  });

  async function open(code = '', options: BrowserContextOptions = {}) {
    faults = [];
    asked = [];
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
      ...options,
    });
    page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on('pageerror', (error) => faults.push(error.message));
    page.on('console', (m) => {
      // Firefox has remarks on the insides of some fonts, such as Roboto Slab.
      if (['error', 'warning'].includes(m.type()) && !m.text().includes('downloadable font: glyf'))
        faults.push(m.text());
    });
    page.on('request', (request) => {
      asked.push(request.url());
      if (!request.url().startsWith(SITE) && !request.url().startsWith('data:')) faults.push(request.url());
    });
    await page.goto(SITE + (code && `#${code}`));
    await ready();
  }
  async function ready() {
    const frame = await page.locator('iframe').elementHandle();
    inside = (await frame?.contentFrame()) as Frame;
    await inside.getByRole('heading', { level: 2 }).first().waitFor();
  }
  const button = (name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' });
  const field = (name: string) => page.getByRole('textbox', { name: new RegExp(`^${name}`) });
  const radio = (name: string) => page.getByRole('radio', { name, exact: true });
  const type_ = async (name: string, text: string) => {
    await field(name).fill(text);
    await field(name).press('Enter');
  };
  /** A value of the theme, as the preview has it. */
  const rule = (name: string) =>
    inside.evaluate((name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim(), name);
  const code = () => page.evaluate(() => location.hash.slice(1));
  const codeIs = (options: Parameters<typeof encodeTheme>[0]) => expect.poll(code).toBe(encodeTheme(options));
  const frames = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

  /** An open list is outside the landmarks of the page, as it must be. */
  async function check(what: string, region = true) {
    await frames();
    for (const place of [page.mainFrame(), inside]) {
      // Colours fade to the other mode. A spinner never ends.
      await place.evaluate(() => {
        const ending = document.getAnimations().filter((a) => a.effect?.getComputedTiming().endTime !== Infinity);
        return Promise.allSettled(ending.map((a) => a.finished));
      });
      if (!(await place.evaluate(() => 'axe' in window))) await place.evaluate(axe.source);
      const found = await place.evaluate(async (region) => {
        const rules = { region: { enabled: region } };
        const { violations } = await (window as unknown as { axe: typeof axe }).axe.run(document, {
          iframes: false,
          rules,
        });
        const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        // axe compares a branch of a tree with all the text nested in it; its name is that of its own row.
        const real = violations.filter(
          (v) => v.id !== 'label-content-name-mismatch' || v.nodes.some((n) => !n.html.includes('role="treeitem"')),
        );
        return [
          ...real.flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.target.join(' ')} ${n.any[0]?.message ?? ''}`)),
          ...(wide > 0 ? [`sticks out by ${wide}px`] : []),
        ];
      }, region);
      expect(found, `${what}, ${place === inside ? 'preview' : 'page'}`).toEqual([]);
    }
  }

  test.each(['light', 'dark'] as const)('accessible in %s, also with something open', async (colorScheme) => {
    await open('', { colorScheme });
    await check('the page');
    for (const name of ['Use this theme', 'Any colour', /^Warning colour/, /^Roundness: /]) {
      await button(name).click();
      await page.getByRole('dialog').waitFor();
      await check(String(name));
      await page.keyboard.press('Escape');
    }
    await page.getByRole('combobox', { name: 'Text font' }).click();
    await page.getByRole('option', { name: /^Inter/ }).waitFor();
    await check('the fonts', false);
    await page.keyboard.press('Escape');
    await radio(colorScheme === 'dark' ? 'Light' : 'Dark').click();
    await check('the other mode in the preview');
    await inside.getByRole('button', { name: 'New repair' }).click();
    await inside.getByRole('dialog').waitFor();
    await check('a dialog in the preview');
  });

  test('fits at every width, in every language, and with text twice as large', async () => {
    await open();
    for (const [width, height, text] of [
      [1440, 900, 100],
      [1024, 768, 100],
      [390, 844, 100],
      [320, 700, 100],
      [320, 700, 200],
    ] as const) {
      await page.setViewportSize({ width, height });
      for (const place of [page.mainFrame(), inside])
        await place.evaluate((size) => document.documentElement.style.setProperty('font-size', size), `${text}%`);
      const at = `${width}px at ${text}%`;
      await check(at);
      if (width >= 1024) continue;
      const thin = await page
        .getByRole('radiogroup', { name: 'Main colour' })
        .getByRole('radio')
        .evaluateAll((all) =>
          all.filter((e) => e.getBoundingClientRect().width < 24).map((e) => e.getAttribute('aria-label')),
        );
      expect(thin, at).toEqual([]);
      for (const name of ['Grey', 'Status', 'Text', 'Headings', 'Roundness', 'Corner', 'Size', 'Colour']) {
        await page.getByRole('radiogroup', { name: 'What to change' }).getByRole('radio', { name }).click();
        await check(`${at}, ${name}`);
      }
      await button('Use this theme').click();
      await check(`${at}, the way out`);
      await page.keyboard.press('Escape');
    }
    await page.setViewportSize({ width: 320, height: 700 });
    for (const place of [page.mainFrame(), inside])
      await place.evaluate(() => document.documentElement.style.removeProperty('font-size'));
    for (const name of ['বাংলা', 'العربية', 'Deutsch']) {
      await page.getByRole('combobox', { name: 'Language of the preview' }).click();
      await page.getByRole('option', { name }).click();
      await check(name);
    }
  });

  test.skipIf(engine === 'webkit')('fits when a person has set text twice as large in the browser', async () => {
    const usual = browser;
    browser = await type.launch({
      args: engine === 'chromium' ? ['--blink-settings=defaultFontSize=32'] : [],
      firefoxUserPrefs: { 'font.size.variable.x-western': 32 },
    });
    try {
      for (const width of [1440, 1024]) {
        await open('', { viewport: { width, height: 900 } });
        expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe('32px');
        await check(`${width}px`);
        await page.context().close();
      }
    } finally {
      await browser.close();
      browser = usual;
    }
  });

  /** What is cut off, or lies outside of its box, in the preview: a control or a text wider than the room for it. */
  const cut = () =>
    inside.evaluate(() => {
      const found: string[] = [];
      const name = (e: Element) => `${e.localName} ${e.textContent?.trim().slice(0, 24)}`;
      for (const e of document.querySelectorAll<HTMLElement>('button, a, h2, h3, p, label, th, td, [role=option]')) {
        const box = e.getBoundingClientRect();
        if (box.width < 2 || !e.clientWidth || !e.textContent?.trim() || e.closest('.sr-only, .truncate')) continue;
        // Room to scroll is no fault.
        let around = e.parentElement;
        while (around && !['auto', 'scroll'].includes(getComputedStyle(around).overflowX))
          around = around.parentElement;
        if (!around && (box.left < -1 || box.right > document.documentElement.clientWidth + 1))
          found.push(`${name(e)} is outside`);
        // The names of the days are cut on purpose, and are whole for a screen reader.
        if (e.matches('button, a, [role=option]') && e.scrollWidth > e.clientWidth + 1 && !e.querySelector('.truncate'))
          found.push(`${name(e)} is wider than its box`);
        if (e.matches('button') && e.scrollHeight > e.clientHeight + 1) found.push(`${name(e)} is higher than its box`);
      }
      return found;
    });

  test.each([
    ['square and compact, in px', { radius: 0, corner: 0, size: 32, unit: 'px' }],
    ['full and roomy, in rem', { radius: 24, corner: 24, size: 44, unit: 'rem' }],
    ['full and roomy, in em', { radius: 24, corner: 2, size: 44, unit: 'em' }],
    [
      'a wide font',
      { radius: 16, corner: 3, font: "'Montserrat', sans-serif", headingFont: "'Playfair Display', serif" },
    ],
  ] as const)('every view holds in every language, small and with large text: %s', async (_, options) => {
    await open(encodeTheme(options));
    // Components comes before it, and has these elements too: a slow computer still shows them.
    const left = ':root:not(:has(.finder))';
    for (const [width, text] of [
      [320, 100],
      [320, 200],
      [1440, 100],
    ] as const) {
      await page.setViewportSize({ width, height: 800 });
      for (const place of [page.mainFrame(), inside])
        await place.evaluate((size) => document.documentElement.style.setProperty('font-size', size), `${text}%`);
      for (const lang of ['বাংলা', 'العربية', 'Deutsch', 'English']) {
        await page.getByRole('combobox', { name: 'Language of the preview' }).click();
        await page.getByRole('option', { name: lang }).click();
        for (const view of ['Screens', 'States', 'Components']) {
          await radio(view).click();
          await inside
            .locator({ Screens: `${left} h3`, States: `${left} thead`, Components: '.finder' }[view] ?? '')
            .first()
            .waitFor();
          await frames();
          const at = `${view}, ${lang}, ${width}px at ${text}%`;
          const wide = await inside.evaluate(() => document.documentElement.scrollWidth - innerWidth);
          // One long word in a row of a list has no room there at 320 px with text twice as large.
          const inBoxes = view === 'Components' && text === 200 ? [] : await cut();
          expect([wide, ...inBoxes], at).toEqual([0]);
        }
      }
    }
  });

  test('a choice is never narrower than its word, also with a wide font', async () => {
    await open('', { viewport: { width: 320, height: 800 } });
    await page.addStyleTag({ content: ':root { font-size: 200% } body { font-family: monospace }' });
    await frames();
    const narrow = await page
      .getByRole('radiogroup', { name: 'What the preview shows' })
      .getByRole('radio')
      .evaluateAll((all) => all.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent));
    expect(narrow).toEqual([]);
    for (const view of ['States', 'Components', 'Screens']) {
      await radio(view).click();
      await expect.poll(() => radio(view).getAttribute('aria-checked')).toBe('true');
    }
  });

  test('every choice goes into the preview, which is not loaded again', async () => {
    await open();
    await inside.evaluate(() => Object.assign(window, { mark: true }));
    await button('Reset').click();
    await codeIs({});
    await radio('jade').click();
    await radio('sage').click();
    await type_('Roundness', '1.25');
    await type_('Corner', '0,25');
    await type_('Size', '45px');
    await codeIs({ color: 'jade', grey: 'sage', radius: 20, corner: 4, size: 45 });
    const add = inside.getByRole('button', { name: 'New repair' });
    expect(
      await add.evaluate((e) => [getComputedStyle(e).borderTopLeftRadius, (e as HTMLElement).offsetHeight]),
    ).toEqual(['20px', 45]);
    await type_('Size', 'big');
    expect(await field('Size').inputValue()).toBe('2.8125');

    const before = await add.boundingBox();
    await radio('px').click();
    expect(await rule('--radius-control')).toBe('20px');
    expect(await add.boundingBox()).toEqual(before);
    await button(/^Roundness: /).click();
    await radio('Large').click();
    await type_('Cards, dialogs and menus', '4');
    expect([await rule('--radius-panel'), await rule('--radius-row')]).toEqual(['4px', '16px']);
    await button('Cards, dialogs and menus: follow again').click();
    expect(await rule('--radius-panel')).toBe('22px');
    await page.keyboard.press('Escape');

    await radio('Dark').click();
    expect(await inside.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe('dark');
    await page.getByRole('combobox', { name: 'Language of the preview' }).click();
    await page.getByRole('option', { name: 'العربية' }).click();
    await inside.getByRole('heading', { name: 'الإصلاحات' }).waitFor();
    expect(await inside.evaluate(() => [document.documentElement.dir, 'mark' in window])).toEqual(['rtl', true]);
  });

  test('the whole page goes light and dark, also against the setting of the device', async () => {
    const scheme = (e: Element) => [getComputedStyle(e).colorScheme, getComputedStyle(e).backgroundColor];
    for (const [device, other] of [
      ['light', 'Dark'],
      ['dark', 'Light'],
    ] as const) {
      await open(encodeTheme({}), { colorScheme: device });
      const tools = page.getByRole('region', { name: 'Your choices' });
      const [before, fill] = await tools.evaluate(scheme);
      expect(before).toBe(device);
      await radio(other).click();
      await expect.poll(() => tools.evaluate(scheme).then(([now]) => now)).toBe(other.toLowerCase());
      expect((await tools.evaluate(scheme))[1]).not.toBe(fill);
      await check('the page in the other mode');
    }
  });

  test('a toast in Components is as wide as in an app', async () => {
    await open(encodeTheme({}));
    await radio('Components').click();
    await inside.getByRole('button', { name: 'Send the order' }).click();
    const toast = inside.getByRole('listitem').filter({ hasText: 'Order sent' });
    await toast.waitFor();
    const box = (await toast.boundingBox())!;
    expect(box.width).toBeLessThanOrEqual(384);
    expect(box.x + box.width).toBeGreaterThan(1400);
  });

  test('a status colour of your own is moved to be readable, and a note says so', async () => {
    await open(encodeTheme({}));
    await button(/^Warning colour/).click();
    await field('Colour code').fill('#ffeb3b');
    await field('Colour code').press('Enter');
    await page.keyboard.press('Escape');
    await page.getByText('Moved a little, to be easy to read: Warning colour.').waitFor();
    await codeIs({ status: { warning: '#ffeb3b' } });
    await check('an own status colour');
  });

  test('hard to read colours in a code: it says so, and "Fix" mends them', async () => {
    await open(encodeTheme({ color: 'plum', values: { light: { 'warning-text': '#c98a00' } } }));
    await page.getByText('“Waiting for parts” is too pale to read easily in light.').waitFor();
    const bar = await page.locator('iframe').boundingBox();
    await button('Fix').click();
    await page.getByText('Everything is easy to read, in light and dark.').waitFor();
    expect(await page.locator('iframe').boundingBox()).toEqual(bar);
    await check('after the fix');
    await button('Undo').click();
    await button('Fix').waitFor();
  });

  test('one move of a slider, with the mouse or a key held down, is one step to undo', async () => {
    await open(encodeTheme({}));
    const slider = page.getByRole('slider', { name: 'Roundness' });
    const box = await slider.boundingBox();
    if (!box) throw new Error('no slider');
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    await page.mouse.move(x, y);
    await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(x + i * 4, y);
    await page.mouse.up();
    const moved = await field('Roundness').inputValue();
    expect(Number(moved)).toBeGreaterThan(0.625);
    await slider.focus();
    for (let i = 0; i < 3; i++) await page.keyboard.down('ArrowLeft');
    await page.keyboard.up('ArrowLeft');
    expect(Number(await field('Roundness').inputValue())).toBeCloseTo(Number(moved) - 3 / 16);
    await button('Undo').click();
    expect(await field('Roundness').inputValue()).toBe(moved);
    await button('Undo').click();
    expect(await field('Roundness').inputValue()).toBe('0.625');
    expect(await button('Undo').isDisabled()).toBe(true);
    await button('Redo').click();
    expect(await field('Roundness').inputValue()).toBe(moved);

    // The colour field too.
    await button('Any colour').click();
    const area = await page.getByRole('slider', { name: 'Saturation and brightness' }).boundingBox();
    if (!area) throw new Error('no colour area');
    await page.mouse.move(area.x + 100, area.y + 20);
    await page.mouse.down();
    for (let i = 1; i <= 5; i++) await page.mouse.move(area.x + 100 + i * 9, area.y + 20 + i * 5);
    await page.mouse.up();
    await page.keyboard.press('Escape');
    await button('Undo').click();
    await codeIs({ radius: Number(moved) * 16 });
  });

  test('shuffle keeps what is locked, and many at once do no harm', async () => {
    await open();
    await button('Keep roundness when shuffling').click();
    for (let i = 0; i < 12; i++) await button('Shuffle').click();
    expect(await radio('plum').getAttribute('aria-checked')).toBe('true');
    expect(await field('Roundness').inputValue()).toBe('1');
    for (let i = 0; i < 12; i++) await button('Undo').click();
    await codeIs({
      color: 'plum',
      grey: 'heather',
      radius: 16,
      corner: 3,
      font: "'DM Sans', sans-serif",
      headingFont: "'Lora', serif",
    });
  });

  test('the address has the theme, without a step in the history of the browser', async () => {
    await open();
    const first = await page.evaluate(() => history.length);
    await radio('jade').click();
    await radio('sand').click();
    await inside.getByRole('link', { name: 'Customers' }).click();
    await expect.poll(async () => (await code()).length).toBe(16);
    await expect.poll(() => rule('--color-primary')).toContain('oklch');
    expect(await page.evaluate(() => history.length)).toBe(first);

    // A reload right after a change has it.
    await page.waitForTimeout(900);
    await radio('iris').click();
    await page.reload();
    await ready();
    expect(await radio('iris').getAttribute('aria-checked')).toBe('true');
  });

  /** Leaves, and opens the page as a person does later: without a code, or with one. */
  async function comeBack(code = '') {
    await page.goto('about:blank');
    await page.goto(SITE + (code && `#${code}`));
    await ready();
  }

  test('all is as it was left when the page is opened again', async () => {
    await open('', { colorScheme: 'light' });
    await radio('jade').click();
    await type_('Corner', '0.5');
    await button(/^Keep .*roundness/i).click();
    await radio('Components').click();
    await inside.getByText('84 components').waitFor();
    await radio('Phone').click();
    await radio('Dark').click();
    await page.getByRole('combobox', { name: 'Language' }).click();
    await page.getByRole('option', { name: 'Deutsch' }).click();
    await comeBack();
    await inside.getByText('84 components').waitFor();
    for (const name of ['jade', 'Components', 'Phone', 'Dark'])
      expect(await radio(name).getAttribute('aria-checked'), name).toBe('true');
    expect(await field('Corner').inputValue()).toBe('0.5');
    expect(await button(/^Keep .*roundness/i).getAttribute('aria-pressed')).toBe('true');
    expect(await page.getByRole('combobox', { name: 'Language' }).textContent()).toContain('Deutsch');
    expect(await page.evaluate(() => document.documentElement.className)).toContain('dark');
    // Starting over is a change like any other.
    await button('Reset').click();
    await comeBack();
    expect(await radio('jade').getAttribute('aria-checked')).toBe('false');
    expect(await field('Corner').inputValue()).not.toBe('0.5');
  });

  test('a link from somebody else shows its theme, and takes the place of your own only once you change it', async () => {
    const [plum, iris] = [encodeTheme({ color: 'plum' }), encodeTheme({ color: 'iris' })];
    await open();
    await radio('jade').click();
    await comeBack(plum);
    expect(await radio('plum').getAttribute('aria-checked')).toBe('true');
    await page.evaluate((hash) => location.assign(`#${hash}`), iris);
    await expect.poll(() => radio('iris').getAttribute('aria-checked')).toBe('true');
    await comeBack();
    expect(await radio('jade').getAttribute('aria-checked')).toBe('true');
    await comeBack(plum);
    await type_('Corner', '0.5');
    await comeBack();
    expect(await radio('plum').getAttribute('aria-checked')).toBe('true');
    expect(await field('Corner').inputValue()).toBe('0.5');
  });

  test('it works where the browser keeps nothing, or what is kept makes no sense', async () => {
    await open();
    await page.evaluate(() => {
      for (const name of ['theme', 'locks', 'view', 'width', 'lang', 'mode'])
        localStorage.setItem(`theme-builder-${name}`, 'nonsense');
    });
    await comeBack();
    expect(await radio('Screens').getAttribute('aria-checked')).toBe('true');
    await page.addInitScript(() =>
      Object.defineProperty(window, 'localStorage', {
        get: () => {
          throw new DOMException('Not allowed', 'SecurityError');
        },
      }),
    );
    await comeBack();
    await radio('jade').click();
    await radio('Dark').click();
    await expect.poll(() => rule('--color-primary')).toContain('oklch');
  });

  test('a reload right after two quick changes, or a slider, keeps them', async () => {
    await open(encodeTheme({}));
    await radio('jade').click();
    await radio('iris').click();
    await page.reload();
    await ready();
    expect(await radio('iris').getAttribute('aria-checked')).toBe('true');

    await page.getByRole('slider', { name: 'Roundness' }).focus();
    for (let i = 0; i < 8; i++) await page.keyboard.down('ArrowRight');
    await page.keyboard.up('ArrowRight');
    const now = await field('Roundness').inputValue();
    expect(now).not.toBe('0.625');
    await page.reload();
    await ready();
    expect(await field('Roundness').inputValue()).toBe(now);
  });

  test('a page that is left while a slider still moves has the last theme when a person comes back', async () => {
    await open(encodeTheme({}));
    await page.getByRole('slider', { name: 'Roundness' }).focus();
    for (let i = 0; i < 4; i++) await page.keyboard.down('ArrowRight');
    const now = await field('Roundness').inputValue();
    await page.goto(`${SITE}preview.html`);
    await page.goBack();
    await ready();
    expect(await field('Roundness').inputValue()).toBe(now);
  });

  test('a slider that moves for long does not write the address each time', async () => {
    await open(encodeTheme({}));
    await page.evaluate(() => {
      const real = history.replaceState.bind(history);
      Object.assign(window, { written: 0 });
      history.replaceState = (...args) => {
        (window as unknown as { written: number }).written++;
        real(...args);
      };
    });
    const slider = page.getByRole('slider', { name: 'Roundness' });
    await slider.focus();
    const from = Date.now();
    for (let i = 0; i < 90; i++) await page.keyboard.down(i % 30 < 15 ? 'ArrowRight' : 'ArrowLeft');
    await page.keyboard.up('ArrowLeft');
    const most = (Date.now() - from) / 400 + 3;
    const written = await page.evaluate(() => (window as unknown as { written: number }).written);
    expect(written).toBeGreaterThan(0);
    expect(written).toBeLessThanOrEqual(most);
  });

  test('an address that is opened, edited, wrong, or gone back to', async () => {
    const [jade, plum] = [encodeTheme({ color: 'jade' }), encodeTheme({ color: 'plum', unit: 'px' })];
    await open(jade);
    expect(await radio('jade').getAttribute('aria-checked')).toBe('true');
    expect(await button('Undo').isDisabled()).toBe(true);
    await page.evaluate((hash) => location.assign(`#${hash}`), plum);
    await expect.poll(() => radio('plum').getAttribute('aria-checked')).toBe('true');
    expect(await field('Size').inputValue()).toBe('38');
    await page.evaluate(() => location.assign('#nonsense'));
    await page.getByText('This link has no theme in it').first().waitFor();
    expect(await radio('plum').getAttribute('aria-checked')).toBe('true');
    expect(await code()).toBe('nonsense');
    await page.goBack();
    await expect.poll(code).toBe(plum);
    await page.goBack();
    await expect.poll(() => radio('jade').getAttribute('aria-checked')).toBe('true');
    // A change by a person is still a step to undo.
    await button('Undo').click();
    expect(await radio('plum').getAttribute('aria-checked')).toBe('true');
  });

  test('a wrong code at the start says so, and the page works', async () => {
    await open('nonsense');
    await page.getByText('This link has no theme in it').first().waitFor();
    expect(await code()).toBe('nonsense');
    await check('a wrong code');
    await radio('jade').click();
    await expect.poll(async () => (await code()).length).toBe(16);
  });

  test('the menu of fonts loads only their names, and a chosen font is loaded whole', async () => {
    await open(encodeTheme({}));
    const files = () => asked.filter((url) => url.endsWith('.woff2')).map((url) => url.split('/').pop() ?? '');
    expect(files()).toEqual([]);
    const fonts = page.getByRole('combobox', { name: 'Text font' });
    await fonts.click();
    await expect.poll(() => files().length).toBeGreaterThan(0);
    await frames();
    expect(files().filter((file) => !file.endsWith('.name.woff2'))).toEqual([]);
    for (const [name, sample] of [
      ['Lato', 'Hello'],
      ['Tiro Bangla', 'বাংলা'],
      ['Cairo', 'العربية'],
    ] as const) {
      await fonts.fill(name);
      await page.getByRole('option', { name: new RegExp(`^${name}`) }).click();
      // Only the name, not also the language that the list shows beside it.
      expect(await fonts.inputValue()).toBe(name);
      await expect
        .poll(() =>
          inside.evaluate(
            async ([name, sample]) => {
              const faces = await document.fonts.load(`16px '${name}'`, sample);
              return getComputedStyle(document.body).fontFamily.includes(name) && faces.length > 0;
            },
            [name, sample] as const,
          ),
        )
        .toBe(true);
    }
    await fonts.fill('bangla');
    const bangla = googleFonts.filter(([, , kind]) => kind === 'Bangla').length;
    expect(await page.getByRole('option').count()).toBe(bangla + 1);
  });

  test('a font by its name: typed, refused, and back to the list', async () => {
    await open(encodeTheme({}));
    const fonts = page.getByRole('combobox', { name: 'Text font' });
    await fonts.click();
    await page.getByRole('option', { name: 'Type a name' }).click();
    const own = page.getByRole('textbox', { name: 'Text font, by name' });
    await expect.poll(() => own.evaluate((e) => e === document.activeElement)).toBe(true);
    await page.keyboard.type('Studio 54');
    await page.keyboard.press('Enter');
    await codeIs({ font: "'Studio 54', sans-serif" });
    expect(await own.inputValue()).toBe('Studio 54');
    await own.fill('a; } b');
    await own.press('Enter');
    expect(await own.getAttribute('aria-invalid')).toBe('true');
    await page.getByRole('alert').filter({ hasText: 'This is not a font name' }).waitFor();
    await codeIs({ font: "'Studio 54', sans-serif" });
    await button('Back to the list').click();
    await expect.poll(() => fonts.inputValue()).toBe('Device');
    expect(await fonts.evaluate((e) => e === document.activeElement)).toBe(true);
    await codeIs({});
  });

  test('the field says the font of the theme again after a search that chose nothing', async () => {
    await open(encodeTheme({ font: "'Lato', sans-serif" }));
    const fonts = page.getByRole('combobox', { name: 'Text font' });
    await expect.poll(() => fonts.inputValue()).toBe('Lato');
    await fonts.fill('zz');
    await page.keyboard.press('Tab');
    await expect.poll(() => fonts.inputValue()).toBe('Lato');
    await codeIs({ font: "'Lato', sans-serif" });
  });

  test('an own colour in oklch opens in the picker as it is', async () => {
    await open(encodeTheme({ color: 'oklch(62.8% 0.2577 29.23)' }));
    await button('Any colour').click();
    await expect.poll(() => page.getByRole('dialog').locator('input').first().inputValue()).toMatch(/^#ff0000$/i);
  });

  test('taking the theme along', async () => {
    await open(encodeTheme({ color: 'jade', font: "'Lora', serif" }));
    await button('Use this theme').click();
    const now = await code();
    await page.getByText(`npx bsui apply ${now}`).waitFor();
    expect(await page.getByRole('region', { name: 'The CSS of this theme' }).textContent()).toContain('@theme dark {');
    await page.getByText('https://fonts.googleapis.com/css2?family=Lora:wght@400..700&display=swap').waitFor();
    expect(await field('Link to this theme').inputValue()).toBe(`${SITE}#${now}`);

    await page.evaluate(() => {
      const copied: string[] = [];
      Object.assign(window, { copied });
      const clipboard = { writeText: async (text: string) => copied.push(text) };
      Object.defineProperty(navigator, 'clipboard', { value: clipboard, configurable: true });
    });
    const places = () => page.getByRole('dialog').locator('*').evaluateAll(measure);
    const before = await places();
    await button('Copy command').click();
    await expect.poll(() => button('Copy command').textContent()).toContain('Copied');
    expect(await places()).toEqual(before);
    expect(await page.evaluate(() => (window as unknown as { copied: string[] }).copied)).toEqual([
      `npx bsui apply ${now}`,
    ]);
    await page.evaluate(() => {
      const clipboard = { writeText: () => Promise.reject(new Error('no')) };
      Object.defineProperty(navigator, 'clipboard', { value: clipboard, configurable: true });
    });
    await button('Copy link').click();
    await page.getByText('The browser did not allow copying').first().waitFor();
  });

  /** Where each element is. Icons and texts that are swapped are left out: what is around them counts. */
  const measure = (all: (Element | HTMLElement)[]) =>
    all
      .filter((e) => e.matches('button, input, h1, h3, p, pre, [role=radio], [role=slider], [role=group], iframe'))
      .filter((e) => !e.closest('.sr-only, [role=status]'))
      .map((e) => {
        const { x, y, width, height } = e.getBoundingClientRect();
        const name = e.getAttribute('aria-label') ?? e.textContent?.slice(0, 20);
        // A handle is where its number is.
        return e.matches('[role=slider], p') ? '' : `${name} ${[x, y, width, height].map((n) => n.toFixed(2))}`;
      });

  test.each([1440, 1024, 390])('nothing moves when a control changes, at %i px', async (width) => {
    await open(encodeTheme({}), { viewport: { width, height: 900 } });
    const places = async () => {
      await frames();
      return page.locator('body *').evaluateAll(measure);
    };
    const names = (list: string[]) => list.map((line) => line.replace(/^.*? (?=[-\d.,]+$)/, ''));
    const show = async (name: string) => {
      if (width < 1024)
        await page
          .getByRole('radiogroup', { name: 'What to change' })
          .getByRole('radio', { name, exact: true })
          .click();
    };
    const steps: [string, string, () => Promise<unknown>][] = [
      ['Colour', 'a colour', () => radio('jade').click()],
      ['Colour', 'a lock', () => button('Keep main colour when shuffling').click()],
      ['Grey', 'a grey', () => radio('sand').click()],
      ['Roundness', 'a number', () => type_('Roundness', '1.3')],
      ['Roundness', 'px', () => radio('px').click()],
      ['Corner', 'a round corner', () => type_('Corner', '24')],
      ['Size', 'em', () => radio('em').click()],
      ['Size', 'a size', () => type_('Size', '50px')],
      ['Size', 'undo', () => button('Undo').click()],
      ['Size', 'redo', () => button('Redo').click()],
      ['Size', 'dark', () => radio('Dark').click()],
    ];
    for (const [choice, what, act] of steps) {
      await show(choice);
      const before = names(await places());
      await act();
      expect(names(await places()), what).toEqual(before);
    }
    if (width < 1024) {
      const top = () => page.locator('iframe').evaluate((e) => e.getBoundingClientRect().top);
      const before = await top();
      for (const name of ['Grey', 'Status', 'Text', 'Headings', 'Roundness', 'Corner', 'Size', 'Colour']) {
        await show(name);
        expect(await top(), name).toBe(before);
      }
    }
  });

  test('the page and the preview scroll as one', async () => {
    await open(encodeTheme({}), { viewport: { width: 390, height: 844 } });
    const at = async () => [await page.evaluate(() => scrollY), await inside.evaluate(() => scrollY)] as const;
    await page.mouse.move(200, 700);
    await page.mouse.wheel(0, 900);
    await expect.poll(async () => (await at())[1]).toBeGreaterThan(400);
    // The choices stay, right above the preview, which ends with the window.
    const edges = await page.evaluate(() => {
      const tools = document.querySelector('[aria-label="Your choices"]')?.getBoundingClientRect();
      const frame = document.querySelector('iframe')?.getBoundingClientRect();
      return [tools?.top, (frame?.top ?? 0) - (tools?.bottom ?? 0), frame?.bottom];
    });
    expect(edges.map((n) => Math.round(n ?? -1))).toEqual([0, 0, 844]);

    // To the end, and all of it was seen.
    await page.evaluate(() => scrollTo(0, 1e6));
    await expect
      .poll(() => inside.evaluate(() => Math.abs(document.body.scrollHeight - innerHeight - scrollY)))
      .toBeLessThan(2);

    // A part that gets the focus comes into view, and the page is where it would be.
    await page.evaluate(() => scrollTo(0, 0));
    await expect.poll(async () => (await at())[1]).toBe(0);
    const last = inside.getByRole('button', { name: 'Give them the job' });
    await last.focus();
    await expect.poll(async () => (await at())[0]).toBeGreaterThan(400);
    await frames();
    const place = await last.boundingBox();
    expect(place && place.y > 190 && place.y + place.height <= 844, JSON.stringify(place)).toBe(true);
  });

  test('a dialog opens in the middle of the preview, and stays while the theme changes', async () => {
    await open(encodeTheme({}));
    await inside.getByRole('button', { name: 'New repair' }).click();
    const dialog = inside.getByRole('dialog');
    await dialog.waitFor();
    const [box, frame] = [await dialog.boundingBox(), await page.locator('iframe').boundingBox()];
    if (!box || !frame) throw new Error('no dialog');
    expect(Math.abs(box.y + box.height / 2 - (frame.y + frame.height / 2))).toBeLessThan(2);
    expect(box.y).toBeGreaterThan(frame.y);
    await radio('jade').click();
    await type_('Size', '50px');
    expect(await dialog.isVisible()).toBe(true);
    expect(await field('Size').inputValue()).toBe('3.125');
    // Behind an open dialog the page stays where it is.
    await page.mouse.move(700, 700);
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await inside.getByRole('combobox', { name: 'Who repairs it?' }).click();
    await inside.getByRole('option', { name: 'Sumaiya' }).click();
    await inside.getByRole('button', { name: 'Close' }).click();
    await dialog.waitFor({ state: 'detached' });
    await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe('');
    await page.mouse.move(700, 600);
    await page.mouse.wheel(0, 300);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);

    await inside.getByRole('button', { name: 'Tell them' }).click();
    await inside.getByText('They have a message now').first().waitFor();
  });

  test('a press in the preview closes what is open in the tools', async () => {
    await open();
    await button('Any colour').click();
    await page.getByRole('dialog').waitFor();
    await inside.getByRole('textbox', { name: 'Customer' }).click();
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    expect(await inside.evaluate(() => document.activeElement?.tagName)).toBe('INPUT');
  });

  test('a phone is 390 px wide, and the preview knows it', async () => {
    await open();
    await radio('Phone').click();
    await expect.poll(() => inside.evaluate(() => innerWidth)).toBe(390);
    expect(await inside.evaluate(() => matchMedia('(max-width: 400px)').matches)).toBe(true);
    await check('a phone');
    await radio('Wide').click();
    await expect.poll(() => inside.evaluate(() => innerWidth)).toBe(1440);
  });

  test('with the keyboard alone', async () => {
    await open(encodeTheme({}));
    // WebKit goes to buttons only with Option, as Safari does.
    const tab = engine === 'webkit' ? 'Alt+Tab' : 'Tab';
    const active = (place: Page | Frame = page) =>
      place.evaluate(() => {
        const e = document.activeElement as HTMLElement;
        return e.getAttribute('aria-label') ?? e.textContent?.trim() ?? '';
      });
    await page.keyboard.press(tab);
    expect(await active()).toBe('Skip to the preview');
    const stops: string[] = [];
    for (let i = 0; i < 40 && !(await inside.evaluate(() => document.hasFocus())); i++) {
      await page.keyboard.press(tab);
      stops.push(await active());
    }
    for (const name of ['Undo', 'rem', 'Use this theme', 'black', 'Any colour', 'ash', 'Text font', 'Roundness'])
      expect(stops, stops.join(' > ')).toContain(name);
    expect(stops).toContain('Light');
    // From the last tool into the preview, and back out of it.
    expect(await inside.evaluate(() => document.activeElement !== document.body)).toBe(true);
    await page.keyboard.press(`Shift+${tab}`);
    await expect.poll(() => active()).toBe('Light');

    await page.evaluate(() => (document.querySelector('header button') as HTMLElement).focus());
    await page.keyboard.press('Enter');
    await page.keyboard.press(tab);
    await expect.poll(() => inside.evaluate(() => document.activeElement?.tagName)).not.toBe('BODY');

    await page.getByRole('radio', { name: 'black' }).focus();
    await page.keyboard.press('ArrowRight');
    await codeIs({ color: 'chili' });
  });

  test('the keyboard keeps its place when a button has done its work, and icons say what they do', async () => {
    await open(encodeTheme({ color: 'plum', panelRadius: 4, values: { light: { 'warning-text': '#c98a00' } } }));
    const active = () =>
      page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent);
    await radio('jade').click();
    const undo = button('Undo');
    await undo.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Enter');
    expect([await active(), await undo.getAttribute('aria-disabled')]).toEqual(['Undo', 'true']);
    await page.keyboard.press('ArrowRight');
    expect(await active()).toBe('Redo');
    await page.getByRole('tooltip').filter({ hasText: 'Redo' }).waitFor();
    await page.keyboard.press('Enter');
    expect(await radio('jade').getAttribute('aria-checked')).toBe('true');

    await button('Fix').focus();
    await page.keyboard.press('Enter');
    await expect.poll(active).toBe('Everything is easy to read, in light and dark.');

    await button(/^Roundness: /).click();
    await button('Cards, dialogs and menus: follow again').focus();
    await page.keyboard.press('Enter');
    await expect.poll(active).toBe('Cards, dialogs and menus');
    await page.keyboard.press('Escape');

    await button('Keep grey when shuffling').hover();
    await page.getByRole('tooltip').filter({ hasText: 'Keep grey when shuffling' }).waitFor();
  });

  test('a corner without roundness is not called round', async () => {
    await open(encodeTheme({ radius: 0, corner: 0 }));
    const now = page.getByRole('group', { name: 'Corner', exact: true });
    expect(await now.getByText('rem', { exact: true }).count()).toBe(1);
    await type_('Roundness', '1');
    await type_('Corner', '1');
    await now.getByText('round', { exact: true }).waitFor();
  });

  test('at 1024 px the tools of the preview are on one line', async () => {
    await open('', { viewport: { width: 1024, height: 768 } });
    const top = (name: string) => radio(name).evaluate((e) => e.parentElement?.getBoundingClientRect().top);
    expect(await top('Light')).toBe(await top('Screens'));
  });

  describe('the view of all states', () => {
    const table = () => inside.getByRole('table', { name: 'States' });
    const script = /\/states-[^/]*\.js$/;
    async function openStates(options: BrowserContextOptions = {}, code = encodeTheme({})) {
      await open(code, options);
      await radio('States').click();
      await table().waitFor();
    }
    /** All that one sees of a part and what is in it. Not where it is, nor that it is only a picture. */
    const styleOf = (e: Element) =>
      [e, ...e.querySelectorAll('*')].flatMap((e, at) =>
        ['', '::before', '::after'].flatMap((pseudo) => {
          const style = getComputedStyle(e, pseudo);
          return [...style]
            .filter((name) => !/interactivity|inert|user-|origin/.test(name))
            .map((name) => `${at} ${e.tagName}${pseudo} ${name}: ${style.getPropertyValue(name)}`);
        }),
      );
    /** The example of a part in a column, by the name of the part. */
    const cell = (row: string, column: string) =>
      table()
        .getByRole('row')
        .filter({ has: inside.getByRole('rowheader', { name: row, exact: true }) })
        .locator('> td')
        .nth(['Normal', 'Hover', 'Keyboard focus', 'Disabled', 'Error', 'Loading', 'Chosen'].indexOf(column));
    const drawn = (row: string, column: string) => cell(row, column).locator('[data-look]');
    const rowNames = () => table().getByRole('rowheader').allTextContents();
    const settle = async () => {
      await frames();
      await inside.evaluate(() =>
        Promise.allSettled(
          document
            .getAnimations()
            .filter((a) => a.effect?.getComputedTiming().endTime !== Infinity)
            .map((a) => a.finished),
        ),
      );
    };

    test('it comes when it is asked for, between Screens and Components, and changes nothing else', async () => {
      await open(encodeTheme({}));
      const views = page.getByRole('radiogroup', { name: 'What the preview shows' }).getByRole('radio');
      expect(await views.allTextContents()).toEqual(['Screens', 'States', 'Components']);
      expect(asked.filter((url) => script.test(url))).toEqual([]);
      const now = await code();
      await radio('States').click();
      await table().waitFor();
      expect(asked.filter((url) => script.test(url))).toHaveLength(1);
      expect(asked.filter((url) => /\/components-[^/]*\.js$/.test(url))).toEqual([]);
      expect(await table().getByRole('columnheader').allTextContents()).toEqual([
        ...['Part', 'Normal', 'Hover', 'Keyboard focus', 'Disabled', 'Error', 'Loading', 'Chosen'],
      ]);
      expect((await rowNames()).length).toBeGreaterThan(14);
      expect(await code()).toBe(now);
      expect(await button('Undo').isDisabled()).toBe(true);
      await radio('Screens').click();
      await inside.getByRole('table', { name: 'Repairs' }).waitFor();
      expect(await table().count()).toBe(0);
    });

    test.each(['light', 'dark'] as const)('a drawn hover is what a real one looks like, in %s', async (colorScheme) => {
      await openStates({ colorScheme }, encodeTheme({ color: 'jade' }));
      let seen = 0;
      for (const row of await rowNames()) {
        if (!(await drawn(row, 'Hover').count())) continue;
        const part = await drawn(row, 'Hover').evaluate((e) => {
          const date = e.getAttribute('data-date');
          return date ? `[data-date="${date}"]` : e.getAttribute('role') === 'option' ? '[role=option]' : e.localName;
        });
        const real = cell(row, 'Normal').locator(part).first();
        await real.scrollIntoViewIfNeeded();
        await page.mouse.move(2, 2);
        await settle();
        const before = await real.evaluate(styleOf);
        await real.hover();
        await settle();
        const after = await real.evaluate(styleOf);
        expect(after, `${row} changes`).not.toEqual(before);
        expect(await drawn(row, 'Hover').evaluate(styleOf), row).toEqual(after);
        seen++;
      }
      expect(seen).toBe(13);
    });

    test('a drawn focus is what a real one looks like, and only the normal parts can be reached', async () => {
      await openStates();
      const tab = engine === 'webkit' ? 'Alt+Tab' : 'Tab';
      await inside.evaluate(() => {
        document.body.tabIndex = -1;
        document.body.focus();
      });
      const names = await rowNames();
      const seen = new Set<string>();
      for (let i = 0; i < names.length * 2 && seen.size < names.length; i++) {
        await page.keyboard.press(tab);
        const at = () =>
          inside.evaluate(() => {
            const e = document.activeElement as HTMLElement;
            const row = e.closest('tr:has(> [scope=row])');
            const cell = [...(row?.children ?? [])].find((part) => part.contains(e)) as
              | HTMLTableCellElement
              | undefined;
            return [row?.querySelector('th')?.textContent ?? '', cell?.cellIndex, e.getAttribute('role')];
          });
        const [row, column, role] = (await at()) as [string, number, string];
        // The frame of the table, when it scrolls, and the text under the tabs.
        if (!row || role === 'tabpanel') continue;
        expect(column, row).toBe(1);
        // They start on the one that is chosen. The keyboard chooses the other.
        if (row === 'Tabs' || row === 'SegmentedControl') await page.keyboard.press('ArrowLeft');
        await settle();
        const real = await inside.locator('*:focus').evaluate(styleOf);
        expect(await drawn(row, 'Keyboard focus').evaluate(styleOf), row).toEqual(real);
        seen.add(row);
      }
      expect([...seen]).toEqual(names);
    });

    test('every other state is there, and what does not exist is said', async () => {
      await openStates();
      expect(await cell('Button, primary', 'Loading').locator('[aria-busy=true]').count()).toBe(1);
      expect(await cell('Button, primary', 'Disabled').locator('button:disabled').count()).toBe(1);
      for (const name of ['Input', 'Textarea', 'Select', 'Checkbox'])
        expect(await cell(name, 'Error').locator('[aria-invalid=true]').count(), name).toBe(1);
      const boxes = cell('Checkbox', 'Chosen').locator('button');
      expect(await boxes.evaluateAll((all) => all.map((e) => e.getAttribute('aria-checked')))).toEqual([
        'true',
        'mixed',
      ]);
      expect(await cell('Calendar, a day', 'Chosen').locator('button[data-selected]:visible').count()).toBe(1);
      expect(await cell('Input', 'Hover').textContent()).toBe('–None');
      // Each state that is drawn looks different from the normal one: no column promises what is not there.
      const same = await table()
        .locator('tbody tr')
        .evaluateAll((all) =>
          all.flatMap((row) => {
            const html = (at: number) => row.querySelector(`td:nth-of-type(${at}) [inert]`)?.innerHTML;
            return [4, 5, 6, 7]
              .filter((at) => html(at) && html(at) === html(2))
              .map((at) => `${row.textContent} ${at}`);
          }),
        );
      expect(same).toEqual([]);
      // Pictures say nothing more: a screen reader finds only the normal ones.
      const read = await table()
        .locator('tbody :is(button, input, textarea, a, [role=slider], [role=option], [role=tab])')
        .evaluateAll((all) => all.filter((e) => !e.closest('[inert]')).map((e) => e.closest('tr > td:nth-child(2)')));
      expect(read.length).toBeGreaterThan(20);
      expect(read).not.toContain(null);
      expect(await cell('Button, danger', 'Hover').textContent()).toContain('Picture');
    });

    test('no part has a look of its own while it is pressed, so there is no column for it', async () => {
      await openStates();
      const pressed = await inside.evaluate(() => {
        const found: string[] = [];
        const walk = (rules: CSSRuleList) => {
          for (const rule of rules) {
            if (rule instanceof CSSStyleRule && /(?<!\\):active\b/.test(rule.selectorText))
              found.push(...[...rule.style].filter((name) => name !== 'cursor'));
            if ('cssRules' in rule) walk(rule.cssRules as CSSRuleList);
          }
        };
        for (const sheet of document.styleSheets) walk(sheet.cssRules);
        return found;
      });
      expect(pressed).toEqual([]);
    });

    test('the normal parts can be used, and the theme reaches all while it shows', async () => {
      await openStates();
      await cell('Switch', 'Normal').getByRole('switch').click();
      await cell('Select', 'Normal').getByRole('combobox').click();
      await inside.getByRole('option', { name: 'Small' }).click();
      expect(await cell('Select', 'Normal').getByRole('combobox').textContent()).toContain('Small');
      await cell('Link', 'Normal').getByRole('link').click();
      await type_('Roundness', '20px');
      await radio('Dark').click();
      const style = (at: string) =>
        cell('Button, primary', at)
          .locator('button')
          .evaluate((e) => [getComputedStyle(e).borderTopLeftRadius, getComputedStyle(e).colorScheme]);
      expect(await style('Hover')).toEqual(['20px', 'dark']);
      expect(await cell('Switch', 'Normal').getByRole('switch').getAttribute('aria-checked')).toBe('true');
    });

    test.skipIf(engine === 'firefox')('a phone, which has no hover, shows the drawn one', async () => {
      await openStates({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
      expect(await inside.evaluate(() => matchMedia('(hover: hover)').matches)).toBe(false);
      const colors = (column: string) =>
        cell('Listbox, a row', column)
          .locator('[role=option]')
          .evaluate((e) => getComputedStyle(e).backgroundColor);
      expect(await colors('Hover')).not.toBe(await colors('Normal'));
    });

    test('its rules still do in Components what they did', async () => {
      await openStates();
      await radio('Components').click();
      const day = inside.getByRole('group', { name: 'DateField', exact: true }).getByRole('spinbutton').first();
      await day.waitFor();
      const colour = () => day.evaluate((e) => getComputedStyle(e).backgroundColor);
      const before = await colour();
      await day.focus();
      expect(await colour()).not.toBe(before);
    });

    test.each(['light', 'dark'] as const)('accessible in %s', async (colorScheme) => {
      await openStates({ colorScheme }, encodeTheme({ color: 'mango' }));
      await check('all states');
    });

    test('nothing moves when a normal part changes', async () => {
      await openStates();
      const places = () =>
        table()
          .locator('tbody :is(th, td, button, input)')
          .evaluateAll((all) =>
            all
              .filter((e) => e.checkVisibility())
              .map((e) => {
                const { x, y, width, height } = e.getBoundingClientRect();
                return [x, y + scrollY, width, height].map((n) => n.toFixed(2)).join();
              }),
          );
      const before = await places();
      for (const [name, part] of [
        ['Checkbox', 'button'],
        ['RadioGroup', 'button'],
        ['Switch', 'button'],
        ['Toggle', 'button'],
        ['SegmentedControl', 'button'],
        ['Tabs', 'button'],
        ['Listbox, a row', '[role=option]'],
        ['Calendar, a day', '[data-date="2026-12-09"]'],
      ] as const) {
        await cell(name, 'Normal').locator(part).first().click();
        await settle();
        expect(await places(), name).toEqual(before);
      }
    });

    test('the names of the columns stay in view on a wide screen, and stand by each part on a phone', async () => {
      await openStates();
      const head = table().getByRole('columnheader', { name: 'Loading' });
      // Nothing is cut off at the side, where the frame of the table does not scroll.
      expect(await table().evaluate((e) => e.scrollWidth - (e.parentElement?.clientWidth ?? 0))).toBe(0);
      expect(await cell('Link', 'Normal').getByText('Normal').isVisible()).toBe(false);
      await page.evaluate(() => scrollTo(0, 500));
      await expect.poll(() => inside.evaluate(() => scrollY)).toBeGreaterThan(100);
      await expect.poll(() => head.evaluate((e) => Math.round(e.getBoundingClientRect().top))).toBe(0);
      await page.setViewportSize({ width: 390, height: 844 });
      expect(await cell('Link', 'Normal').getByText('Normal').isVisible()).toBe(true);
      const name = table().getByRole('rowheader', { name: 'Link' });
      const x = () => name.evaluate((e) => Math.round(e.getBoundingClientRect().left));
      const at = await x();
      await table().evaluate((e) => e.parentElement?.scrollTo(300, 0));
      expect(await x()).toBe(at);
    });

    test('without a connection it says so, and the other views still work', async () => {
      await open(encodeTheme({}));
      await page.route(script, (route) => route.abort());
      await radio('States').click();
      const alert = inside.getByRole('alert');
      await alert.waitFor();
      expect(await alert.textContent()).toContain('The states could not be loaded');
      await radio('Components').click();
      await inside.getByRole('searchbox', { name: 'Find a component' }).waitFor();
      expect(faults.filter((text) => !/ERR_FAILED|dynamically imported|Importing a module|states-/.test(text))).toEqual(
        [],
      );
      faults = [];
    });
  });

  describe('the view of all components', () => {
    const names = Object.values(groups).flat();
    const heading = (name: string, level: number) => inside.getByRole('heading', { name, level, exact: true });
    /** The box of one component, so that nothing is found that is elsewhere on the page. */
    const box = (name: string) => inside.getByRole('group', { name, exact: true });
    const search = () => inside.getByRole('searchbox', { name: 'Find a component' });
    /** The names that can be seen, from top to bottom. */
    const shown = () => inside.locator('h3[id^="name-"]:visible').allTextContents();
    const activeIn = () => inside.evaluate(() => document.activeElement?.textContent);
    const script = /\/components-[^/]*\.js$/;
    async function openComponents(options: BrowserContextOptions = {}, code = encodeTheme({})) {
      await open(code, options);
      await radio('Components').click();
      await search().waitFor();
    }

    test('it comes when it is asked for, has every component, and changes nothing else', async () => {
      await open(encodeTheme({}));
      await inside.evaluate(() => Object.assign(window, { mark: true }));
      await radio('jade').click();
      await page.waitForTimeout(500);
      const now = await code();
      expect(asked.filter((url) => script.test(url))).toEqual([]);
      await radio('Components').click();
      await search().waitFor();
      expect(asked.filter((url) => script.test(url))).toHaveLength(1);
      await expect.poll(() => inside.getByRole('table', { name: 'Repairs' }).count()).toBe(0);

      expect(await shown()).toEqual(names.map(nameOf));
      const empty = await inside.locator('[role=group][aria-labelledby^="name-"]').evaluateAll((boxes) =>
        boxes
          .filter((box) => {
            const parts = [...box.querySelectorAll('*')].map((e) => e.getBoundingClientRect());
            return !parts.some(({ width, height }) => width > 14 && height > 14);
          })
          .map((box) => box.getAttribute('aria-labelledby')),
      );
      expect(empty).toEqual([]);
      const ids = await inside.locator('[id]').evaluateAll((all) => all.map((e) => e.id));
      expect(ids.filter((id, at) => ids.indexOf(id) !== at)).toEqual([]);

      expect(await code()).toBe(now);
      await radio('Screens').click();
      await inside.getByRole('table', { name: 'Repairs' }).waitFor();
      expect(await search().count()).toBe(0);
      expect(await inside.evaluate(() => 'mark' in window)).toBe(true);
      await button('Undo').click();
      await codeIs({});
      expect(await button('Undo').isDisabled()).toBe(true);
    });

    test('the theme, dark and right to left reach it while it shows, and what was done there stays', async () => {
      await openComponents();
      await box('Checkbox').getByRole('checkbox', { name: 'Make it a gift' }).click();
      await search().fill('box');
      await type_('Roundness', '20px');
      await radio('Dark').click();
      await page.getByRole('combobox', { name: 'Language of the preview' }).click();
      await page.getByRole('option', { name: 'العربية' }).click();
      await expect.poll(() => inside.evaluate(() => document.documentElement.dir)).toBe('rtl');
      expect(await shown()).toEqual(['Checkbox', 'Listbox', 'Combobox']);
      expect(await box('Checkbox').getByRole('checkbox', { name: 'Gift wrap' }).getAttribute('aria-checked')).toBe(
        'true',
      );
      await search().fill('');
      // An English line keeps its order: "84 components", not "components 84".
      const order = await inside.locator('.finder [role=status]').evaluate((e) => {
        const words = document.createTreeWalker(e, NodeFilter.SHOW_TEXT).nextNode() as Text;
        const left = (from: number, to: number) => {
          const range = document.createRange();
          range.setStart(words, from);
          range.setEnd(words, to);
          return range.getBoundingClientRect().left;
        };
        return left(0, 2) < left(3, words.length);
      });
      expect(order).toBe(true);
      const tabs = box('Tabs');
      const style = await box('Dialog')
        .getByRole('button')
        .evaluate((e) => [getComputedStyle(e).borderTopLeftRadius, getComputedStyle(e).colorScheme]);
      expect(style).toEqual(['20px', 'dark']);
      const [first, second] = [
        await tabs.getByRole('tab', { name: 'Details' }).boundingBox(),
        await tabs.getByRole('tab', { name: 'Brewing' }).boundingBox(),
      ];
      expect(first && second && first.x > second.x).toBe(true);
      await tabs.getByRole('tab', { name: 'Details' }).click();
      await page.keyboard.press('ArrowLeft');
      await tabs.getByRole('tabpanel', { name: 'Brewing' }).waitFor();
      await box('Sheet').getByRole('button').click();
      await inside.getByRole('dialog', { name: 'Filters' }).waitFor();
      await check('right to left, with a sheet');
    });

    test('basics and forms can be used', async () => {
      await openComponents();
      const save = box('Button').getByRole('button').first();
      await save.click();
      await expect.poll(() => save.getAttribute('aria-busy')).toBe('true');
      await expect.poll(() => save.getAttribute('aria-busy'), { timeout: 4000 }).not.toBe('true');

      await box('Input').getByRole('textbox').fill('Nadia');
      await box('NativeSelect').getByRole('combobox').selectOption('Japan');
      expect(await box('NativeSelect').getByRole('combobox').inputValue()).toBe('jp');
      const all = box('Checkbox').getByRole('checkbox', { name: 'Make it a gift' });
      expect(await all.getAttribute('aria-checked')).toBe('mixed');
      await all.click();
      expect(await box('Checkbox').getByRole('checkbox', { checked: true }).count()).toBe(3);
      await box('RadioGroup').getByRole('radio', { name: 'Home delivery' }).focus();
      await page.keyboard.press('ArrowDown');
      expect(await box('RadioGroup').getByRole('radio', { name: 'Pick up' }).getAttribute('aria-checked')).toBe('true');
      const [first, second] = [box('Switch').getByRole('switch').first(), box('Switch').getByRole('switch').last()];
      await first.focus();
      await page.keyboard.press('Space');
      expect(await second.isDisabled()).toBe(true);
      const volume = box('Slider').getByRole('slider', { name: 'Volume' });
      await volume.focus();
      await page.keyboard.press('ArrowRight');
      expect(await volume.getAttribute('aria-valuenow')).toBe('41');
      const pin = box('Toggle').getByRole('button', { name: 'Keep on top' });
      await pin.click();
      expect(await pin.getAttribute('aria-pressed')).toBe('true');
      const italic = box('ToggleGroup').getByRole('button', { name: 'Italic' });
      await italic.click();
      expect(await italic.getAttribute('aria-pressed')).toBe('true');
      await box('SegmentedControl').getByRole('radio', { name: 'Month' }).click();
      expect(await box('SegmentedControl').getByRole('radio', { checked: true }).textContent()).toBe('Month');

      await box('Field').getByRole('textbox').fill('x'.repeat(43));
      await box('Field').getByText('That is 3 too many.').waitFor();
      await box('Form').getByRole('textbox', { name: 'First name' }).fill('Mei');
      await page.keyboard.press('Enter');
      await box('Form').getByText('Saved: Mei').waitFor();
      await box('FormField').getByRole('textbox', { name: 'Email' }).fill('a@b.c');
      await expect.poll(() => box('FormField').getByText('Write the whole address').count()).toBe(0);
      await box('SearchInput').getByRole('searchbox').fill('mi');
      await expect.poll(() => box('SearchInput').getByRole('status').textContent()).toBe('Jasmine, Mint');
      const password = box('PasswordInput').getByLabel('New password');
      await password.fill('long enough');
      await box('PasswordInput').getByText('Good. Longer is stronger.').waitFor();
      await box('PasswordInput').getByRole('button').click();
      expect(await password.getAttribute('type')).toBe('text');
    });

    test('panels and menus open in the preview, and close again', async () => {
      await openComponents();
      for (const [name, role, title] of [
        ['Dialog', 'dialog', 'Edit profile'],
        ['AlertDialog', 'alertdialog', 'Leave without saving?'],
        ['ConfirmDialog', 'alertdialog', 'Delete 3 orders?'],
        ['Popover', 'dialog', undefined],
        ['Sheet', 'dialog', 'Filters'],
        ['Drawer', 'dialog', 'Your basket'],
      ] as const) {
        const trigger = box(name).getByRole('button');
        await trigger.click();
        const panel = inside.getByRole(role, title ? { name: title } : {});
        await panel.waitFor();
        expect(await inside.evaluate(() => document.activeElement !== document.body), name).toBe(true);
        if (name === 'Dialog') {
          await frames();
          const place = await panel.boundingBox();
          const room = await page.locator('iframe').boundingBox();
          if (!place || !room) throw new Error('no dialog');
          expect(Math.abs(place.y + place.height / 2 - room.y - room.height / 2)).toBeLessThan(2);
        }
        await page.keyboard.press('Escape');
        await panel.waitFor({ state: 'detached' });
        await expect.poll(() => trigger.evaluate((e) => e === document.activeElement)).toBe(true);
      }

      await box('ConfirmDialog').getByRole('button').click();
      const confirm = inside.getByRole('alertdialog');
      await confirm.getByRole('textbox').fill('delete');
      await confirm.getByRole('button', { name: 'Delete' }).click();
      await confirm.waitFor({ state: 'detached' });

      await box('Tooltip').getByRole('button').hover();
      await inside.getByRole('tooltip').waitFor();
      await box('HoverCard').getByRole('link').hover();
      await inside.getByText('Buys for three tea rooms').waitFor();
      await page.mouse.move(2, 2);

      await box('Toast').getByRole('button', { name: 'Send the order' }).click();
      const toast = inside.getByRole('listitem').filter({ hasText: 'It arrives on Tuesday.' });
      await toast.waitFor();
      const [low, view] = [await toast.boundingBox(), await page.locator('iframe').boundingBox()];
      if (!low || !view) throw new Error('no toast');
      expect(low.y > view.y && low.y + low.height <= 900, JSON.stringify(low)).toBe(true);
      await toast.getByRole('button', { name: 'Undo' }).click();
      await inside.getByText('Order taken back').first().waitFor();

      const order = box('DropdownMenu').getByRole('button', { name: 'Order' });
      await order.focus();
      await page.keyboard.press('Enter');
      await inside.getByRole('menu').waitFor();
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await order.click();
      expect(await inside.getByRole('menuitemcheckbox').getAttribute('aria-checked')).toBe('false');
      await page.keyboard.press('Escape');
      await box('SplitButton').getByRole('button', { name: 'More ways to publish' }).click();
      await inside.getByRole('menuitem', { name: 'Schedule for later' }).click();
      expect(await box('SplitButton').getByRole('status').textContent()).toBe('Scheduled');
      await box('ContextMenu').getByText('Right-click here, or hold').click({ button: 'right' });
      await inside.getByRole('menuitem', { name: 'Archive' }).click();
      await box('ContextMenu').getByText('Archived').waitFor();
      await box('Menubar').getByRole('menuitem', { name: 'File' }).click();
      await page.keyboard.press('ArrowRight');
      await inside.getByRole('menuitemradio', { name: 'Grid' }).click();

      await box('Select').getByRole('combobox').click();
      await inside.getByRole('option', { name: 'Light' }).click();
      expect(await box('Select').getByRole('combobox').textContent()).toContain('Light');
      await box('Listbox').getByRole('option', { name: 'Large' }).click();
      expect(await box('Listbox').getByRole('option', { selected: true }).textContent()).toContain('Large');
      await box('Combobox').getByRole('combobox').fill('ced');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await expect.poll(() => box('Combobox').getByRole('combobox').inputValue()).toBe('Cedar smoked');
      await box('MultiSelect').getByRole('combobox').click();
      await inside.getByRole('option', { name: 'Honey' }).click();
      await page.keyboard.press('Escape');
      await box('MultiSelect').getByText('Honey').first().waitFor();
    });

    test('navigation and display can be used, and no link leads out of the preview', async () => {
      await openComponents();
      await box('Tabs').getByRole('tab', { name: 'Reviews' }).click();
      await box('Tabs').getByText('No reviews yet.').waitFor();
      await box('Accordion').getByRole('button', { name: 'Can I send tea back?' }).click();
      await box('Accordion').getByText('Yes, within 14 days').waitFor();
      await box('Collapsible').getByRole('button').click();
      await box('Collapsible').getByText('The bell does not work').waitFor();
      const handle = box('Splitter').getByRole('separator');
      const size = await handle.getAttribute('aria-valuenow');
      await handle.focus();
      await page.keyboard.press('ArrowRight');
      expect(await handle.getAttribute('aria-valuenow')).not.toBe(size);
      await box('Pagination').getByRole('button', { name: /next/i }).click();
      await expect.poll(() => box('Pagination').locator('[aria-current]').textContent()).toBe('3');
      const bold = box('Toolbar').getByRole('button', { name: 'Bold' });
      await bold.focus();
      await page.keyboard.press('Space');
      expect(await bold.getAttribute('aria-pressed')).toBe('false');
      await box('TreeView').getByRole('treeitem', { name: 'Photos' }).first().focus();
      await page.keyboard.press('ArrowLeft');
      await expect.poll(() => box('TreeView').getByRole('treeitem', { name: 'sencha.jpg' }).count()).toBe(0);
      await box('Stepper').getByRole('button', { name: 'Next' }).click();
      await expect.poll(() => box('Stepper').locator('[aria-current=step]').textContent()).toContain('Payment');

      const before = [page.url(), inside.url(), await page.evaluate(() => history.length)];
      await box('NavigationMenu').getByRole('button', { name: 'Shop' }).click();
      await inside.getByRole('link', { name: 'Green tea' }).click();
      await box('NavigationMenu').getByRole('link', { name: 'About us' }).click();
      await box('Breadcrumb').getByRole('link', { name: 'Shop' }).click();
      await box('Sidebar').getByRole('link', { name: 'Home' }).click();
      // To this place instead of the real guide: a test asks nothing of another one.
      const link = inside.getByRole('link', { name: 'Guide to Sidebar (opens in a new tab)', exact: true });
      expect(await link.getAttribute('href')).toBe(guideOf('sidebar'));
      await link.evaluate((e, site) => e.setAttribute('href', site), SITE);
      const [guide] = await Promise.all([page.waitForEvent('popup'), link.click()]);
      await guide.waitForURL((url) => url.href.startsWith(SITE));
      await guide.close();
      expect([page.url(), inside.url(), await page.evaluate(() => history.length)]).toEqual(before);
      const links = await inside
        .locator('a')
        .evaluateAll((all) => all.map((e) => [e.getAttribute('href'), (e as HTMLAnchorElement).target]));
      expect(links.filter(([href, target]) => !href?.startsWith('#') && target !== '_blank')).toEqual([]);
      expect(links.filter(([href]) => names.some((name) => href === guideOf(name)))).toHaveLength(names.length - 1);
    });

    test('dates, files, commands and long lists can be used', async () => {
      await openComponents();
      const packs = box('NumberInput').getByLabel('Packs');
      await packs.focus();
      await page.keyboard.press('ArrowUp');
      expect(await packs.inputValue()).toBe('2');
      await box('PinInput').getByRole('textbox').first().focus();
      await page.keyboard.type('123456');
      await box('PinInput').getByText('Checking 123456').waitFor();
      await box('TagsInput').getByRole('textbox').fill('Mint');
      await page.keyboard.press('Enter');
      await box('TagsInput').getByText('Mint', { exact: true }).waitFor();
      await box('FileUpload')
        .locator('input[type=file]')
        .setInputFiles({ name: 'cup.png', mimeType: 'image/png', buffer: Buffer.from('x') });
      await box('FileUpload').getByText('cup.png').waitFor();
      await box('Calendar')
        .getByRole('button', { name: /December 9/ })
        .click();
      await expect.poll(() => box('Calendar').locator('[aria-selected=true]').textContent()).toContain('9');

      const day = box('DatePicker');
      await day.getByRole('button').click();
      const calendar = inside.getByRole('dialog');
      await calendar.waitFor();
      await page.keyboard.press('Enter');
      await calendar.waitFor({ state: 'detached' });
      const year = new Date().getFullYear();
      await expect.poll(() => day.getByRole('spinbutton').last().getAttribute('aria-valuenow')).toBe(String(year));
      for (const name of ['DateTimePicker', 'DateRangePicker']) {
        await box(name).getByRole('button').click();
        await calendar.waitFor();
        await page.keyboard.press('Escape');
        await calendar.waitFor({ state: 'detached' });
      }
      const hour = box('TimeField').getByRole('spinbutton').first();
      await hour.focus();
      await page.keyboard.press('ArrowUp');
      await expect.poll(() => hour.getAttribute('aria-valuenow')).toBe('10');

      await box('ColorPicker').getByRole('textbox').fill('#ff0000');
      await page.keyboard.press('Enter');
      await expect.poll(() => box('ColorPicker').locator('input[name=colour]').inputValue()).toMatch(/^#ff0000$/i);
      await box('Command').getByRole('combobox').fill('sales');
      await page.keyboard.press('Enter');
      await box('Command').getByText('Chosen: orders').waitFor();
      await box('CommandDialog').getByRole('button').click();
      const commands = inside.getByRole('dialog', { name: 'Commands' });
      await commands.getByRole('combobox').fill('xyz');
      await commands.getByText('Nothing found.').waitFor();
      await page.keyboard.press('Escape');
      await commands.waitFor({ state: 'detached' });
      await box('VirtualList').getByText('Customer 1', { exact: true }).hover();
      await page.mouse.wheel(0, 4000);
      await expect.poll(() => box('VirtualList').getByText('Customer 1', { exact: true }).count()).toBe(0);
      await box('Carousel').getByRole('button', { name: /next/i }).click();
      await expect
        .poll(() =>
          box('Carousel')
            .getByRole('button', { name: /previous/i })
            .isDisabled(),
        )
        .toBe(false);
    });

    test('search: what fits, how many, nothing, and all again', async () => {
      await openComponents({ viewport: { width: 360, height: 740 } });
      const says = () => inside.locator('.finder [role=status]').textContent();
      expect(await says()).toBe('84 components');
      await search().click();
      await page.keyboard.type('date p');
      expect(await shown()).toEqual(['DatePicker']);
      expect(await says()).toBe('1 component');
      expect(await heading('Basics and forms', 2).count()).toBe(0);
      const jump = inside.getByRole('navigation', { name: 'Groups' }).getByRole('button');
      expect(await jump.evaluateAll((all) => all.map((e) => (e as HTMLButtonElement).disabled))).toEqual([
        true,
        true,
        true,
        false,
      ]);
      await check('one found');
      await search().fill('teapot');
      await expect.poll(says).toBe('No component has that name.');
      expect(await shown()).toEqual([]);
      await check('nothing found');
      await inside.locator('.finder').getByRole('button', { name: 'Clear' }).click();
      expect(await shown()).toHaveLength(84);
      expect(await says()).toBe('84 components');
      expect(await search().evaluate((e) => e === document.activeElement)).toBe(true);
    });

    test.each([1440, 360])('jump to a group with the keyboard, at %i px, and search from there', async (width) => {
      const height = 844;
      await openComponents({ viewport: { width, height } });
      await search().focus();
      // To the third of the groups.
      const tab = engine === 'webkit' ? 'Alt+Tab' : 'Tab';
      for (let i = 0; i < 3; i++) await page.keyboard.press(tab);
      expect(await activeIn()).toBe('Navigation and display');
      await page.keyboard.press('Enter');
      const title = heading('Navigation and display', 2);
      expect(await title.evaluate((e) => e === document.activeElement)).toBe(true);
      /** How far the title is below the tools and the search, which stay while the page scrolls. */
      const below = () =>
        page.evaluate(() => {
          const frame = document.querySelector('iframe') as HTMLIFrameElement;
          const at = (selector: string) => frame.contentDocument?.querySelector(selector)?.getBoundingClientRect();
          const tools = document.querySelector('[aria-label="Your choices"]')?.getBoundingClientRect().bottom ?? 0;
          const top = frame.getBoundingClientRect().top;
          return (at('#group-display')?.top ?? 0) + top - Math.max(tools, top + (at('.finder')?.bottom ?? 0));
        });
      await expect.poll(async () => (await below()) >= 0 && (await below()) < 120).toBe(true);
      // The next stop is in that group.
      await page.keyboard.press(tab);
      expect(await activeIn()).toContain('Tabs');
      if (width < 1024) return;
      await search().fill('card');
      await expect.poll(() => inside.evaluate(() => scrollY)).toBe(0);
      expect(await shown()).toEqual(['Card', 'HoverCard']);
      await expect.poll(async () => ((await heading('Card', 3).boundingBox())?.y ?? 0) < 844).toBe(true);
    });

    test.each(['light', 'dark'] as const)('accessible in %s', async (colorScheme) => {
      await openComponents({ colorScheme }, encodeTheme({ color: 'mango' }));
      await check('all components');
      for (const name of ['Dialog', 'DropdownMenu', 'Select', 'DatePicker', 'CommandDialog']) {
        await box(name).locator('button').last().click();
        await inside
          .locator(':is([role=dialog], [role=menu], [role=listbox]):visible:not([role=group] *)')
          .first()
          .waitFor();
        await check(`${name}, open`, false);
        await page.keyboard.press('Escape');
      }
    });

    test('fits at every width, with text twice as large, and right to left', async () => {
      await openComponents();
      for (const [width, text] of [
        [1440, 200],
        [1024, 100],
        [390, 100],
        [320, 100],
        [320, 200],
      ] as const) {
        await page.setViewportSize({ width, height: 800 });
        for (const place of [page.mainFrame(), inside])
          await place.evaluate((size) => document.documentElement.style.setProperty('font-size', size), `${text}%`);
        for (const lang of ['العربية', 'English']) {
          await page.getByRole('combobox', { name: 'Language of the preview' }).click();
          await page.getByRole('option', { name: lang }).click();
          await check(`${width}px at ${text}%, ${lang}`);
          // Also inside the preview: what is too wide for its box is cut off, or lies over the next one.
          const over = await inside.locator('[role=group][aria-labelledby^="name-"]').evaluateAll((boxes) =>
            boxes.flatMap((box) => {
              const room = box.getBoundingClientRect();
              return [...box.children]
                .filter((e) => {
                  const { left, right, width } = e.getBoundingClientRect();
                  return (
                    width > 1 && getComputedStyle(e).position !== 'fixed' && (left < room.left || right > room.right)
                  );
                })
                .map(() => box.getAttribute('aria-labelledby'));
            }),
          );
          expect(over, `${width}px at ${text}%, ${lang}`).toEqual([]);
        }
      }
    });

    test('nothing moves when a control changes', async () => {
      await openComponents();
      const places = (name: string) =>
        box(name)
          .locator('button, input, h2, [role=tab]')
          .evaluateAll((all) =>
            all
              .filter((e) => !e.closest('[hidden]'))
              .map((e) => {
                const { x, y, width, height } = e.getBoundingClientRect();
                return [x, y + scrollY, width, height].map((n) => n.toFixed(2)).join();
              }),
          );
      for (const [name, act] of [
        ['Button', () => box('Button').getByRole('button').first().click()],
        ['Checkbox', () => box('Checkbox').getByRole('checkbox').first().click()],
        ['RadioGroup', () => box('RadioGroup').getByRole('radio').last().click()],
        ['Switch', () => box('Switch').getByRole('switch').first().click()],
        ['Toggle', () => box('Toggle').getByRole('button').last().click()],
        ['ToggleGroup', () => box('ToggleGroup').getByRole('button').last().click()],
        ['SegmentedControl', () => box('SegmentedControl').getByRole('radio').last().click()],
        ['Tabs', () => box('Tabs').getByRole('tab').last().click()],
        ['Collapsible', () => box('Collapsible').getByRole('button').click()],
        ['Pagination', () => box('Pagination').getByRole('button', { name: '3' }).click()],
        ['Toolbar', () => box('Toolbar').getByRole('button').first().click()],
        ['SplitButton', () => box('SplitButton').getByRole('button').first().click()],
      ] as const) {
        const before = await places(name);
        expect(before.length, name).toBeGreaterThan(0);
        await act();
        await frames();
        expect(await places(name), name).toEqual(before);
      }
      const photo = box('ContextMenu').getByText('Right-click here, or hold');
      const before = await photo.boundingBox();
      await photo.click({ button: 'right' });
      await inside.getByRole('menuitem', { name: 'Open' }).click();
      const after = await box('ContextMenu').getByText('Opened').boundingBox();
      expect([after?.x, after?.width]).toEqual([before?.x, before?.width]);

      // The bar of the search, too, also when nothing is found.
      const bar = () =>
        inside.locator('.finder nav button').evaluateAll((all) => all.map((e) => e.getBoundingClientRect().x));
      const at = await bar();
      for (const text of ['date', 'nothing like it']) {
        await search().fill(text);
        expect(await bar(), text).toEqual(at);
      }
    });

    test('a slow connection shows that it loads, and a quick change of mind is kept', async () => {
      await open(encodeTheme({}));
      let release = () => {};
      const held = new Promise<void>((resolve) => {
        release = resolve;
      });
      await page.route(script, async (route) => {
        await held;
        await route.continue();
      });
      await radio('Components').click();
      await inside.getByRole('status', { name: 'Loading the components' }).waitFor();
      await radio('Screens').click();
      await inside.getByRole('table', { name: 'Repairs' }).waitFor();
      release();
      await page.waitForTimeout(400);
      expect(await search().count()).toBe(0);
      await radio('Components').click();
      await search().waitFor();
    });

    test('without a connection it says so, and Screens still works', async () => {
      await open(encodeTheme({}));
      await page.route(script, (route) => route.abort());
      await radio('Components').click();
      const alert = inside.getByRole('alert');
      await alert.waitFor();
      expect(await alert.textContent()).toContain('could not be loaded');
      await radio('Screens').click();
      await inside.getByRole('table', { name: 'Repairs' }).waitFor();
      expect(await alert.count()).toBe(0);
      // What the browser itself says of the lost file, and nothing else.
      expect(
        faults.filter((text) => !/ERR_FAILED|dynamically imported|Importing a module|components-/.test(text)),
      ).toEqual([]);
      faults = [];
    });
  });
});
