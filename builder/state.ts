// What the page knows. The theme is in the address, and this browser keeps it with the locks. Undo is only for this visit.
import { effect, memo, signal } from '@brishstack/js';
import { createTheme, encodeTheme } from '../src/theme/index.js';
import { createToaster } from '../src/libraries/brishstack/toast/index.js';
import { createHistory } from './history.js';
import { keep, read } from './kept.js';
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
import { createPace } from './pace.js';
import { say } from './words.js';

export const toaster = createToaster();
const [says, setSays] = signal('');
export { says };
/** Read out by a screen reader. The same words again are read again, so they must differ. */
export const tell = (text: string) => setSays(text === says() ? `${text}\u00a0` : text);

const codeInAddress = () => location.hash.slice(1);
const opened = codeInAddress() ? readCode(codeInAddress()) : undefined;
const left = readCode(read('theme') ?? '');
const first = opened && 'look' in opened ? opened : left;
const theme = 'look' in first ? createHistory(first.look) : createHistory(made, [start]);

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

const [locks, putLocks] = signal<Locks>(
  Object.fromEntries((read('locks') ?? 'color').split(',').map((key) => [key, true])),
);
export { locks };
export function setLocks(next: Locks): void {
  putLocks(next);
  keep(
    'locks',
    Object.keys(next)
      .filter((key) => next[key as Key])
      .join(),
  );
}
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

/** For what went wrong. */
export const complain = (toast: { title: string; description?: string }) =>
  toaster.add({ ...toast, variant: 'danger', duration: 12_000 });

/** The theme the page came with. It may be somebody else's: it is kept only once a person changes it. */
let untouched: string | undefined = code();
const pace = createPace(() => {
  history.replaceState(history.state, '', `#${code()}`);
  if (code() === untouched) return;
  untouched = undefined;
  keep('theme', code());
});

/** Keeps the code in the address, and takes the theme of an address that a person opens, edits or goes back to. */
export function followAddress(): void {
  // A wrong one stays in the address, to be corrected, until something changes.
  let wrong = opened && 'wrong' in opened ? opened.wrong : undefined;
  if (wrong) complain(say.wrong[wrong]);
  effect(() => {
    code();
    if (wrong) wrong = undefined;
    else pace.changed();
  });
  addEventListener('pagehide', pace.now);
  document.addEventListener('visibilitychange', () => document.hidden && pace.now());
  addEventListener('hashchange', () => {
    pace.drop();
    const found = codeInAddress() ? readCode(codeInAddress()) : undefined;
    if (!found) pace.changed();
    else if ('look' in found) {
      untouched = encodeTheme(optionsOf(found.look));
      change(found.look);
    } else complain(say.wrong[found.wrong]);
  });
}

/** One press of a key or a button is one step to undo. */
export function followPresses(): void {
  const press = () => {
    theme.press();
    pace.hold(true);
  };
  const release = () => {
    theme.release();
    pace.hold(false);
  };
  addEventListener('pointerdown', press, true);
  addEventListener('keydown', (event) => event.repeat || press(), true);
  for (const end of ['pointerup', 'pointercancel', 'keyup']) addEventListener(end, release, true);
}
