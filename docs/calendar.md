# Calendar

A month that is always in view, to choose a day from.

```tsx live height=330
import { Calendar } from '@brishstack/ui/calendar';

export default () => <Calendar defaultValue={{ year: 2026, month: 12, day: 24 }} />;
```

## Hold the day yourself

```tsx live height=390
import { signal } from '@brishstack/js';
import {
  Calendar,
  type CalendarDate,
  toISODate,
  today,
} from '@brishstack/ui/calendar';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [day, setDay] = signal<CalendarDate | null>(today());

  return (
    <div class="grid w-full max-w-74 gap-3">
      <Calendar value={day()} onValueChange={setDay} />
      <Text role="status" tone="quiet">
        {day() ? toISODate(day()!) : 'No day chosen'}
      </Text>
    </div>
  );
};
```

## Rule days out

`min` and `max` are the first and the last day. `isDateUnavailable` gets each day and answers `true` for those that cannot be chosen. Here that is every Sunday:

```tsx live height=340
import { Calendar, type CalendarDate, today } from '@brishstack/ui/calendar';

const isSunday = ({ year, month, day }: CalendarDate) =>
  new Date(year, month - 1, day).getDay() === 0;

export default () => <Calendar min={today()} isDateUnavailable={isSunday} />;
```

## Another language or first day

`locale` sets the names, the digits and the order. `firstDayOfWeek` is `0` for Sunday to `6` for Saturday:

```tsx live height=340
import { Calendar } from '@brishstack/ui/calendar';

export default () => (
  <Calendar
    locale="de"
    firstDayOfWeek={1}
    labels={{ previous: 'Voriger Monat', next: 'Nächster Monat' }}
  />
);
```

## Make it look different

```tsx live height=340
import { Calendar } from '@brishstack/ui/calendar';

export default () => (
  <Calendar class="border-0 bg-soft [--color-on-primary:white] [--color-primary:#0f766e] [--radius-control:9999px]" />
);
```

## Good to know

- A date is `{ year, month, day }`, with no time and no time zone. `toISODate()`, `parseDate()` and `today()` from `@brishstack/ui/calendar` help.
- Names, digits and the order of the parts follow `locale`. `calendar` shows another calendar, such as `persian` or `bangla-bd`; values stay Gregorian.
- `min`, `max` and `isDateUnavailable` rule days out.
- To hold the date yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- To type the date too, use a [DatePicker](date-picker.md).
- In another language: `labels={{ previous: 'আগের মাস', next: 'পরের মাস' }}`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `CalendarDate` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: CalendarDate) => void` |  | Runs with the new value. |
| `locale` | `string` | the browser's | The language of names, digits and order, such as `'de'`. |
| `calendar` | `string` |  | The calendar shown: `'gregory'` (default), one `Intl` knows (`'persian'`, `'islamic-umalqura'`, `'buddhist'`, …) or `'bangla-bd'`. Dates in and out are Gregorian whichever it is. |
| `firstDayOfWeek` | `number` |  | 0 is Sunday. By default the locale's. |
| `min` | `CalendarDate` |  | The first day that can be chosen. |
| `max` | `CalendarDate` |  | The last day that can be chosen. |
| `isDateUnavailable` | `(date: CalendarDate) => boolean` |  | Rules a day out: `(date) => true` when it cannot be chosen. |
| `autoFocus` | `boolean` | `false` | The chosen day gets the focus when the calendar appears. |
| `value` | `CalendarDate` |  | The chosen day as `{ year, month, day }`, or `null`. Use it with `onValueChange`. |
| `labels` | `{ previous, next }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Moves |
| --- | --- |
| Left, Right | a day |
| Up, Down | a week |
| Home, End | to the start or end of the week |
| PageUp, PageDown | a month, or a year with Shift |
| Enter, Space | chooses the day |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--radius-panel` | the corners of a panel |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/calendar/index.tsx).

```sh
npx bsui add calendar
```
