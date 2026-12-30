# Toolbar

The buttons for one task in a row, with a single stop for the Tab key.

```tsx live
import { BoldIcon, LinkIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Toolbar } from '@brishstack/ui/toolbar';

export default () => {
  const [bold, setBold] = signal(true);

  return (
    <Toolbar.Root aria-label="Text">
      <Toolbar.Button
        aria-label="Bold"
        aria-pressed={String(bold())}
        onClick={() => setBold(!bold())}
      >
        <BoldIcon />
      </Toolbar.Button>
      <Toolbar.Button aria-label="Insert a link">
        <LinkIcon />
      </Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Link href="#help">Help</Toolbar.Link>
    </Toolbar.Root>
  );
};
```

## Icons and words

Give a button that is only an icon a name with `aria-label`:

```tsx live
import { MinusIcon, PlusIcon } from '@brishstack/icons/jsx';
import { Toolbar } from '@brishstack/ui/toolbar';

export default () => (
  <Toolbar.Root aria-label="Table">
    <Toolbar.Button aria-label="Add a row">
      <PlusIcon />
    </Toolbar.Button>
    <Toolbar.Button aria-label="Remove a row">
      <MinusIcon />
    </Toolbar.Button>
    <Toolbar.Separator />
    <Toolbar.Button>Join cells</Toolbar.Button>
  </Toolbar.Root>
);
```

## Standing up

```tsx live height=230
import { CropIcon, MoveIcon, PipetteIcon } from '@brishstack/icons/jsx';
import { Toolbar } from '@brishstack/ui/toolbar';

export default () => (
  <Toolbar.Root aria-label="Tools" orientation="vertical">
    <Toolbar.Button aria-label="Move">
      <MoveIcon />
    </Toolbar.Button>
    <Toolbar.Button aria-label="Cut out">
      <CropIcon />
    </Toolbar.Button>
    <Toolbar.Separator />
    <Toolbar.Button aria-label="Colour">
      <PipetteIcon />
    </Toolbar.Button>
  </Toolbar.Root>
);
```

## Make it look different

```tsx live
import { PlayIcon, SkipBackIcon, SkipForwardIcon } from '@brishstack/icons/jsx';
import { Toolbar } from '@brishstack/ui/toolbar';

export default () => (
  <Toolbar.Root
    aria-label="Player"
    class="rounded-full border-0 bg-ink px-3 text-canvas"
  >
    <Toolbar.Button
      aria-label="Back"
      class="rounded-full text-canvas hover:bg-canvas hover:text-ink"
    >
      <SkipBackIcon />
    </Toolbar.Button>
    <Toolbar.Button
      aria-label="Play"
      class="rounded-full text-canvas hover:bg-canvas hover:text-ink"
    >
      <PlayIcon />
    </Toolbar.Button>
    <Toolbar.Button
      aria-label="Next"
      class="rounded-full text-canvas hover:bg-canvas hover:text-ink"
    >
      <SkipForwardIcon />
    </Toolbar.Button>
  </Toolbar.Root>
);
```

## Good to know

- People reach it with one Tab, and move inside it with the arrow keys.
- `aria-pressed` marks what is on. Leave it out for a button that does something once.
- `orientation="vertical"` stands it up.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Toolbar.Root` | Holds all the others, and the state. |
| `Toolbar.Button` | A button in the bar. |
| `Toolbar.Link` | A link in the bar. |
| `Toolbar.Separator` | A line between two groups. |

## Props

### Toolbar.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `orientation` | `'horizontal'`, `'vertical'` | `'horizontal'` | The direction it lies in. |
| `loop` | `boolean` | `true` | The arrow keys go from the last to the first. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| arrows along the bar | moves |
| Home, End | first or last |
| Enter, Space | activates |
| Tab | moves on; the set is one stop |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-primary-text` | text in the main colour |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-[orientation=vertical]:` | the line stands |
| `aria-pressed:` | it is pressed in |
| `data-[orientation=horizontal]:` | it lies |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/toolbar/index.tsx).

```sh
npx bsui add toolbar
```
