import { fileURLToPath } from 'node:url';
import axe from 'axe-core';
import { type Browser, type BrowserContextOptions, chromium, firefox, type Frame, type Page, webkit } from 'playwright';
import { type PreviewServer, preview } from 'vite';
import { afterAll, afterEach, beforeAll, describe, expect, test } from 'vitest';
import { encodeTheme } from '../../src/theme/index.js';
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
    await inside.getByRole('heading', { level: 2 }).waitFor();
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
        return [
          ...violations.flatMap((v) => v.nodes.map((n) => `${v.id}: ${n.target.join(' ')} ${n.any[0]?.message ?? ''}`)),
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
    await codeIs({ font: "'Studio 54', sans-serif" });
    await button('Back to the list').click();
    await expect.poll(() => fonts.inputValue()).toBe('Device');
    expect(await fonts.evaluate((e) => e === document.activeElement)).toBe(true);
    await codeIs({});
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
    for (const name of ['Shuffle', 'rem', 'Use this theme', 'black', 'Any colour', 'ash', 'Text font', 'Roundness'])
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
});
