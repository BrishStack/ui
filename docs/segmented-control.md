# SegmentedControl

Two to five short choices in one bar, such as Day, Week and Month.

```tsx live
import { SegmentedControl } from '@brishstack/ui/segmented-control';

export default () => (
  <SegmentedControl.Root aria-label="Range" defaultValue="week">
    <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
    <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
    <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
  </SegmentedControl.Root>
);
```

## Hold the choice yourself

```tsx live height=180
import { signal } from '@brishstack/js';
import { SegmentedControl } from '@brishstack/ui/segmented-control';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [view, setView] = signal('month');

  return (
    <div class="grid justify-items-center gap-4">
      <SegmentedControl.Root
        aria-label="Payment"
        value={view()}
        onValueChange={setView}
      >
        <SegmentedControl.Item value="month">Monthly</SegmentedControl.Item>
        <SegmentedControl.Item value="year">Yearly</SegmentedControl.Item>
      </SegmentedControl.Root>
      <Text role="status">
        {view() === 'month' ? '€12 a month' : '€120 a year'}
      </Text>
    </div>
  );
};
```

## With icons

Give an item without words a name:

```tsx live
import { GridIcon, ListIcon } from '@brishstack/icons/jsx';
import { SegmentedControl } from '@brishstack/ui/segmented-control';

export default () => (
  <SegmentedControl.Root aria-label="View" defaultValue="list">
    <SegmentedControl.Item value="list" aria-label="List">
      <ListIcon class="size-4.5" />
    </SegmentedControl.Item>
    <SegmentedControl.Item value="grid" aria-label="Grid">
      <GridIcon class="size-4.5" />
    </SegmentedControl.Item>
  </SegmentedControl.Root>
);
```

## Make it look different

```tsx live
import { SegmentedControl } from '@brishstack/ui/segmented-control';

export default () => (
  <SegmentedControl.Root
    aria-label="Range"
    defaultValue="day"
    class="w-full max-w-xs [--radius-control:0px] [--radius-corner:0px]"
  >
    <SegmentedControl.Item value="day" class="flex-1">
      Day
    </SegmentedControl.Item>
    <SegmentedControl.Item value="week" class="flex-1">
      Week
    </SegmentedControl.Item>
  </SegmentedControl.Root>
);
```

## Good to know

- One of two to five short choices, and one is always chosen. It is a [RadioGroup](radio-group.md) in another shape, and takes the same props.
- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `SegmentedControl.Root` | Holds all the others, and the state. |
| `SegmentedControl.Item` | One choice. |

## Props

### SegmentedControl.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `required` | `boolean` | `false` | The form is not sent while it is empty. |
| `orientation` | `'horizontal'`, `'vertical'` | `'horizontal'` | The direction it lies in. |
| `loop` | `boolean` | `true` | The arrow keys go from the last to the first. |
| `value` | `string` |  | The value, when you hold it yourself. Use it with `onValueChange`. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |

### SegmentedControl.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | What the group gets, and what a form sends, when it is chosen. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| arrows | moves and chooses, wrapping |
| Home, End | first or last |
| Tab | moves on; the set is one stop |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[orientation=vertical]:` | it stands |
| `data-[state=checked]:` | it is chosen |
| `data-[state=on]:` | it is pressed in |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/segmented-control/index.tsx).

```sh
npx bsui add segmented-control
```
