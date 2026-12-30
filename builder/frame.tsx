import { lockScroll } from '@brishstack/primitives/internal';
import { AlertTriangleIcon, CheckCircleIcon, MoonIcon, SunIcon } from '@brishstack/icons/jsx';
import { createUniqueId, effect, For, onCleanup, type Renderable, Show, signal } from '@brishstack/js';
import { Button, SegmentedControl, Select } from '../src/libraries/brishstack/index.js';
import type { PreviewWindow, Shown } from './preview.js';
import { keptSignal } from './kept.js';
import { type Lang, languages } from './shop-words.js';
import { fixAll, look, moved, previewCss, problems } from './state.js';
import { say } from './words.js';

/** Whether all can be read: what was moved for that, or what is hard to read and a way to mend it. */
function Readable(): Renderable {
  let place!: HTMLDivElement;
  const fix = () => {
    fixAll();
    // The button is gone when all is well: the focus goes to what says so.
    if (!place.contains(document.activeElement)) place.focus();
  };
  const id = createUniqueId();
  const first = () => problems()[0];
  const more = () => say.more(new Set(problems().map(say.problem)).size - 1);
  return (
    // Room for two lines on a narrow screen, and for the button, so that nothing below moves when it changes.
    <div
      ref={(el: HTMLDivElement) => {
        place = el;
      }}
      tabindex={-1}
      class="flex min-h-10 min-w-0 flex-1 basis-72 items-center gap-2.5 rounded-control text-sm outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
    >
      <Show
        when={first()}
        fallback={
          <>
            <CheckCircleIcon class="size-4.5 shrink-0" />
            <p class="min-w-0">{moved().length ? say.movedNote(moved()) : say.readable}</p>
          </>
        }
      >
        {(problem) => (
          <>
            <AlertTriangleIcon class="size-4.5 shrink-0" />
            <p id={id} class="min-w-0">
              <span class="font-semibold">{say.problem(problem())}</span>{' '}
              <span class="text-quiet max-sm:hidden">
                {say.contrast(problem())}
                {more()}
              </span>
            </p>
            <Show when={problems().some(({ fix }) => fix)}>
              <Button size="sm" aria-describedby={id} onClick={fix}>
                {say.fix}
              </Button>
            </Show>
          </>
        )}
      </Show>
    </div>
  );
}

/**
 * The page has one scrollbar, its own. The frame is as high as the room under the tools and stays there; what the page
 * scrolls past them, the frame shows further down. So a dialog in it is in the middle of what one sees.
 */
function follow(frame: HTMLIFrameElement, place: HTMLElement, tools: () => HTMLElement): void {
  const inside = frame.contentWindow as PreviewWindow;
  const root = inside.document.documentElement;
  const app = inside.document.getElementById('app') as HTMLElement;
  /** How far down the tools reach while the page scrolls. */
  let top = 0;
  let shown = 0;
  const scroll = () => {
    const at = place.getBoundingClientRect().top;
    // Moving to a part with the keyboard scrolls the frame itself: the page follows.
    if (Math.abs(inside.scrollY - shown) > 1) {
      shown = inside.scrollY;
      scrollBy({ top: at - top + shown, behavior: 'instant' });
      return;
    }
    const room = innerHeight - top;
    frame.style.height = `${Math.max(Math.min(320, room), Math.min(room, innerHeight - at))}px`;
    inside.scrollTo({ top: Math.max(0, top - at), behavior: 'instant' });
    shown = inside.scrollY;
  };
  const layOut = () => {
    // The choices stay in view, but not on a screen so low that they would fill it.
    const stays = tools().offsetHeight < innerHeight / 2;
    top = stays ? tools().offsetHeight : 0;
    tools().style.position = stays ? 'sticky' : 'static';
    frame.style.top = `${top}px`;
    place.style.height = `${app.offsetHeight}px`;
    scroll();
  };
  // Still before the next picture, and once for both pages.
  let waiting = 0;
  const soon = () => {
    cancelAnimationFrame(waiting);
    waiting = requestAnimationFrame(scroll);
  };
  let unlock: (() => void) | undefined;
  const lock = () => {
    if (root.style.overflow === 'hidden') unlock ??= lockScroll();
    else {
      unlock?.();
      unlock = undefined;
    }
  };
  // A press in the frame is one outside of what is open here. This page does not hear of it by itself.
  const press = () => frame.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));

  const sizes = new ResizeObserver(layOut);
  sizes.observe(tools());
  sizes.observe(app);
  const locks = new MutationObserver(lock);
  locks.observe(root, { attributes: true, attributeFilter: ['style'] });
  addEventListener('scroll', soon, { passive: true });
  addEventListener('resize', layOut);
  inside.addEventListener('scroll', soon, { passive: true });
  inside.document.addEventListener('pointerdown', press, true);
  // The listeners inside end with their page.
  onCleanup(() => {
    sizes.disconnect();
    locks.disconnect();
    unlock?.();
    cancelAnimationFrame(waiting);
    removeEventListener('scroll', soon);
    removeEventListener('resize', layOut);
  });
  layOut();
}

