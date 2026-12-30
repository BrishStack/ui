# Listbox

A list that is always open, to choose one or several options from.

```tsx live
import { Listbox } from '@brishstack/ui/listbox';

export default () => (
  <Listbox.Root aria-label="Size" defaultValue="m" class="max-w-xs">
    <Listbox.Item value="s">Small, 50 g</Listbox.Item>
    <Listbox.Item value="m">Medium, 100 g</Listbox.Item>
    <Listbox.Item value="l">Large, 250 g</Listbox.Item>
  </Listbox.Root>
);
```

## Several at once

```tsx live height=250
import { signal } from '@brishstack/js';
import { Listbox } from '@brishstack/ui/listbox';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [days, setDays] = signal(['mon']);

  return (
    <div class="grid w-full max-w-xs gap-3">
      <Listbox.Root
        type="multiple"
        aria-label="Days"
        value={days()}
        onValueChange={setDays}
      >
        <Listbox.Item value="mon">Monday</Listbox.Item>
        <Listbox.Item value="wed">Wednesday</Listbox.Item>
        <Listbox.Item value="fri" disabled>
          Friday, full
        </Listbox.Item>
      </Listbox.Root>
      <Text role="status" size="sm" tone="quiet">
        {days().length} chosen
      </Text>
    </div>
  );
};
```

## Make it look different

```tsx live height=230
import { Listbox } from '@brishstack/ui/listbox';

export default () => (
  <Listbox.Root
    aria-label="Seat"
    defaultValue="window"
    class="max-w-xs rounded-none border-0 bg-soft"
  >
    <Listbox.Item value="window" class="rounded-none py-3">
      Window
    </Listbox.Item>
    <Listbox.Item value="aisle" class="rounded-none py-3">
      Aisle
    </Listbox.Item>
  </Listbox.Root>
);
```

## Good to know

- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- With `type="multiple"`, values are lists and each row has a box.
- `name` adds the choice to a form.
- A long list scrolls when you limit its height: `class="max-h-60"`.
- When the list should open and close, use a [Select](select.md) or a [MultiSelect](multi-select.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Listbox.Root` | Holds all the others, and the state. |
| `Listbox.Item` | One option. |

## Props

### Listbox.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `type` | `'multiple'`, `'single'` |  | `'single'` (default) or `'multiple'`. |
| `value` | `string \| string[]` |  | The chosen one, or a list of them when `type` is `multiple`. Use it with `onValueChange`. |
| `defaultValue` | `string \| string[]` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: never) => void` |  | Runs with the new value. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |

### Listbox.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | What you get when it is chosen. |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Up, Down, Home, End | moves |
| a letter | jumps to an option that starts with it |
| Enter, Space | selects, or toggles when `multiple` |
| Tab | moves on; the set is one stop |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-primary-text` | text in the main colour |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--radius-panel` | the corners of a panel |
| `--radius-row` | the corners of a row |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-disabled:` | it cannot be used |
| `data-[state=checked]:` | it is chosen |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/listbox/index.tsx).

```sh
npx bsui add listbox
```
