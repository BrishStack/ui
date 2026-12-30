# Slider

A handle to drag along a line, for a number that need not be exact, such as a volume.

```tsx live
import { Slider } from '@brishstack/ui/slider';

export default () => (
  <div class="grid w-full max-w-sm gap-8">
    <Slider label="Volume" defaultValue={[40]} />
    <Slider
      label={['Lowest price', 'Highest price']}
      defaultValue={[220, 680]}
      max={1000}
      step={10}
    />
  </div>
);
```

## Hold the value yourself

It is always a list, also with one handle:

```tsx live height=170
import { signal } from '@brishstack/js';
import { Slider } from '@brishstack/ui/slider';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [warm, setWarm] = signal([21]);

  return (
    <div class="grid w-full max-w-sm gap-4">
      <Slider
        label="Temperature"
        min={5}
        max={30}
        step={0.5}
        value={warm()}
        onValueChange={setWarm}
      />
      <Text role="status">{warm()[0]} °C</Text>
    </div>
  );
};
```

`onValueChange` runs at every step. To save on a server, use `onValueCommit`, which runs once at the end.

## Standing up

```tsx live height=230
import { Slider } from '@brishstack/ui/slider';

export default () => (
  <Slider label="Bass" orientation="vertical" defaultValue={[60]} class="h-44" />
);
```

## Make it look different

```tsx live height=130
import { Slider } from '@brishstack/ui/slider';

export default () => (
  <Slider
    label="Light"
    defaultValue={[70]}
    class="max-w-sm [--color-primary:#0f766e] [--color-soft:var(--color-info-soft)]"
  />
);
```

## Good to know

- Values are always a list; two of them make a range. Their number does not change later.
- `label` names each handle.
- `onValueChange` runs while dragging, `onValueCommit` when it ends.
- `orientation="vertical"` stands it up. Its height is a class: `class="h-60"`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `number[]` | the least | A list with one number, or with two for a range. |
| `onValueChange` | `(value: number[]) => void` |  | As the value changes, while dragging too. |
| `onValueCommit` | `(value: number[]) => void` |  | When a drag ends or a key sets the value. |
| `min` | `number` | `0` | The least it can be. |
| `max` | `number` | `100` | The most it can be. |
| `step` | `number` | `1` | How far one step goes. |
| `orientation` | `'horizontal'`, `'vertical'` | `'horizontal'` | The direction it lies in. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `value` | `number[]` |  | A list with one number, or with two for a range. Use it with `onValueChange`. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |
| `label` | `string \| string[]` | needed | The name of the handle, or one name for each: `['Lowest price', 'Highest price']`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Left, Down | one step less |
| Right, Up | one step more |
| PageUp, PageDown | ten steps |
| Home, End | the bounds, or as far as the thumb beside it |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-line:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-line` | thin lines |
| `--color-primary` | the main colour |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[orientation=horizontal]:` | it lies |
| `data-[orientation=vertical]:` | it stands |
| `data-disabled:` | it cannot be used |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/slider/index.tsx).

```sh
npx bsui add slider
```
