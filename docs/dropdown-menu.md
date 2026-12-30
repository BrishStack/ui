# DropdownMenu

A button that opens a list of actions, such as edit, copy and delete.

```tsx live
import { ArchiveIcon, EditIcon, TrashIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

export default () => {
  const [wrap, setWrap] = signal(true);

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger as={Button}>Order</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>
          <EditIcon /> Edit <DropdownMenu.Shortcut>E</DropdownMenu.Shortcut>
        </DropdownMenu.Item>
        <DropdownMenu.CheckboxItem checked={wrap()} onCheckedChange={setWrap}>
          Gift wrap
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.Item>
          <ArchiveIcon /> Archive
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="danger">
          <TrashIcon /> Delete
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
};
```

## A menu in a menu

```tsx
import { Button } from '@brishstack/ui/button';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

export const MoveOrder = () => (
  <DropdownMenu.Root>
    <DropdownMenu.Trigger as={Button}>Order</DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>Edit</DropdownMenu.Item>
      <DropdownMenu.Sub>
        <DropdownMenu.SubTrigger>Move to</DropdownMenu.SubTrigger>
        <DropdownMenu.SubContent>
          <DropdownMenu.Item>Next week</DropdownMenu.Item>
          <DropdownMenu.Item>Archive</DropdownMenu.Item>
        </DropdownMenu.SubContent>
      </DropdownMenu.Sub>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
);
```

It opens beside its menu, or under its own row where there is no room for that, as on a phone.

## Do something when it is chosen

`onSelect` runs by click and by keyboard. Then the menu closes:

```tsx live
import {
  CopyIcon,
  MoreHorizontalIcon,
  PrinterIcon,
  ShareIcon,
} from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';
import { IconButton } from '@brishstack/ui/icon-button';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [last, setLast] = signal('nothing yet');

  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger as={IconButton} label="Photo">
          <MoreHorizontalIcon />
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item onSelect={() => setLast('Copied')}>
            <CopyIcon /> Copy
          </DropdownMenu.Item>
          <DropdownMenu.Item onSelect={() => setLast('Shared')}>
            <ShareIcon /> Share
          </DropdownMenu.Item>
          <DropdownMenu.Item disabled>
            <PrinterIcon /> Print
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <Text role="status" size="sm" tone="quiet">
        {last()}
      </Text>
    </>
  );
};
```

## Groups, and one of several

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

export default () => {
  const [sort, setSort] = signal('new');

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger as={Button}>View</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Group>
          <DropdownMenu.Label>Sort by</DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={sort()} onValueChange={setSort}>
            <DropdownMenu.RadioItem value="new">
              Newest first
            </DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="name">Name</DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
};
```

## Make it look different

```tsx live
import { Button } from '@brishstack/ui/button';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

export default () => (
  <DropdownMenu.Root placement="bottom" offset={12}>
    <DropdownMenu.Trigger as={Button} class="rounded-full">
      In the middle
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="min-w-60 rounded-none">
      <DropdownMenu.Item class="rounded-none py-3">First</DropdownMenu.Item>
      <DropdownMenu.Item class="rounded-none py-3">Second</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
);
```

## Good to know

- Also `RadioGroup` with `RadioItem`, `Group` and `Label`.
- `onSelect` runs by click and by keyboard, and then the menu closes. Call `event.preventDefault()` to keep it open.
- `Shortcut` only shows the key. Listening for it is up to you.
- A menu is for actions. To choose a value, use a [Select](select.md); for links, use plain links.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `DropdownMenu.Root` | Holds all the others, and the state. |
| `DropdownMenu.Trigger` | The button that opens it. |
| `DropdownMenu.Content` | What opens. |
| `DropdownMenu.Item` | One of the rows. |
| `DropdownMenu.CheckboxItem` | A row that is on or off. |
| `DropdownMenu.RadioGroup` | Holds rows of which one is chosen. |
| `DropdownMenu.RadioItem` | One of a `RadioGroup`. |
| `DropdownMenu.Group` | Holds rows that belong together. |
| `DropdownMenu.Label` | The words above a group. |
| `DropdownMenu.Separator` | A line between two groups. |
| `DropdownMenu.Shortcut` | The keys that do the same, at the end of a row. It only shows them. |
| `DropdownMenu.Sub` | Holds a menu inside this menu. |
| `DropdownMenu.SubTrigger` | The row that opens it. |
| `DropdownMenu.SubContent` | The menu that opens beside it. |

## Props

### DropdownMenu.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `'bottom-start'` | Which side it opens on. It goes to the other side when there is no room. |
| `offset` | `number` | `6` | The space between the two, in pixels. |

### DropdownMenu.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `variant` | `'danger'` |  | `danger` for what destroys something. |

### DropdownMenu.CheckboxItem

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `checked` | `boolean` |  | Whether it is on, when you hold that yourself. Use it with `onCheckedChange`. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Runs with the new state. |

### DropdownMenu.RadioGroup

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | The chosen one of the group. Use it with `onValueChange`. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |

### DropdownMenu.RadioItem

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `value` | `string` | needed | What the group gets when it is chosen. |

### DropdownMenu.SubTrigger

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | The menu behind it cannot be opened. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space, Down on the trigger | opens on the first item (Up: on the last) |
| Up, Down | moves, wrapping |
| Home, End, PageUp, PageDown | first or last item |
| Enter, Space | chooses |
| Right | opens a submenu |
| Left | closes a submenu |
| a letter | jumps to an item that starts with it |
| Escape, Tab | closes |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger-text` | red text |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-primary-text` | text in the main colour |
| `--color-quiet` | quiet text |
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
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/dropdown-menu/index.tsx).

```sh
npx bsui add dropdown-menu
```
