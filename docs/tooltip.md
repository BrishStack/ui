# Tooltip

A few words about a button, while the pointer or the focus is on it.

```tsx live
import { LinkIcon } from '@brishstack/icons/jsx';
import { IconButton } from '@brishstack/ui/icon-button';
import { Kbd } from '@brishstack/ui/kbd';
import { Tooltip } from '@brishstack/ui/tooltip';

export default () => (
  <Tooltip.Root>
    <Tooltip.Trigger as={IconButton} label="Copy link">
      <LinkIcon />
    </Tooltip.Trigger>
    <Tooltip.Content>
      Copy link <Kbd>C</Kbd>
    </Tooltip.Content>
  </Tooltip.Root>
);
```

## Several that share their time

After the first one, the neighbours open at once:

```tsx live
import { PrinterIcon, RedoIcon, UndoIcon } from '@brishstack/icons/jsx';
import { For } from '@brishstack/js';
import { IconButton } from '@brishstack/ui/icon-button';
import { Tooltip } from '@brishstack/ui/tooltip';

const tools = [
  { name: 'Undo', Icon: UndoIcon },
  { name: 'Redo', Icon: RedoIcon },
  { name: 'Print', Icon: PrinterIcon },
];

export default () => (
  <Tooltip.Provider openDelay={400}>
    <For each={tools}>
      {(tool) => (
        <Tooltip.Root>
          <Tooltip.Trigger as={IconButton} label={tool.name}>
            <tool.Icon />
          </Tooltip.Trigger>
          <Tooltip.Content>{tool.name}</Tooltip.Content>
        </Tooltip.Root>
      )}
    </For>
  </Tooltip.Provider>
);
```

## Make it look different

```tsx live
import { Button } from '@brishstack/ui/button';
import { Tooltip } from '@brishstack/ui/tooltip';

export default () => (
  <Tooltip.Root placement="right" offset={10} openDelay={100}>
    <Tooltip.Trigger as={Button}>Point at me</Tooltip.Trigger>
    <Tooltip.Content class="rounded-full border border-line bg-surface px-4 text-ink shadow-lg">
      Light and round
    </Tooltip.Content>
  </Tooltip.Root>
);
```

## Good to know

- Touch screens do not show it. Never put something there that is not said elsewhere: an icon button still needs its `label`.
- Only words: for buttons or links inside, use a [Popover](popover.md).
- `<Tooltip.Provider openDelay={400}>` around a toolbar shares the delays: once one has shown, its neighbours open at once.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Tooltip.Provider` | Sets the waiting times for all tooltips in it. You can leave it out. |
| `Tooltip.Root` | Holds all the others, and the state. |
| `Tooltip.Trigger` | What it says something about. |
| `Tooltip.Content` | The words. |

## Props

### Tooltip.Provider

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `openDelay` | `number` | `700` | How long the pointer must rest on it, in milliseconds. |
| `closeDelay` | `number` | `300` | How long it stays after the pointer has left, in milliseconds. |
| `skipDelay` | `number` | `300` | After a tooltip closes, the next one opens at once within this time. |

### Tooltip.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `openDelay` | `number` | `700` | How long to hover before it opens, in ms. |
| `closeDelay` | `number` | `300` | How long after the pointer leaves it closes, in ms. |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `'top-start'` | Which side it opens on. It goes to the other side when there is no room. |
| `offset` | `number` | `6` | The space between the two, in pixels. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `dir` | `'ltr'`, `'rtl'` | as around it | The direction of the text. |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Tab to the trigger | shows it |
| Escape | hides it |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-canvas` | the page behind it |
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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/tooltip/index.tsx).

```sh
npx bsui add tooltip
```
