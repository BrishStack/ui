import { type Renderable, Show, signal, splitProps } from '@brishstack/js';
import { type CalendarDate, type DateRange, Calendar as Primitive, toISODate } from '@brishstack/primitives/calendar';
import { DateField } from '@brishstack/primitives/date-field';
import { FormValue } from '@brishstack/primitives/internal';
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
import * as look from '../../../components/date-range-picker/look.js';

export type DateRangePickerProps = DatePickerBaseProps & {
  value?: DateRange | null | undefined;
  defaultValue?: DateRange | null | undefined;
  /** Runs with `null` while a date is missing, or the end is before the start. */
  onValueChange?: ((value: DateRange | null) => void) | undefined;
  /** For a form, as `2026-12-24`. */
  startName?: string | undefined;
  endName?: string | undefined;
  labels?: (NonNullable<DatePickerLabels> & { start?: string | undefined; end?: string | undefined }) | undefined;
};

/** The first and the last day of something: typed, or chosen from a calendar. */
export function DateRangePicker(props: DateRangePickerProps): Renderable {
  const [open, setOpen] = signal(false);
  const [dates, own, rest] = splitProps(props, dateOptions, [
    'value',
    'defaultValue',
    'onValueChange',
    'startName',
    'endName',
    'required',
    'disabled',
    'labels',
  ]);
  const both = createHalves<DateRange, CalendarDate, CalendarDate>({
    value: () => own.value,
    defaultValue: own.defaultValue,
    onChange: (next) => own.onValueChange?.(next),
    split: ({ start, end }) => [start, end],
    join: (start, end) => (toISODate(start) <= toISODate(end) ? { start, end } : null),
  });
  const field = (label: string, value: () => CalendarDate | null, set: (value: CalendarDate | null) => void) => (
    <DateField.Root
      aria-label={label}
      locale={dates.locale}
      calendar={dates.calendar}
      isInvalid={ruledOut(dates)}
      disabled={own.disabled}
      value={value()}
      onValueChange={set}
      class={parts}
    />
  );
  const entry = (name: () => string | undefined, value: () => CalendarDate | undefined) => (
    <Show when={name() !== undefined}>
      <FormValue
        name={name() as string}
        value={value() ? toISODate(value() as CalendarDate) : ''}
        required={own.required}
        disabled={own.disabled}
      />
    </Show>
  );
  return (
    <DatePickerFrame
      {...rest}
      aria-invalid={both.clash() ? 'true' : rest['aria-invalid']}
      labels={own.labels}
      disabled={own.disabled}
      open={open()}
      setOpen={setOpen}
      month={() => (
        <Primitive.Range
          autoFocus
          {...dates}
          value={both.value()}
          onValueChange={(range) => {
            both.setValue(range);
            setOpen(false);
          }}
          class={monthClass}
        >
          <Month labels={own.labels} />
        </Primitive.Range>
      )}
    >
      {field(own.labels?.start ?? 'Start date', both.first, both.setFirst)}
      <span aria-hidden="true" class={look.dash}>
        –
      </span>
      {field(own.labels?.end ?? 'End date', both.second, both.setSecond)}
      {entry(
        () => own.startName,
        () => both.value()?.start,
      )}
      {entry(
        () => own.endName,
        () => both.value()?.end,
      )}
    </DatePickerFrame>
  );
}
export type { DateRange };
