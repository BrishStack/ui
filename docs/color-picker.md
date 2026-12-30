# ColorPicker

A field for any colour, chosen by eye or typed as a code.

```tsx live height=240
import { ColorPicker } from '@brishstack/ui/color-picker';

export default () => <ColorPicker defaultValue="#0e7c86" name="colour" />;
```

## Hold the colour yourself

```tsx live height=290
import { signal } from '@brishstack/js';
import { ColorPicker } from '@brishstack/ui/color-picker';

export default () => {
  const [colour, setColour] = signal('#7c3aed');

  return (
    <div class="grid justify-items-start gap-4">
      <ColorPicker value={colour()} onValueChange={setColour} />
      <div
        class="rounded-control px-4 py-2 text-sm text-white"
        style={{ background: colour() }}
      >
        {colour()}
      </div>
    </div>
  );
};
```

## Behind a button

```tsx live height=130
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { ColorPicker } from '@brishstack/ui/color-picker';
import { Popover } from '@brishstack/ui/popover';

export default () => {
  const [colour, setColour] = signal('#0f766e');

  return (
    <Popover.Root>
      <Popover.Trigger as={Button}>
        <span class="size-4 rounded-full" style={{ background: colour() }} /> Colour
      </Popover.Trigger>
      <Popover.Content class="w-auto">
        <ColorPicker value={colour()} onValueChange={setColour} />
      </Popover.Content>
    </Popover.Root>
  );
};
```

## Make it look different

```tsx live height=240
import { ColorPicker } from '@brishstack/ui/color-picker';

export default () => (
  <ColorPicker defaultValue="#c2410c" class="max-w-52 [--radius-control:0px]" />
);
```

## Good to know

- The value is `#rrggbb`. There is no transparency.
- The button that picks from the screen is there only in browsers that can do that: Chrome and Edge, not Firefox or Safari.
- To hold the colour yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- To open it from a button, put it in a [Popover](popover.md).
- In another language: `labels={{ area: '…', hue: '…', input: '…', screen: '…' }}`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |
| `disabled` | `boolean` |  | Whether it stands still: no key, pointer or typing changes it, and a form does not get it. |
| `value` | `string` |  | The colour as `#rrggbb`, when you hold it yourself. Use it with `onValueChange`. |
| `name` | `string` |  | Submits the hex value with the form. |
| `labels` | `{ area, hue, input, screen }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| arrows on the area | saturation and brightness, by 1 (10 with Shift) |
| PageUp, PageDown on the area | brightness by 10 |
| arrows on the hue | hue by 1 (10 with Shift or PageUp, PageDown) |
| Home, End | the ends of saturation or hue |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-ring` | the ring of the focus |
| `--radius-control` | its round corners |
| `--ui-control` | the height of a control |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-disabled:` | it cannot be used |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/color-picker/index.tsx).

```sh
npx bsui add color-picker
```
