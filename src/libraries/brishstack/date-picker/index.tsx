import { type Renderable, Show, signal, splitProps } from '@brishstack/js';
import { type CalendarDate, Calendar as Primitive, toISODate } from '@brishstack/primitives/calendar';
import { DateField } from '@brishstack/primitives/date-field';
import { createControllable, FormValue } from '@brishstack/primitives/internal';
import {
  type DatePickerBaseProps,
  DatePickerFrame,
  type DatePickerLabels,
  dateOptions,
  ruledOut,
} from '../internal/date-picker.js';
import { Month, monthClass } from '../internal/month.js';
import { parts } from '../../../internal/segmented.js';

export type DatePickerProps = DatePickerBaseProps & {
  value?: CalendarDate | null | undefined;
  defaultValue?: CalendarDate | null | undefined;
  onValueChange?: ((value: CalendarDate | null) => void) | undefined;
  /** For a form, as `2026-12-24`. */
  name?: string | undefined;
  labels?: DatePickerLabels;
};

/** A date, typed or chosen from a calendar. */
export function DatePicker(props: DatePickerProps): Renderable {
  const [open, setOpen] = signal(false);
  const [dates, own, rest] = splitProps(props, dateOptions, [
    'value',
    'defaultValue',
    'onValueChange',
    'name',
    'required',
    'disabled',
    'labels',
  ]);
  const [value, setValue] = createControllable<CalendarDate | null>({
    value: () => own.value,
    defaultValue: own.defaultValue ?? null,
    onChange: (next) => own.onValueChange?.(next),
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
          value={value()}
          onValueChange={(day) => {
            setValue(day);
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
        value={value()}
        onValueChange={setValue}
        class={parts}
      />
      <Show when={own.name !== undefined}>
        <FormValue
          name={own.name as string}
          value={value() ? toISODate(value() as CalendarDate) : ''}
          required={own.required}
          disabled={own.disabled}
        />
      </Show>
    </DatePickerFrame>
  );
}
