# DatePicker

```tsx
import { DatePicker } from '@brishstack/ui/date-picker';

<FormField as={DatePicker} label="Delivery day" name="day" min={today()} onValueChange={setDay} />
```

| Prop | Values | Default |
| --- | --- | --- |
| `value`, `defaultValue` | a date, or `null` | `null` |
| `min`, `max` | the first and the last day |  |
| `isDateUnavailable` | a function that rules days out |  |
| `name` | for a form, as `2026-12-24` |  |
| `required` | with a name: the form is not sent while it is empty |  |

- People can type the date or choose it. A typed date that `min`, `max` or `isDateUnavailable` rules out is marked, and is no value.
- A date is `{ year, month, day }`, with no time and no time zone. `toISODate()`, `parseDate()` and `today()` from `@brishstack/ui/calendar` help.
- Names, digits and the order of the parts follow `locale`. `calendar` shows another calendar, such as `persian` or `bangla-bd`; values stay Gregorian.
- In another language: `labels={{ open: 'ক্যালেন্ডার খুলুন', previous: '…', next: '…' }}`.
