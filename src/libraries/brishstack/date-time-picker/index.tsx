import { type Renderable, Show, signal, splitProps } from '@brishstack/js';
import { type CalendarDate, Calendar as Primitive, toISODate } from '@brishstack/primitives/calendar';
import { DateField } from '@brishstack/primitives/date-field';
import { FormValue } from '@brishstack/primitives/internal';
import { TimeField, type TimeValue } from '@brishstack/primitives/time-field';
import {
  createHalves,
  type DatePickerBaseProps,
  DatePickerFrame,
  type DatePickerLabels,
  dateOptions,
  ruledOut,
} from '../internal/date-picker.js';
import { Month, monthClass } from '../internal/month.js';
import { parts } from '../../../internal/segmented.js';
import * as look from '../../../components/date-time-picker/look.js';

/** A day and a time on the clock, with no time zone. */
export type DateTimeValue = CalendarDate & TimeValue;

export type DateTimePickerProps = DatePickerBaseProps & {
  value?: DateTimeValue | null | undefined;
  defaultValue?: DateTimeValue | null | undefined;
  /** Runs with `null` while the date or the time is missing. */
  onValueChange?: ((value: DateTimeValue | null) => void) | undefined;
  /** 12 or 24. By default the language's. */
  hourCycle?: 12 | 24 | undefined;
  showSeconds?: boolean | undefined;
  /** For a form, as `2026-12-24T16:30:00`. */
  name?: string | undefined;
  labels?: DatePickerLabels;
};

const two = (n: number) => String(n).padStart(2, '0');
const text = (v: DateTimeValue) => `${toISODate(v)}T${two(v.hour)}:${two(v.minute)}:${two(v.second)}`;

/** A date and a time in one field. The calendar is for the date; the time is typed. */
export function DateTimePicker(props: DateTimePickerProps): Renderable {
  const [open, setOpen] = signal(false);
  const [dates, own, rest] = splitProps(props, dateOptions, [
    'value',
    'defaultValue',
    'onValueChange',
    'hourCycle',
    'showSeconds',
    'name',
    'required',
    'disabled',
    'labels',
  ]);
  const both = createHalves<DateTimeValue, CalendarDate, TimeValue>({
    value: () => own.value,
    defaultValue: own.defaultValue,
    onChange: (next) => own.onValueChange?.(next),
    split: ({ year, month, day, hour, minute, second }) => [
      { year, month, day },
      { hour, minute, second },
    ],
    join: (date, time) => ({ ...date, ...time }),
  });
  return (
    <DatePickerFrame
      {...rest}
      labels={own.labels}
      disabled={own.disabled}
      open={open()}
      setOpen={setOpen}
      month={() => (
        <Primitive.Root
          autoFocus
          {...dates}
          value={both.first()}
          onValueChange={(day) => {
            both.setFirst(day);
            setOpen(false);
          }}
          class={monthClass}
        >
          <Month labels={own.labels} />
        </Primitive.Root>
      )}
    >
      <DateField.Root
        role="presentation"
        locale={dates.locale}
        calendar={dates.calendar}
        isInvalid={ruledOut(dates)}
        disabled={own.disabled}
        value={both.first()}
        onValueChange={both.setFirst}
        class={parts}
      />
      <TimeField.Root
        role="presentation"
        locale={dates.locale}
        hourCycle={own.hourCycle}
        showSeconds={own.showSeconds}
        disabled={own.disabled}
        value={both.second()}
        onValueChange={both.setSecond}
        class={look.time}
      />
      <Show when={own.name !== undefined}>
        <FormValue
          name={own.name as string}
          value={both.value() ? text(both.value() as DateTimeValue) : ''}
          required={own.required}
          disabled={own.disabled}
        />
      </Show>
    </DatePickerFrame>
  );
}
