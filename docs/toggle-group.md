# ToggleGroup

Buttons in one bar that are each on or off, such as bold and italic.

```tsx live
import { BoldIcon, ItalicIcon, UnderlineIcon } from '@brishstack/icons/jsx';
import { ToggleGroup } from '@brishstack/ui/toggle-group';

export default () => (
  <ToggleGroup.Root type="multiple" aria-label="Style" defaultValue={['bold']}>
    <ToggleGroup.Item value="bold" aria-label="Bold">
      <BoldIcon />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="italic" aria-label="Italic">
      <ItalicIcon />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="underline" aria-label="Underline">
      <UnderlineIcon />
    </ToggleGroup.Item>
  </ToggleGroup.Root>
);
```

## One or none

```tsx live height=160
import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
} from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Text } from '@brishstack/ui/text';
import { ToggleGroup } from '@brishstack/ui/toggle-group';

export default () => {
  const [align, setAlign] = signal('left');

  return (
    <div class="grid justify-items-center gap-3">
      <ToggleGroup.Root
        type="single"
        aria-label="Text"
        value={align()}
        onValueChange={setAlign}
      >
        <ToggleGroup.Item value="left" aria-label="Left">
          <AlignLeftIcon />
        </ToggleGroup.Item>
        <ToggleGroup.Item value="center" aria-label="Middle">
          <AlignCenterIcon />
        </ToggleGroup.Item>
        <ToggleGroup.Item value="right" aria-label="Right">
          <AlignRightIcon />
        </ToggleGroup.Item>
      </ToggleGroup.Root>
      <Text role="status" size="sm" tone="quiet">
        {align() || 'none'}
      </Text>
    </div>
  );
};
```

## Make it look different

```tsx live
import { ToggleGroup } from '@brishstack/ui/toggle-group';

export default () => (
  <ToggleGroup.Root
    type="multiple"
    aria-label="Days"
    defaultValue={['m']}
    class="gap-2 border-0 bg-transparent"
  >
    <ToggleGroup.Item value="m" class="rounded-full">
      Mon
    </ToggleGroup.Item>
    <ToggleGroup.Item value="t" class="rounded-full">
      Tue
    </ToggleGroup.Item>
    <ToggleGroup.Item value="w" class="rounded-full">
      Wed
    </ToggleGroup.Item>
  </ToggleGroup.Root>
);
```

## Good to know

- With `type="single"`, pressing the chosen one again leaves nothing chosen. Where one must always be chosen, use a [SegmentedControl](segmented-control.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `ToggleGroup.Root` | Holds all the others, and the state. |
| `ToggleGroup.Item` | One button. |

## Props

### ToggleGroup.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `type` | `'multiple'`, `'single'` |  | `'single'` (default) presses at most one item; `'multiple'` any number. |
| `defaultValue` | `string \| string[]` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: never) => void` |  | Runs with the new value. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `orientation` | `'horizontal'`, `'vertical'` | `'horizontal'` | The direction it lies in. |
| `loop` | `boolean` | `true` | Wrap at the ends. |
| `value` | `string \| string[]` |  | The pressed one, or a list of them when `type` is `multiple`. Use it with `onValueChange`. |

### ToggleGroup.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | What the group gets when it is pressed. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| arrows along the group | moves |
| Home, End | first or last |
| Enter, Space | presses |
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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/toggle-group/index.tsx).

```sh
npx bsui add toggle-group
```
