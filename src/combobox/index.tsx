import { bx } from '@brishstack/css/merge';
import { CheckIcon, ChevronsUpDownIcon } from '@brishstack/icons/jsx';
import {
  children as resolve,
  createContext,
  effect,
  onCleanup,
  type Renderable,
  Show,
  signal,
  splitProps,
  untrack,
  useContext,
} from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type ComboboxRootProps as PrimitiveRootProps, Combobox as Primitive } from '@brishstack/primitives/combobox';
import { createControllable } from '@brishstack/primitives/internal';
import { VisuallyHidden } from '@brishstack/primitives/visually-hidden';
import { box, off, typed } from '../internal/control.js';
import { fade, list } from '../internal/pointing.js';
import { row } from '../internal/row.js';
import { useThemeScope } from '../theme-scope/index.js';

type Filter = (text: string, query: string) => boolean;
export type ComboboxRootProps = PrimitiveRootProps & {
  /** Which items stay while typing. Default: those that contain the text. `false` when you choose them yourself. */
  filter?: Filter | false | undefined;
};

type Entry = { value: string; text: () => string };
interface State {
  /** What is being typed. Empty again once the list closes, so that it opens with everything. */
  query: () => string;
  matches: (text: string) => boolean;
  register: (entry: Entry) => void;
  /** Read out while nothing matches. */
  notice: () => string;
  setEmpty: (text: () => string) => void;
  nothing: () => boolean;
}
const ComboboxContext = /* @__PURE__ */ createContext<State | undefined>(undefined);

function useCombobox(): State {
  const state = useContext(ComboboxContext);
  if (!state) throw new Error('@brishstack/ui: a Combobox part must be used inside <Combobox.Root>.');
  return state;
}

const contains: Filter = (text, query) => text.toLocaleLowerCase().includes(query.toLocaleLowerCase());

function Root(props: ComboboxRootProps): Renderable {
  const [own, rest] = splitProps(props, [
    'value',
    'defaultValue',
    'onValueChange',
    'inputValue',
    'defaultInputValue',
    'onInputValueChange',
    'open',
    'onOpenChange',
    'filter',
  ]);
  const [value, setValue] = createControllable({
    value: () => own.value,
    defaultValue: own.defaultValue ?? '',
    onChange: (next) => own.onValueChange?.(next),
  });
  const [open, setOpen] = createControllable({
    value: () => own.open,
    defaultValue: false,
    onChange: (next) => own.onOpenChange?.(next),
  });
  const [text, setText] = signal(own.defaultInputValue ?? '');
  const [query, setQuery] = signal('');
  const [entries, setEntries] = signal<Entry[]>([]);
  const [empty, setEmpty] = signal<() => string>(() => '');
  const matches = (item: string) => {
    const search = query().trim();
    return !search || own.filter === false || (own.filter ?? contains)(item, search);
  };
  const nothing = () => !entries().some((entry) => matches(entry.text()));

  // A value shows as its item's text: one from outside, at the start or later, and one that its owner keeps
  // while the visitor types or empties the field, as long as its item is there. While the list is open, the text is what the visitor types.
  const labelOf = (item: string) =>
    entries()
      .find((entry) => entry.value === item)
      ?.text();
  let shown = '';
  effect(() => {
    const now = value();
    const label = labelOf(now);
    if (!open() && (now !== shown || now !== '')) {
      if (now === '') setText('');
      else if (label !== undefined) setText(label);
      else return;
    }
    shown = now;
  });

  const state: State = {
    query,
    matches,
    nothing,
    register(entry) {
      setEntries((all) => [...all, entry]);
      onCleanup(() => setEntries((all) => all.filter((other) => other !== entry)));
    },
    notice: () => (open() && nothing() ? empty()() : ''),
    setEmpty: (next) => setEmpty(() => next),
  };
  return (
    <ComboboxContext.Provider value={state}>
      <Primitive.Root
        offset={6}
        {...rest}
        value={value()}
        onValueChange={setValue}
        inputValue={own.inputValue ?? text()}
        onInputValueChange={(next) => {
          setText(next);
          setQuery(next);
          own.onInputValueChange?.(next);
          // Escape empties a closed field, and its owner may keep the value.
          if (!next) queueMicrotask(() => !open() && setText(labelOf(value()) ?? ''));
        }}
        open={open()}
        onOpenChange={(next) => {
          if (!next) setQuery('');
          setOpen(next);
        }}
      />
    </ComboboxContext.Provider>
  );
}

