# NumberInput

A number to type, with a button on each side to step it down or up.

```tsx live
import { FormField } from '@brishstack/ui/form-field';
import { NumberInput } from '@brishstack/ui/number-input';

export default () => (
  <>
    <FormField
      as={NumberInput}
      label="Packs"
      name="packs"
      defaultValue={1}
      min={1}
      max={20}
      class="w-40"
    />
    <FormField
      as={NumberInput}
      label="Weight in kg"
      name="weight"
      defaultValue={0.5}
      step={0.5}
      class="w-40"
    />
  </>
);
```

## Hold the number yourself

```tsx live height=180
import { signal } from '@brishstack/js';
import { NumberInput } from '@brishstack/ui/number-input';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [count, setCount] = signal<number | null>(2);

  return (
    <div class="grid gap-3">
      <NumberInput
        aria-label="Tickets"
        min={0}
        max={9}
        value={count()}
        onValueChange={setCount}
        class="w-36"
      />
      <Text role="status" size="sm" tone="quiet">
        {count() === null ? 'No number yet' : `€${count()! * 12} in all`}
      </Text>
    </div>
  );
};
```

## Another language

Digits and separators follow `locale`. People can type a number the way they write it:

```tsx live
import { NumberInput } from '@brishstack/ui/number-input';

export default () => (
  <>
    <NumberInput
      aria-label="German"
      locale="de"
      defaultValue={1234.5}
      class="w-40"
    />
    <NumberInput
      aria-label="French"
      locale="fr"
      defaultValue={1234.5}
      class="w-40"
    />
  </>
);
```

## Make it look different

```tsx live
import { NumberInput } from '@brishstack/ui/number-input';

export default () => (
  <NumberInput
    aria-label="Rooms"
    defaultValue={1}
    class="w-32 border-transparent bg-soft [--radius-control:0px]"
  />
);
```

## Good to know

- The value is a number, or `null` while the field is empty.
- To hold the number yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- The arrow keys step; Page Up and Page Down step ten times.
- Digits and separators follow `locale`. A form gets the plain number.
- `class` is for the box; other props go to the input.
- In another language: `labels={{ decrease: 'কমান', increase: 'বাড়ান' }}`.
- Not for phone numbers or codes: use an [Input](input.md) with `inputmode="numeric"`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `number` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: number \| null) => void` |  | Runs with the new value. |
| `min` | `number` |  | The least it can be. |
| `max` | `number` |  | The most it can be. |
| `step` | `number` | `1` | How far one step goes. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `locale` | `string` |  | For the digits and separators. Default: the runtime's. |
| `value` | `number` |  | The number, or `null` when it is empty. Use it with `onValueChange`. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |
| `labels` | `{ decrease, increase }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Up, Down | one step |
| PageUp, PageDown | ten steps |
| Home, End | the minimum or maximum, when set |
| Enter | reads what was typed |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/number-input/index.tsx).

```sh
npx bsui add number-input
```
