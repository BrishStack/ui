# DateRangePicker

The first and the last day of something, such as a stay, in one field.

```tsx live
import { DateRangePicker } from '@brishstack/ui/date-range-picker';
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <FormField
    as={DateRangePicker}
    label="Stay"
    startName="from"
    endName="to"
    class="max-w-sm"
  />
);
```

## Good to know

- The value is `{ start, end }`, or `null` while a date is missing or the end is before the start.
- In the calendar, press the first and the last day, in either order. The same day twice is a stay of one day.
- A range cannot run over a day that `isDateUnavailable` rules out.
- Everything else is as in [DatePicker](date-picker.md). `labels` also takes `start` and `end`.
