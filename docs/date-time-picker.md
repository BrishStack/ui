# DateTimePicker

A day and a time in one field, such as when to pick up an order.

```tsx live
import { DateTimePicker } from '@brishstack/ui/date-time-picker';
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <FormField as={DateTimePicker} label="Pickup" name="pickup" class="max-w-sm" />
);
```

## Good to know

- The value is `{ year, month, day, hour, minute, second }`, or `null` while the date or the time is missing. A form gets `2026-12-24T16:30:00`.
- It has no time zone: it is the time on the clock at the place you mean. Say which place, if people may be elsewhere.
- `hourCycle` and `showSeconds` are as in [TimeField](time-field.md), everything else as in [DatePicker](date-picker.md).
