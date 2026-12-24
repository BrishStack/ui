import { bx } from '@brishstack/css/merge';
import { CalendarIcon } from '@brishstack/icons/jsx';
import { effect, type Renderable, signal, splitProps, untrack } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type CalendarDate, toISODate } from '@brishstack/primitives/calendar';
import { createControllable, mergeRefs } from '@brishstack/primitives/internal';
import { Popover } from '@brishstack/primitives/popover';
import { buttonClass } from '../button/index.js';
import { useThemeScope } from '../theme-scope/index.js';
import { createGroupName } from './group-name.js';
import type { MonthLabels } from './month.js';
import { fade, panel } from './pointing.js';
import { partsBox } from './segmented.js';

/** What the three date pickers have in common, besides their value. */
export type DatePickerBaseProps = Omit<PartProps<'div'>, 'children' | 'as' | 'render'> & {
  /** The language of names, digits and order. By default the browser's. */
  locale?: string | undefined;
  /** Another calendar, such as `persian` or `bangla-bd`. Values stay Gregorian. */
  calendar?: string | undefined;
  /** 0 is Sunday. By default the language's. */
  firstDayOfWeek?: number | undefined;
  min?: CalendarDate | undefined;
  max?: CalendarDate | undefined;
  isDateUnavailable?: ((date: CalendarDate) => boolean) | undefined;
  disabled?: boolean | undefined;
  /** With a name: the form is not sent while it is empty. */
  required?: boolean | undefined;
};
export type DatePickerLabels = (NonNullable<MonthLabels> & { open?: string | undefined }) | undefined;

export const dateOptions = ['locale', 'calendar', 'firstDayOfWeek', 'min', 'max', 'isDateUnavailable'] as const;

/** Whether a typed date is one that the calendar would not let you choose. */
export const ruledOut = (props: DatePickerBaseProps) => (date: CalendarDate) => {
  const day = toISODate(date);
  return Boolean(
    (props.min && day < toISODate(props.min)) ||
      (props.max && day > toISODate(props.max)) ||
      props.isDateUnavailable?.(date),
  );
};

/**
 * A value made of two halves, which people fill in one after the other. The value is whole or `null`;
 * a half that is there is kept while the other is missing, or while the two do not go together.
 */
export function createHalves<V extends object, A, B>(options: {
  value: () => V | null | undefined;
  defaultValue: V | null | undefined;
  onChange: (value: V | null) => void;
  split: (value: V) => [A, B];
  /** `null` when the two do not go together. */
  join: (a: A, b: B) => V | null;
}) {
  type Halves = [A | null, B | null];
  const [value, setValue] = createControllable<V | null>({
    value: options.value,
    defaultValue: options.defaultValue ?? null,
    onChange: options.onChange,
  });
  const [draft, setDraft] = signal<Halves | undefined>(undefined);
  // A whole value, also one from the parent, takes the place of what was half typed.
  effect(() => {
    if (value()) setDraft(undefined);
  });
  const halves = (): Halves => {
    const whole = value();
    return draft() ?? (whole ? options.split(whole) : [null, null]);
  };
  const put = (next: Halves) => {
    const [a, b] = next;
    const whole = a !== null && b !== null ? options.join(a, b) : null;
    setDraft(whole ? undefined : next);
    setValue(whole);
  };
  return {
    value,
    setValue,
    first: () => halves()[0],
    second: () => halves()[1],
    setFirst: (a: A | null) => put([a, untrack(halves)[1]]),
    setSecond: (b: B | null) => put([untrack(halves)[0], b]),
    /** Both are there, but do not go together. */
    clash: () => {
      const [a, b] = draft() ?? [null, null];
      return a !== null && b !== null;
    },
  };
}

type FrameProps = Omit<PartProps<'div'>, 'children'> & {
  open: boolean;
  setOpen: (open: boolean) => void;
  labels: DatePickerLabels;
  disabled: boolean | undefined;
  /** The parts to type in. */
  children: Renderable;
  /** Made each time the panel opens. */
  month: () => Renderable;
};

/** The field with its calendar button, and the panel that the button opens. */
export function DatePickerFrame(props: FrameProps): Renderable {
  const scope = useThemeScope();
  const name = createGroupName();
  let field: HTMLElement | undefined;
  const [own, rest] = splitProps(props, ['open', 'setOpen', 'labels', 'disabled', 'children', 'month', 'class', 'ref']);
  /** The panel has the name of the field. */
  const title = () => {
    const by = field?.getAttribute('aria-labelledby');
    return props['aria-label'] ?? ((by && document.getElementById(by)?.textContent) || label());
  };
  const label = () => own.labels?.open ?? 'Choose from a calendar';
  const Panel = () => (
    <Popover.Content aria-label={title()} class={bx(panel, fade, 'z-50 w-74 max-w-[calc(100vw-1rem)] p-3.5', scope())}>
      {own.month()}
    </Popover.Content>
  );
  return (
    <Popover.Root offset={6} placement="bottom-start" open={own.open} onOpenChange={own.setOpen}>
      <Popover.Anchor
        role="group"
        {...rest}
        ref={mergeRefs<HTMLElement>(own.ref as never, (el: HTMLElement) => {
          field = el;
          name(el);
        })}
        class={bx(partsBox, 'pe-10', own.class)}
      >
        {own.children}
        <Popover.Trigger
          aria-label={label()}
          disabled={own.disabled}
          class={buttonClass({
            variant: 'ghost',
            size: 'sm',
            class: 'absolute end-1 top-[calc(var(--ui-control)/2-1rem-1px)] size-8 min-h-0 p-0 text-quiet',
          })}
        >
          <CalendarIcon />
        </Popover.Trigger>
      </Popover.Anchor>
      <Panel />
    </Popover.Root>
  );
}
