# DateTimePicker

A day and a time in one field, such as when to pick up an order.

```tsx live
import { DateTimePicker } from '@brishstack/ui/date-time-picker';
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <FormField as={DateTimePicker} label="Pickup" name="pickup" class="max-w-sm" />
);
```

## 12 or 24 hours

The language decides, unless you do. `showSeconds` asks for the seconds too:

```tsx live
import { DateTimePicker } from '@brishstack/ui/date-time-picker';

export default () => (
  <div class="grid w-full max-w-sm gap-3">
    <DateTimePicker aria-label="12 hours" hourCycle={12} />
    <DateTimePicker aria-label="24 hours" hourCycle={24} />
  </div>
);
```

## Hold it yourself

```tsx live
import { signal } from '@brishstack/js';
import {
  DateTimePicker,
  type DateTimeValue,
} from '@brishstack/ui/date-time-picker';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [at, setAt] = signal<DateTimeValue | null>(null);

  return (
    <div class="grid w-full max-w-sm gap-3">
      <DateTimePicker aria-label="Start" value={at()} onValueChange={setAt} />
      <Text role="status" size="sm" tone="quiet">
        {at()
          ? `Starts at ${at()!.hour}:${String(at()!.minute).padStart(2, '0')}`
          : 'No time yet'}
      </Text>
    </div>
  );
};
```

## Make it look different

```tsx live
import { DateTimePicker } from '@brishstack/ui/date-time-picker';

export default () => (
  <DateTimePicker aria-label="Time" class="max-w-sm border-transparent bg-soft" />
);
```

## Good to know

- The value is `{ year, month, day, hour, minute, second }`, or `null` while the date or the time is missing. A form gets `2026-12-24T16:30:00`.
- It has no time zone: it is the time on the clock at the place you mean. Say which place, if people may be elsewhere.
- `hourCycle` and `showSeconds` are as in [TimeField](time-field.md), everything else as in [DatePicker](date-picker.md).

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
| `value` | `DateTimeValue` |  | The date and the time together, or `null`. Use it with `onValueChange`. |
| `defaultValue` | `DateTimeValue` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: DateTimeValue \| null) => void` |  | Runs with `null` while the date or the time is missing. |
| `hourCycle` | `12 \| 24` |  | 12 or 24. By default the language's. |
| `showSeconds` | `boolean` | `false` | Asks for the seconds too. |
| `name` | `string` |  | For a form, as `2026-12-24T16:30:00`. |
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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/date-time-picker/index.tsx).

```sh
npx bsui add date-time-picker
```
