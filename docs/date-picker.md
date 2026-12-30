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

## Hold the date yourself

```tsx live
import { signal } from '@brishstack/js';
import { type CalendarDate, toISODate } from '@brishstack/ui/calendar';
import { DatePicker } from '@brishstack/ui/date-picker';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [day, setDay] = signal<CalendarDate | null>(null);

  return (
    <div class="grid w-full max-w-xs gap-3">
      <DatePicker aria-label="Meeting" value={day()} onValueChange={setDay} />
      <Text role="status" size="sm" tone="quiet">
        {day() ? `Chosen: ${toISODate(day()!)}` : 'No day yet'}
      </Text>
    </div>
  );
};
```

## Rule days out

Here only weekdays can be chosen, from today on. Say so, because people can also type:

```tsx live
import { type CalendarDate, today } from '@brishstack/ui/calendar';
import { DatePicker } from '@brishstack/ui/date-picker';
import { FormField } from '@brishstack/ui/form-field';

const isWeekend = ({ year, month, day }: CalendarDate) =>
  [0, 6].includes(new Date(year, month - 1, day).getDay());

export default () => (
  <FormField
    as={DatePicker}
    label="Visit"
    description="Monday to Friday"
    min={today()}
    isDateUnavailable={isWeekend}
    class="max-w-xs"
  />
);
```

## Make it look different

`class` is for the field:

```tsx live
import { DatePicker } from '@brishstack/ui/date-picker';

export default () => <DatePicker aria-label="Date" class="max-w-56 rounded-full" />;
```

## Good to know

- People can type the date or choose it. A typed date that `min`, `max` or `isDateUnavailable` rules out is marked, and is no value.
- A date is `{ year, month, day }`, with no time and no time zone. `toISODate()`, `parseDate()` and `today()` from `@brishstack/ui/calendar` help.
- Names, digits and the order of the parts follow `locale`. `calendar` shows another calendar, such as `persian` or `bangla-bd`; values stay Gregorian.
- In another language: `labels={{ open: 'ক্যালেন্ডার খুলুন', previous: '…', next: '…' }}`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `locale` | `string` |  | The language of names, digits and order. By default the browser's. |
| `calendar` | `string` |  | Another calendar, such as `persian` or `bangla-bd`. Values stay Gregorian. |
| `firstDayOfWeek` | `number` |  | 0 is Sunday. By default the language's. |
| `min` | `CalendarDate` |  | The first day that can be chosen. |
| `max` | `CalendarDate` |  | The last day that can be chosen. |
| `isDateUnavailable` | `(date: CalendarDate) => boolean` |  | Rules a day out: `(date) => true` when it cannot be chosen. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `required` | `boolean` |  | With a name: the form is not sent while it is empty. |
| `value` | `CalendarDate` |  | The date as `{ year, month, day }`, or `null`. Use it with `onValueChange`. |
| `defaultValue` | `CalendarDate` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: CalendarDate \| null) => void` |  | Runs with the new value. |
| `name` | `string` |  | For a form, as `2026-12-24`. |
| `labels` | `{ previous, next }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space on the trigger | opens on the chosen day |
| Escape | closes and returns to the trigger |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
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
| `--ui-control` | the height of a control |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-invalid:` | the value is wrong |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/date-picker/index.tsx).

```sh
npx bsui add date-picker
```
