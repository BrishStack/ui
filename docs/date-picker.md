# DatePicker

A date that people type, or choose from a calendar that opens under the field.

```tsx live
import { today } from '@brishstack/ui/calendar';
import { DatePicker } from '@brishstack/ui/date-picker';
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <FormField
    as={DatePicker}
    label="Delivery day"
    name="day"
    min={today()}
    class="max-w-xs"
  />
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `value`, `defaultValue` | a date, or `null` | `null` |
| `onValueChange` | runs with the date, or with `null` while it is not whole |  |
| `min`, `max` | the first and the last day |  |
| `isDateUnavailable` | a function that rules days out |  |
| `name` | for a form, as `2026-12-24` |  |
| `required` | with a name: the form is not sent while it is empty |  |

## Good to know

- People can type the date or choose it. A typed date that `min`, `max` or `isDateUnavailable` rules out is marked, and is no value.
- A date is `{ year, month, day }`, with no time and no time zone. `toISODate()`, `parseDate()` and `today()` from `@brishstack/ui/calendar` help.
- Names, digits and the order of the parts follow `locale`. `calendar` shows another calendar, such as `persian` or `bangla-bd`; values stay Gregorian.
- In another language: `labels={{ open: 'ক্যালেন্ডার খুলুন', previous: '…', next: '…' }}`.
