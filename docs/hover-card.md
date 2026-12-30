# HoverCard

A preview of what is behind a link, while the pointer rests on it.

```tsx live
import { HoverCard } from '@brishstack/ui/hover-card';
import { Link } from '@brishstack/ui/link';
import { Text } from '@brishstack/ui/text';

export default () => (
  <HoverCard.Root>
    <HoverCard.Trigger as={Link} href="#nadia">
      @nadia
    </HoverCard.Trigger>
    <HoverCard.Content>
      <b>Nadia Rahman</b>
      <Text tone="quiet" size="sm">
        Buys for three tea rooms
      </Text>
    </HoverCard.Content>
  </HoverCard.Root>
);
```

## With a picture and numbers

```tsx live
import { ImageIcon } from '@brishstack/icons/jsx';
import { AspectRatio } from '@brishstack/ui/aspect-ratio';
import { HoverCard } from '@brishstack/ui/hover-card';
import { Link } from '@brishstack/ui/link';
import { Text } from '@brishstack/ui/text';

export default () => (
  <HoverCard.Root openDelay={300}>
    <HoverCard.Trigger as={Link} href="#lisbon">
      Lisbon
    </HoverCard.Trigger>
    <HoverCard.Content class="w-64">
      <AspectRatio ratio={2}>
        <ImageIcon class="size-6 text-quiet" />
      </AspectRatio>
      <b>Lisbon, Portugal</b>
      <Text size="sm" tone="quiet">
        24° today. 12 places to stay.
      </Text>
    </HoverCard.Content>
  </HoverCard.Root>
);
```

## Make it look different

`placement` and `offset` go on `Root`, classes on `Content`:

```tsx live
import { HoverCard } from '@brishstack/ui/hover-card';
import { Link } from '@brishstack/ui/link';

export default () => (
  <HoverCard.Root placement="right" offset={12}>
    <HoverCard.Trigger as={Link} href="#rules">
      The rules
    </HoverCard.Trigger>
    <HoverCard.Content class="w-48 rounded-none border-0 bg-ink text-sm text-canvas">
      Five short points.
    </HoverCard.Content>
  </HoverCard.Root>
);
```

## Good to know

- A preview, for people with a mouse. Touch and screen readers do not get it, so the page behind the link must say the same.
- `openDelay` and `closeDelay` are 700 and 300 ms.
- For something that people press or read at rest, use a [Popover](popover.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `HoverCard.Root` | Holds all the others, and the state. |
| `HoverCard.Trigger` | The link that shows the card. |
| `HoverCard.Content` | The card. |

## Props

### HoverCard.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `openDelay` | `number` | `700` | How long to hover before it opens, in ms. |
| `closeDelay` | `number` | `300` | How long after the pointer leaves it closes, in ms. |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `'bottom-start'` | Which side it opens on. It goes to the other side when there is no room. |
| `offset` | `number` | `6` | The space between the two, in pixels. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `dir` | `'ltr'`, `'rtl'` | as around it | The direction of the text. |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Tab to the trigger | opens it |
| Escape | closes it |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/hover-card/index.tsx).

```sh
npx bsui add hover-card
```
