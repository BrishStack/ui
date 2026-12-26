// What the page knows. The theme, its history and its code in the address; the rest is only for this visit.
import { effect, memo, signal } from '@brishstack/js';
import { createTheme, encodeTheme } from '../src/theme/index.js';
import { createToaster } from '../src/toast/index.js';
import { createHistory } from './history.js';
import {
  fixed,
  type Key,
  type Locks,
  type Look,
  made,
  optionsOf,
  problemsOf,
  readCode,
  shuffledFrom,
  start,
} from './look.js';
import { say } from './words.js';

export const toaster = createToaster();
const [says, setSays] = signal('');
export { says };
/** Read out by a screen reader. The same words again are read again, so they must differ. */
export const tell = (text: string) => setSays(text === says() ? `${text}\u00a0` : text);

const codeInAddress = () => location.hash.slice(1);
const opened = codeInAddress() ? readCode(codeInAddress()) : undefined;
const theme = opened && 'look' in opened ? createHistory(opened.look) : createHistory(made, [start]);

export const look = theme.now;
export const { canUndo, canRedo } = theme;
/** Changes the theme. `of` names what a slider or a colour field changes: one move of it is one step. */
export function change(next: Look, said = '', of?: string): void {
  theme.change(next, of);
  tell(said);
}
export const undo = () => theme.undo() && tell(say.undone);
export const redo = () => theme.redo() && tell(say.redone);
export const reset = () => change(start, say.wasReset);

export const [locks, setLocks] = signal<Locks>({ color: true });
/** On a narrow screen, the one choice that shows. */
export const [open, setOpen] = signal<Key>('color');
export const shuffle = () => change(shuffledFrom(look(), locks()), say.shuffled);

export const options = memo(() => optionsOf(look()));
export const code = memo(() => encodeTheme(options()));
/** For the preview: plain CSS, for a stylesheet that is already loaded. */
export const previewCss = memo(() => createTheme({ ...options(), selector: ':root' }).css);
export const problems = memo(() => problemsOf(look()));
/** The colours that were moved to stay readable. */
export const moved = memo(() => createTheme(options()).changes.map(({ role }) => role));
export function fixAll(): void {
  const next = fixed(look());
  change(next);
  tell(problemsOf(next).length ? say.notAllFixed : say.allFixed);
}

/** For what went wrong. Not `urgent`: a list item with the role of an alert is no longer one of its list. */
export const complain = (toast: { title: string; description?: string }) =>
  toaster.add({ ...toast, variant: 'danger', urgent: false, duration: 12_000 });

/** Keeps the code in the address, and takes the theme of an address that a person opens, edits or goes back to. */
export function followAddress(): void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let last = Number.NEGATIVE_INFINITY;
  const cancel = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  const write = () => {
    cancel();
    last = performance.now();
    history.replaceState(history.state, '', `#${code()}`);
  };
  // A wrong one stays in the address, to be corrected, until something changes.
  let wrong = opened && 'wrong' in opened ? opened.wrong : undefined;
  if (wrong) complain(say.wrong[wrong]);
  effect(() => {
    code();
    cancel();
    // Safari allows 100 in 30 seconds, and a slider makes more.
    const wait = last + 400 - performance.now();
    if (wrong) wrong = undefined;
    else if (wait > 0) timer = setTimeout(write, wait);
    else write();
  });
  addEventListener('pagehide', () => timer && write());
  addEventListener('hashchange', () => {
    cancel();
    const found = codeInAddress() ? readCode(codeInAddress()) : undefined;
    if (!found) write();
    else if ('look' in found) change(found.look);
    else complain(say.wrong[found.wrong]);
  });
}

/** One press of a key or a button is one step to undo. */
export function followPresses(): void {
  addEventListener('pointerdown', theme.press, true);
  addEventListener('keydown', (event) => event.repeat || theme.press(), true);
  for (const end of ['pointerup', 'pointercancel', 'keyup']) addEventListener(end, theme.release, true);
}
