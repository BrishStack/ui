# Sheet

A panel at a side of the screen, for filters, a menu or details that belong to the page beside it.

```tsx live
import { Button } from '@brishstack/ui/button';
import { Checkbox } from '@brishstack/ui/checkbox';
import { Sheet } from '@brishstack/ui/sheet';

export default () => (
  <Sheet.Root>
    <Sheet.Trigger as={Button}>Filters</Sheet.Trigger>
    <Sheet.Content>
      <Sheet.Title>Filters</Sheet.Title>
      <Sheet.Body>
        <Checkbox defaultChecked>In stock</Checkbox>
        <Checkbox>On sale</Checkbox>
      </Sheet.Body>
      <Sheet.Footer>
        <Sheet.Close as={Button} variant="primary">
          Show 24 teas
        </Sheet.Close>
      </Sheet.Footer>
    </Sheet.Content>
  </Sheet.Root>
);
```

## From each side

`side` is `start`, `end`, `top` or `bottom`:

```tsx live
import { For } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Sheet } from '@brishstack/ui/sheet';
import { Text } from '@brishstack/ui/text';

const sides = ['start', 'end', 'top', 'bottom'] as const;

export default () => (
  <For each={sides}>
    {(side) => (
      <Sheet.Root>
        <Sheet.Trigger as={Button} size="sm">
          {side}
        </Sheet.Trigger>
        <Sheet.Content side={side}>
          <Sheet.Title>From: {side}</Sheet.Title>
          <Sheet.Body>
            <Text>Escape, the cross or a press beside it closes it.</Text>
          </Sheet.Body>
        </Sheet.Content>
      </Sheet.Root>
    )}
  </For>
);
```

## The menu of a phone

```tsx live
import { MenuIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { IconButton } from '@brishstack/ui/icon-button';
import { List } from '@brishstack/ui/list';
import { Sheet } from '@brishstack/ui/sheet';

export default () => {
  const [open, setOpen] = signal(false);

  return (
    <Sheet.Root open={open()} onOpenChange={setOpen}>
      <Sheet.Trigger as={IconButton} label="Menu">
        <MenuIcon />
      </Sheet.Trigger>
      <Sheet.Content side="start" class="w-64">
        <Sheet.Title>Menu</Sheet.Title>
        <Sheet.Body>
          <List.Root>
            <List.Link href="#shop" onClick={() => setOpen(false)}>
              Shop
            </List.Link>
            <List.Link href="#help" onClick={() => setOpen(false)}>
              Help
            </List.Link>
          </List.Root>
        </Sheet.Body>
      </Sheet.Content>
    </Sheet.Root>
  );
};
```

## Make it look different

```tsx live
import { Button } from '@brishstack/ui/button';
import { Sheet } from '@brishstack/ui/sheet';
import { Text } from '@brishstack/ui/text';

export default () => (
  <Sheet.Root>
    <Sheet.Trigger as={Button}>A wide one</Sheet.Trigger>
    <Sheet.Content class="w-[34rem] rounded-none border-0 bg-soft">
      <Sheet.Title class="text-xl">Order 1042</Sheet.Title>
      <Sheet.Body>
        <Text>Two chairs, one table.</Text>
      </Sheet.Body>
    </Sheet.Content>
  </Sheet.Root>
);
```

## Good to know

- `start` and `end` follow the direction of the text.
- Another width is a class: `<Sheet.Content class="w-[30rem]">`.
- Everything else is as in [Dialog](dialog.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Sheet.Root` | Holds all the others, and the state. |
| `Sheet.Trigger` | The button that opens it. |
| `Sheet.Content` | What opens. |
| `Sheet.Title` | The heading. |
| `Sheet.Description` | One or two sentences under the title. |
| `Sheet.Body` | The middle. It scrolls when there is no room. |
| `Sheet.Footer` | The buttons at the end. |
| `Sheet.Close` | A button that closes it. |

## Props

### Sheet.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `modal` | `boolean` | `true` | Trap focus, lock page scroll and hide the page behind. |
| `closeOnEscape` | `boolean` | `true` | The Escape key closes it. |
| `closeOnOutsidePress` | `boolean` | `true` | A press beside it closes it. |
| `labels` | `{ close }` |  | Text the dialog adds itself. |
| `onOpenAutoFocus` | `(event: Event) => void` |  | Before focus moves in. `event.preventDefault()` leaves focus where it is. |
| `onCloseAutoFocus` | `(event: Event) => void` |  | Before focus returns to the trigger. `event.preventDefault()` leaves focus where it is. |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` |  | Escape was pressed. `event.preventDefault()` keeps the dialog open. |
| `onPointerDownOutside` | `(event: FocusEvent \| PointerEvent) => void` |  | A press landed outside. `event.preventDefault()` keeps the dialog open. |
| `requireTitle` | `boolean` | `true` | A message in the console while you build, when there is no title. |
| `open` | `boolean` |  | The open state, when you own it. |

### Sheet.Content

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `closeButton` | `boolean` | `true` | The cross in the corner. Leave it out only when there is another way to close. |
| `side` | `'bottom'`, `'end'`, `'start'`, `'top'` | `'end'` | The side it comes from. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | When | What it does |
| --- | --- | --- |
| Enter, Space | on the trigger | Opens the dialog. |
| Tab, Shift+Tab | inside a modal dialog | Moves focus, wrapping from the last element to the first and back. |
| Escape | dialog open | Closes it, unless `closeOnEscape` is off or the handler prevents it. |
| Enter, Space | on `Sheet.Close` | Closes it. |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-surface` | its background |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/sheet/index.tsx).

```sh
npx bsui add sheet
```
