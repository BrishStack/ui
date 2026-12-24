# DateField

```tsx
import { DateField } from '@brishstack/ui/date-field';

<FormField as={DateField} label="Born" name="born" onValueChange={setBorn} />
```

- The value is `null` until the whole date is there. A form gets `2026-12-24`.
- A date is `{ year, month, day }`, with no time and no time zone. `toISODate()`, `parseDate()` and `today()` from `@brishstack/ui/calendar` help.
- Names, digits and the order of the parts follow `locale`. `calendar` shows another calendar, such as `persian` or `bangla-bd`; values stay Gregorian.
- It is the quickest for a date people know, such as a birthday. To look for a day, use a [DatePicker](date-picker.md).
- With `name` and `required`, a form is not sent while it is empty.
