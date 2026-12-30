# Splitter

Two panels with a bar between them, to drag when one needs more room.

```tsx live
import { Splitter } from '@brishstack/ui/splitter';

export default () => (
  <Splitter.Root class="h-36" defaultSize={30} min={20} max={80}>
    <Splitter.Panel class="p-3">Folders</Splitter.Panel>
    <Splitter.Handle aria-label="Width of folders" />
    <Splitter.Panel class="p-3">Messages</Splitter.Panel>
  </Splitter.Root>
);
```

## Under each other

```tsx live height=250
import { Splitter } from '@brishstack/ui/splitter';

export default () => (
  <Splitter.Root
    orientation="vertical"
    class="h-52"
    defaultSize={60}
    min={25}
    max={75}
  >
    <Splitter.Panel class="p-3">Code</Splitter.Panel>
    <Splitter.Handle aria-label="Height of the code" />
    <Splitter.Panel class="p-3">Result</Splitter.Panel>
  </Splitter.Root>
);
```

## Hold the size, and keep it

Save the size where you like, such as in `localStorage`, and people find it as they left it:

```tsx live height=250
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Splitter } from '@brishstack/ui/splitter';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [size, setSize] = signal(50);

  return (
    <div class="grid w-full gap-3">
      <Splitter.Root
        class="h-32"
        size={size()}
        onSizeChange={setSize}
        min={20}
        max={80}
      >
        <Splitter.Panel class="p-3">Left</Splitter.Panel>
        <Splitter.Handle aria-label="Width of the left side" />
        <Splitter.Panel class="p-3">Right</Splitter.Panel>
      </Splitter.Root>
      <div class="flex items-center gap-3">
        <Button size="sm" onClick={() => setSize(50)}>
          In the middle
        </Button>
        <Text size="sm" tone="quiet">
          {Math.round(size())}%
        </Text>
      </div>
    </div>
  );
};
```

## Make it look different

```tsx live height=200
import { Splitter } from '@brishstack/ui/splitter';

export default () => (
  <Splitter.Root class="h-32 rounded-none border-0 bg-soft" defaultSize={40}>
    <Splitter.Panel class="p-4">Quiet</Splitter.Panel>
    <Splitter.Handle aria-label="Width" class="bg-primary" />
    <Splitter.Panel class="bg-surface p-4">Plain</Splitter.Panel>
  </Splitter.Root>
);
```

## Good to know

- Sizes are the first panel's share, in percent.
- The arrow keys move the bar too.
- A panel whose content does not fit scrolls. Tab then stops at it too, so that the keyboard can scroll it.
- `orientation="vertical"` puts the panels under each other.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Splitter.Root` | Holds all the others, and the state. |
| `Splitter.Panel` | One of the two sides. |
| `Splitter.Handle` | The line between them, to drag. |

## Props

### Splitter.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultSize` | `number` | `50` | How much the first panel takes at the start, in percent. |
| `onSizeChange` | `(size: number) => void` |  | Runs with the new size, in percent. |
| `min` | `number` | `0` | The least the first panel takes, in percent. |
| `max` | `number` | `100` | The most the first panel takes, in percent. |
| `step` | `number` | `1` | How far an arrow key moves the handle, in percent. |
| `orientation` | `'horizontal'`, `'vertical'` |  | `'horizontal'` (default) puts the panels side by side. |
| `size` | `number` |  | How much the first panel takes, in percent. Use it with `onSizeChange`. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Tab | reaches the handle, and a panel that scrolls |
| arrows along the split | moves the handle by `step` |
| Home, End | the limits |
| Enter | takes the first panel to `min`, and back |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-[orientation=horizontal]:` | the line lies |
| `aria-[orientation=vertical]:` | the line stands |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/splitter/index.tsx).

```sh
npx bsui add splitter
```
