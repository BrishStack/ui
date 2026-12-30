# TimeField

A time typed part by part, such as when a shop opens.

```tsx live
import { FormField } from '@brishstack/ui/form-field';
import { TimeField } from '@brishstack/ui/time-field';

export default () => (
  <FormField
    as={TimeField}
    label="Opens at"
    name="opens"
    defaultValue={{ hour: 9, minute: 0, second: 0 }}
    class="max-w-xs"
  />
);
```

## 12 or 24 hours, and seconds

```tsx live
import { TimeField } from '@brishstack/ui/time-field';

export default () => (
  <>
    <TimeField
      aria-label="12 hours"
      hourCycle={12}
      defaultValue={{ hour: 18, minute: 30, second: 0 }}
      class="w-32"
    />
    <TimeField
      aria-label="24 hours"
      hourCycle={24}
      defaultValue={{ hour: 18, minute: 30, second: 0 }}
      class="w-32"
    />
    <TimeField aria-label="With seconds" hourCycle={24} showSeconds class="w-36" />
  </>
);
```

## Hold the time yourself

```tsx live height=170
import { signal } from '@brishstack/js';
import { Text } from '@brishstack/ui/text';
import { TimeField, type TimeValue } from '@brishstack/ui/time-field';

export default () => {
  const [at, setAt] = signal<TimeValue | null>({ hour: 7, minute: 15, second: 0 });

  return (
    <div class="grid gap-3">
      <TimeField
        aria-label="Wake up"
        value={at()}
        onValueChange={setAt}
        class="w-36"
      />
      <Text role="status" size="sm" tone="quiet">
        {at()
          ? `${at()!.hour < 12 ? 'In the morning' : 'After noon'}`
          : 'Not a whole time yet'}
      </Text>
    </div>
  );
};
```

## Make it look different

```tsx live
import { TimeField } from '@brishstack/ui/time-field';

export default () => (
  <TimeField
    aria-label="Start"
    class="w-36 rounded-full border-transparent bg-soft px-4"
  />
);
```

## Good to know

- `hour` is always 0 to 23. People see 12 or 24 hours as their language has it; `hourCycle={12}` or `{24}` decides for them.
- To hold the time yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- `showSeconds` adds the seconds.
- A form gets `09:00:00`.
- On a right-to-left page the parts stand as in the text of that language: 09:30 stays 09:30.
- With `name` and `required`, a form is not sent while it is empty.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `TimeValue` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: TimeValue \| null) => void` |  | Runs with the new value. |
| `locale` | `string` | the browser's | The language of names, digits and order, such as `'de'`. |
| `hourCycle` | `12 \| 24` |  | 12 or 24. By default the locale's. |
| `showSeconds` | `boolean` | `false` | Asks for the seconds too. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `labels` | `{ dayPeriod, hour, minute, second }` |  | Names for the parts, in place of the locale's. |
| `value` | `TimeValue` |  | The time as `{ hour, minute }`, or `null`. Use it with `onValueChange`. |
| `name` | `string` |  | Submits the time as `HH:MM:SS` with the form. |
| `required` | `boolean` |  | With a name: the form is not sent while it is empty. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| digits | types the part and moves on when it is full |
| a, p | AM or PM, on that part |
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

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/time-field/index.tsx).

```sh
npx bsui add time-field
```
