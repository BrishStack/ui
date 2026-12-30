# DateField

A date that is only typed, part by part, with no calendar to open.

```tsx live
import { DateField } from '@brishstack/ui/date-field';
import { FormField } from '@brishstack/ui/form-field';

export default () => (
  <FormField as={DateField} label="Born" name="born" class="max-w-xs" />
);
```

## Hold the date yourself

```tsx live
import { signal } from '@brishstack/js';
import { type CalendarDate, toISODate } from '@brishstack/ui/calendar';
import { DateField } from '@brishstack/ui/date-field';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [born, setBorn] = signal<CalendarDate | null>({
    year: 1996,
    month: 4,
    day: 12,
  });

  return (
    <div class="grid gap-3">
      <DateField
        aria-label="Born"
        value={born()}
        onValueChange={setBorn}
        class="w-48"
      />
      <Text role="status" size="sm" tone="quiet">
        {born() ? toISODate(born()!) : 'Not a whole date yet'}
      </Text>
    </div>
  );
};
```

## Another language

The order of the parts follows `locale`:

```tsx live
import { DateField } from '@brishstack/ui/date-field';

export default () => (
  <>
    <DateField aria-label="American" locale="en-US" class="w-44" />
    <DateField aria-label="German" locale="de" class="w-44" />
    <DateField aria-label="Japanese" locale="ja" class="w-44" />
  </>
);
```

## Make it look different

```tsx live
import { DateField } from '@brishstack/ui/date-field';

export default () => (
  <DateField
    aria-label="Date"
    class="w-52 rounded-none border-0 border-b-2 border-primary"
  />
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

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `CalendarDate` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: CalendarDate \| null) => void` |  | A whole date, or `null` once a part is emptied. |
| `locale` | `string` | the browser's | The language of names, digits and order, such as `'de'`. |
| `calendar` | `string` |  | The calendar typed in, as `Calendar.Root` takes it. The value stays Gregorian. |
| `isInvalid` | `(date: CalendarDate) => boolean` |  | A whole date that may not be chosen: it is marked, and the value stays `null`. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `labels` | `{ day, month, year }` |  | Names for the parts, in place of the locale's. |
| `value` | `CalendarDate` |  | The date as `{ year, month, day }`, or `null`. Use it with `onValueChange`. |
| `name` | `string` |  | Submits the date as `YYYY-MM-DD` with the form. |
| `required` | `boolean` |  | With a name: the form is not sent while it is empty. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| digits | types the part and moves on when it is full |
| Up, Down | one more or less, wrapping |
| PageUp, PageDown | a bigger step |
| Home, End | smallest or largest |
| Backspace, Delete | empties the part |
| Left, Right | the part on that side |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--ui-control` | the height of a control |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-invalid:` | the value is wrong |
| `data-invalid:` | what is typed is no date |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/date-field/index.tsx).

```sh
npx bsui add date-field
```