export function Preview(props: { tools: () => HTMLElement; frame: (el: HTMLIFrameElement) => void }): Renderable {
  const device = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const [mode, setMode] = keptSignal<Shown['mode']>('mode', ['light', 'dark'], device);
  const [lang, setLang] = keptSignal('lang', Object.keys(languages) as Lang[], 'en');
  const [view, setView] = keptSignal('view', Object.keys(say.views) as Shown['view'][], 'screens');
  const [width, setWidth] = keptSignal('width', ['wide', 'phone'], 'wide');
  /** The page in the frame, each time it has loaded. */
  const [loaded, setLoaded] = signal<{ page: PreviewWindow } | undefined>(undefined);
  let frame!: HTMLIFrameElement;
  let place!: HTMLDivElement;
  effect(() => {
    const { font, headingFont } = look();
    loaded()?.page.show({ css: previewCss(), fonts: [font, headingFont], lang: lang(), mode: mode(), view: view() });
  });
  // The tools go light and dark with it. Their colours stay those of the default theme.
  effect(() => {
    document.documentElement.classList.toggle('dark', mode() === 'dark');
    document.documentElement.classList.toggle('light', mode() === 'light');
  });
  effect(() => {
    if (loaded()) follow(frame, place, props.tools);
  });
  return (
    <main aria-label={say.preview} class="flex flex-1 flex-col">
      <div class="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2 sm:gap-x-3 lg:px-6">
        <Readable />
        <SegmentedControl.Root
          aria-label={say.view}
          value={view()}
          onValueChange={(next) => setView(next as Shown['view'])}
          class="max-sm:w-full"
        >
          <For each={Object.entries(say.views)}>
            {([key, name]) => (
              <SegmentedControl.Item value={key} class="max-sm:flex-1">
                {name}
              </SegmentedControl.Item>
            )}
          </For>
        </SegmentedControl.Root>
        <SegmentedControl.Root
          aria-label={say.width}
          value={width()}
          onValueChange={(next) => setWidth(next as 'wide' | 'phone')}
          class="max-md:hidden"
        >
          <SegmentedControl.Item value="wide">{say.wide}</SegmentedControl.Item>
          <SegmentedControl.Item value="phone">{say.phone}</SegmentedControl.Item>
        </SegmentedControl.Root>
        <Select.Root value={lang()} onValueChange={(next) => setLang(next as Lang)}>
          <Select.Trigger aria-label={say.language} class="w-25 sm:w-28">
            <span lang={lang()} class="flex-1">
              {languages[lang()].name}
            </span>
          </Select.Trigger>
          <Select.Content>
            <For each={Object.entries(languages)}>
              {([key, { name }]) => (
                <Select.Item value={key} lang={key}>
                  {name}
                </Select.Item>
              )}
            </For>
          </Select.Content>
        </Select.Root>
        <SegmentedControl.Root
          aria-label={say.lightOrDark}
          value={mode()}
          onValueChange={(next) => setMode(next as Shown['mode'])}
        >
          <SegmentedControl.Item value="light" aria-label={say.light} class="px-2.5">
            <SunIcon class="size-4.5" />
          </SegmentedControl.Item>
          <SegmentedControl.Item value="dark" aria-label={say.dark} class="px-2.5">
            <MoonIcon class="size-4.5" />
          </SegmentedControl.Item>
        </SegmentedControl.Root>
      </div>
      <div ref={place} class="bg-soft">
        <iframe
          ref={(el: HTMLIFrameElement) => {
            frame = el;
            props.frame(el);
          }}
          src="preview.html"
          title={say.previewFrame}
          onLoad={() => setLoaded({ page: frame.contentWindow as PreviewWindow })}
          class={`sticky mx-auto block w-full outline-none ${width() === 'phone' ? 'md:max-w-[390px] md:shadow-[0_0_0_1px_var(--color-line)]' : ''}`}
        />
      </div>
    </main>
  );
}
