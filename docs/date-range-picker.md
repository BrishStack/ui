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

## Hold the days yourself

```tsx live
import { signal } from '@brishstack/js';
import { toISODate, today } from '@brishstack/ui/calendar';
import { type DateRange, DateRangePicker } from '@brishstack/ui/date-range-picker';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [stay, setStay] = signal<DateRange | null>(null);
  const nights = () => {
    const range = stay();
    if (!range) return 0;
    return (
      (Date.parse(toISODate(range.end)) - Date.parse(toISODate(range.start))) /
      86_400_000
    );
  };

  return (
    <div class="grid w-full max-w-sm gap-3">
      <DateRangePicker
        aria-label="Stay"
        min={today()}
        value={stay()}
        onValueChange={setStay}
      />
      <Text role="status" size="sm" tone="quiet">
        {nights()} nights
      </Text>
    </div>
  );
};
```

## Make it look different

```tsx live
import { DateRangePicker } from '@brishstack/ui/date-range-picker';

export default () => (
  <DateRangePicker aria-label="Holiday" class="max-w-sm rounded-none border-2" />
);
```

## Good to know

- The value is `{ start, end }`, or `null` while a date is missing or the end is before the start.
- In the calendar, press the first and the last day, in either order. The same day twice is a stay of one day.
- A range cannot run over a day that `isDateUnavailable` rules out.
- Everything else is as in [DatePicker](date-picker.md). `labels` also takes `start` and `end`.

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
| `value` | `DateRange` |  | The days as `{ start, end }`, or `null`. Use it with `onValueChange`. |
| `defaultValue` | `DateRange` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: DateRange \| null) => void` |  | Runs with `null` while a date is missing, or the end is before the start. |
| `startName` | `string` |  | For a form, as `2026-12-24`. |
| `endName` | `string` |  | The name of the last day in a form, as `2026-12-24`. |
| `labels` | `{ previous, next, end }` |  | The words that it says itself, for another language. |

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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/date-range-picker/index.tsx).

```sh
npx bsui add date-range-picker
```
