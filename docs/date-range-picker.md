# DateRangePicker

```tsx
import { DateRangePicker } from '@brishstack/ui/date-range-picker';

<FormField
  as={DateRangePicker}
  label="Stay"
  startName="from"
  endName="to"
  onValueChange={(stay) => stay && book(stay.start, stay.end)}
/>
```

- The value is `{ start, end }`, or `null` while a date is missing or the end is before the start.
- In the calendar, press the first and the last day, in either order. The same day twice is a stay of one day.
- A range cannot run over a day that `isDateUnavailable` rules out.
- Everything else is as in [DatePicker](date-picker.md). `labels` also takes `start` and `end`.
