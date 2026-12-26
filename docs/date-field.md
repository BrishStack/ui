# DateField

A date that is only typed, part by part, with no calendar to open.

```tsx live
import { DateField } from '@brishstack/ui/date-field';
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <FormField as={DateField} label="Born" name="born" class="max-w-xs" />
);
```

## Good to know

- The value is `null` until the whole date is there. A form gets `2026-12-24`.
- To hold the date yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- A date is `{ year, month, day }`, with no time and no time zone. `toISODate()`, `parseDate()` and `today()` from `@brishstack/ui/calendar` help.
- Names, digits and the order of the parts follow `locale`. `calendar` shows another calendar, such as `persian` or `bangla-bd`; values stay Gregorian.
- It is the quickest for a date people know, such as a birthday. To look for a day, use a [DatePicker](date-picker.md).
- On a right-to-left page the parts stand as in the text of that language.
- With `name` and `required`, a form is not sent while it is empty.
