// The page in the frame. It gets all it shows from the page around it, and is not loaded again for a new theme.
import { For, Show, signal } from '@brishstack/js';
import { ErrorBoundary, lazy, Suspense } from '@brishstack/js/async';
import { render } from '@brishstack/web';
import { Spinner } from '../src/spinner/index.js';
import { loadFonts } from './fonts.js';
import { Screens } from './screens.js';
import type { Lang } from './shop-words.js';
import { say } from './words.js';
import './app.css';

export interface Shown {
  css: string;
  fonts: string[];
  lang: Lang;
  mode: 'light' | 'dark';
  view: keyof typeof say.views;
}
export type PreviewWindow = Window & { show: (next: Shown) => void };

const Components = lazy(() => import('./components.js'));
const [lang, setLang] = signal<Lang | undefined>(undefined);
const [view, setView] = signal<Shown['view']>('screens');
const style = document.getElementById('theme') as HTMLStyleElement;
// After the default theme, which Vite adds to the end of the head.
document.head.append(style);

(window as unknown as PreviewWindow).show = (next) => {
  const root = document.documentElement;
  if (style.textContent !== next.css) style.textContent = next.css;
  loadFonts(...next.fonts);
  root.classList.toggle('dark', next.mode === 'dark');
  root.classList.toggle('light', next.mode === 'light');
  root.lang = next.lang;
  root.dir = next.lang === 'ar' ? 'rtl' : 'ltr';
  setLang(next.lang);
  setView(next.view);
};
// The links of the made-up shop lead nowhere, and are no step in the history of the browser.
document.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a[href^="#"]')) event.preventDefault();
});

render(
  () => (
    <main class="@container min-h-dvh bg-soft p-4 lg:p-6">
      <h1 lang="en" class="sr-only">
        {say.preview}
      </h1>
      <Show
        when={view() === 'components'}
        fallback={<For each={[lang()].filter((now) => now !== undefined)}>{(now) => <Screens lang={now} />}</For>}
      >
        <ErrorBoundary
          fallback={
            <p lang="en" role="alert">
              {say.noComponents}
            </p>
          }
        >
          <Suspense fallback={<Spinner label={say.loadingComponents} />}>
            <Components />
          </Suspense>
        </ErrorBoundary>
      </Show>
    </main>
  ),
  document.getElementById('app') as HTMLElement,
);
