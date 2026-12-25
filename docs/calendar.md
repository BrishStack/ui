# Calendar

A month that is always in view, to choose a day from.

```tsx live height=330
import { Calendar } from '@brishstack/ui/calendar';

export default () => <Calendar defaultValue={{ year: 2026, month: 12, day: 24 }} />;
```

## Good to know

- A date is `{ year, month, day }`, with no time and no time zone. `toISODate()`, `parseDate()` and `today()` from `@brishstack/ui/calendar` help.
- Names, digits and the order of the parts follow `locale`. `calendar` shows another calendar, such as `persian` or `bangla-bd`; values stay Gregorian.
- `min`, `max` and `isDateUnavailable` rule days out.
- To hold the date yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- To type the date too, use a [DatePicker](date-picker.md).
- In another language: `labels={{ previous: 'আগের মাস', next: 'পরের মাস' }}`.
- Keys and more are as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/calendar.md).
