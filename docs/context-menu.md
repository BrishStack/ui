# ContextMenu

A menu of actions for an area, such as a photo, that opens where people right-click.

```tsx live
import { signal } from '@brishstack/js';
import { ContextMenu } from '@brishstack/ui/context-menu';

export default () => {
  const [text, setText] = signal('Right-click here, or hold');

  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        tabindex={0}
        class="w-full max-w-xs rounded-panel border border-dashed border-edge p-10 text-center text-sm"
      >
        {text()}
      </ContextMenu.Trigger>
      <ContextMenu.Content aria-label="Photo">
        <ContextMenu.Item onSelect={() => setText('Opened')}>Open</ContextMenu.Item>
        <ContextMenu.Item onSelect={() => setText('Archived')}>
          Archive
        </ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item variant="danger" onSelect={() => setText('Deleted')}>
          Delete
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
};
```

## With boxes to tick and a menu inside

```tsx live
import { signal } from '@brishstack/js';
import { ContextMenu } from '@brishstack/ui/context-menu';

export default () => {
  const [grid, setGrid] = signal(true);
  const [zoom, setZoom] = signal('100');

  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        tabindex={0}
        class="grid h-32 w-full max-w-xs place-items-center rounded-panel bg-soft text-sm"
      >
        Right-click the canvas
      </ContextMenu.Trigger>
      <ContextMenu.Content aria-label="Canvas">
        <ContextMenu.CheckboxItem checked={grid()} onCheckedChange={setGrid}>
          Show the grid
        </ContextMenu.CheckboxItem>
        <ContextMenu.Sub>
          <ContextMenu.SubTrigger>Zoom</ContextMenu.SubTrigger>
          <ContextMenu.SubContent>
            <ContextMenu.RadioGroup value={zoom()} onValueChange={setZoom}>
              <ContextMenu.RadioItem value="50">50%</ContextMenu.RadioItem>
              <ContextMenu.RadioItem value="100">100%</ContextMenu.RadioItem>
            </ContextMenu.RadioGroup>
          </ContextMenu.SubContent>
        </ContextMenu.Sub>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
};
```

## Make it look different

The area is yours: it has no look of its own. The menu takes classes on `Content` and on each `Item`:

```tsx live
import { CopyIcon, TrashIcon } from '@brishstack/icons/jsx';
import { ContextMenu } from '@brishstack/ui/context-menu';

export default () => (
  <ContextMenu.Root>
    <ContextMenu.Trigger
      tabindex={0}
      class="rounded-full border border-line px-6 py-3 text-sm"
    >
      A round area
    </ContextMenu.Trigger>
    <ContextMenu.Content aria-label="Area" class="min-w-56 rounded-none">
      <ContextMenu.Item class="rounded-none py-3">
        <CopyIcon /> Copy
      </ContextMenu.Item>
      <ContextMenu.Item class="rounded-none py-3">
        <TrashIcon /> Delete
      </ContextMenu.Item>
    </ContextMenu.Content>
  </ContextMenu.Root>
);
```

## Good to know

- It opens by right-click, by the menu key or Shift+F10, and by a long touch.
- The keys work while the focus is in the area. When there is nothing in it to focus, such as a link, give `Trigger` `tabindex={0}`.
- Give `Content` an `aria-label`: there is no button to name it.
- Nothing shows that it is there, so offer the same actions in a visible place too.
- The items are those of [DropdownMenu](dropdown-menu.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `ContextMenu.Root` | Holds all the others, and the state. |
| `ContextMenu.Trigger` | The place where a right click opens the menu. |
| `ContextMenu.Content` | What opens. |
| `ContextMenu.Item` | One of the rows. |
| `ContextMenu.CheckboxItem` | A row that is on or off. |
| `ContextMenu.RadioGroup` | Holds rows of which one is chosen. |
| `ContextMenu.RadioItem` | One of a `RadioGroup`. |
| `ContextMenu.Group` | Holds rows that belong together. |
| `ContextMenu.Label` | The words above a group. |
| `ContextMenu.Separator` | A line between two groups. |
| `ContextMenu.Shortcut` | The keys that do the same, at the end of a row. It only shows them. |
| `ContextMenu.Sub` | Holds a menu inside this menu. |
| `ContextMenu.SubTrigger` | The row that opens it. |
| `ContextMenu.SubContent` | The menu that opens beside it. |

## Props

### ContextMenu.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |

### ContextMenu.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `variant` | `'danger'` |  | `danger` for what destroys something. |

### ContextMenu.CheckboxItem

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `checked` | `boolean` |  | Whether it is on, when you hold that yourself. Use it with `onCheckedChange`. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Runs with the new state. |

### ContextMenu.RadioGroup

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | The chosen one of the group. Use it with `onValueChange`. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |

### ContextMenu.RadioItem

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `value` | `string` | needed | What the group gets when it is chosen. |

### ContextMenu.SubTrigger

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | The menu behind it cannot be opened. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Shift+F10, menu key | opens (where the platform has them) |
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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/context-menu/index.tsx).

```sh
npx bsui add context-menu
```