/** The field. `class` is for the outside. */
function Input(props: PartProps<'input'>): Renderable {
  const state = useCombobox();
  const [own, rest] = splitProps(props, ['class']);
  return (
    <span class={bx('relative block w-full min-w-0', own.class)}>
      <Primitive.Input {...rest} class={`${box} ${typed} ${off} py-1 ps-3 pe-9`} />
      <ChevronsUpDownIcon class="pointer-events-none absolute end-3 top-1/2 size-4.5 -translate-y-1/2 text-quiet" />
      {/* Beside the field, not in the list: a list may only hold options. */}
      <VisuallyHidden aria-live="polite">{state.notice()}</VisuallyHidden>
    </span>
  );
}

export type ComboboxContentProps = PartProps<'div'> & {
  /** What to say when nothing matches. Default `'Nothing found'`. */
  empty?: string | undefined;
};

function Content(props: ComboboxContentProps): Renderable {
  const state = useCombobox();
  const scope = useThemeScope();
  const [own, rest] = splitProps(props, ['class', 'empty', 'children']);
  const empty = () => own.empty ?? 'Nothing found';
  state.setEmpty(empty);
  return (
    <Primitive.Content {...rest} class={bx(list, fade, 'max-h-80', scope(), own.class)}>
      {own.children}
      <Show when={state.nothing()}>
        <div role="presentation" class="px-2.5 py-1.75 text-quiet">
          {empty()}
        </div>
      </Show>
    </Primitive.Content>
  );
}

export type ComboboxItemProps = PartProps<'div'> & {
  value: string;
  disabled?: boolean | undefined;
  /** What to search in, and what the field says once it is chosen, when the children are more than text. */
  textValue?: string | undefined;
};

function Item(props: ComboboxItemProps): Renderable {
  const state = useCombobox();
  const [own, rest] = splitProps(props, ['class', 'textValue', 'children']);
  const inside = resolve(() => own.children);
  const words = () => {
    const now = inside();
    const parts = Array.isArray(now) ? now : [now];
    return parts.map((part) => (part instanceof Node ? part.textContent : (part ?? ''))).join('');
  };
  const text = () => own.textValue ?? words();
  state.register({ value: untrack(() => props.value), text });
  /** The children, with what was typed marked, when they are one piece of text. */
  const marked = () => {
    const now = inside();
    const query = state.query().trim();
    const at = typeof now === 'string' ? now.toLocaleLowerCase().indexOf(query.toLocaleLowerCase()) : -1;
    if (typeof now !== 'string' || !query || at < 0) return now as Renderable;
    return (
      <>
        {now.slice(0, at)}
        <mark class="bg-transparent font-bold text-primary-text underline underline-offset-3">
          {now.slice(at, at + query.length)}
        </mark>
        {now.slice(at + query.length)}
      </>
    );
  };
  return (
    <Show when={state.matches(text())}>
      <Primitive.Item
        {...rest}
        textValue={text()}
        class={bx(
          row,
          'data-highlighted:bg-soft data-highlighted:inset-ring data-highlighted:inset-ring-edge aria-selected:rounded-ee-[min(var(--radius-row),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] aria-selected:font-semibold',
          own.class,
        )}
      >
        <span class="min-w-0 flex-1">{marked()}</span>
        <CheckIcon class="invisible text-primary-text group-aria-selected:visible" />
      </Primitive.Item>
    </Show>
  );
}

/** A field that finds one of many while you type. Its items filter themselves. */
export const Combobox = { Root, Input, Content, Item };
