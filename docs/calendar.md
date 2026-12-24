# Calendar

```tsx
import { Calendar } from '@brishstack/ui/calendar';

<Calendar defaultValue={{ year: 2026, month: 12, day: 24 }} onValueChange={setDay} />
```

- A date is `{ year, month, day }`, with no time and no time zone. `toISODate()`, `parseDate()` and `today()` from `@brishstack/ui/calendar` help.
- Names, digits and the order of the parts follow `locale`. `calendar` shows another calendar, such as `persian` or `bangla-bd`; values stay Gregorian.
- `min`, `max` and `isDateUnavailable` rule days out.
- To type the date too, use a [DatePicker](date-picker.md).
- In another language: `labels={{ previous: 'আগের মাস', next: 'পরের মাস' }}`.
- Keys and more are as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/calendar.md).
