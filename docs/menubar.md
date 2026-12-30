# Menubar

A row of menus, such as File and View at the top of an editor.

```tsx live
import { signal } from '@brishstack/js';
import { Menubar } from '@brishstack/ui/menubar';

export default () => {
  const [view, setView] = signal('list');

  return (
    <Menubar.Root aria-label="Editor">
      <Menubar.Menu value="file">
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item>
            New <Menubar.Shortcut>N</Menubar.Shortcut>
          </Menubar.Item>
          <Menubar.Item>
            Print <Menubar.Shortcut>P</Menubar.Shortcut>
          </Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu value="view">
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.RadioGroup value={view()} onValueChange={setView}>
            <Menubar.RadioItem value="list">List</Menubar.RadioItem>
            <Menubar.RadioItem value="grid">Grid</Menubar.RadioItem>
          </Menubar.RadioGroup>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
};
```

## With boxes to tick and a menu inside

```tsx live
import { signal } from '@brishstack/js';
import { Menubar } from '@brishstack/ui/menubar';

export default () => {
  const [ruler, setRuler] = signal(true);

  return (
    <Menubar.Root aria-label="Drawing">
      <Menubar.Menu value="insert">
        <Menubar.Trigger>Insert</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item>Picture</Menubar.Item>
          <Menubar.Sub>
            <Menubar.SubTrigger>Shape</Menubar.SubTrigger>
            <Menubar.SubContent>
              <Menubar.Item>Circle</Menubar.Item>
              <Menubar.Item>Square</Menubar.Item>
            </Menubar.SubContent>
          </Menubar.Sub>
          <Menubar.Separator />
          <Menubar.Item variant="danger">Clear all</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu value="show">
        <Menubar.Trigger>Show</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.CheckboxItem checked={ruler()} onCheckedChange={setRuler}>
            Ruler
          </Menubar.CheckboxItem>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
};
```

## Make it look different

```tsx live
import { Menubar } from '@brishstack/ui/menubar';

export default () => (
  <Menubar.Root aria-label="Notes" class="rounded-none border-0 bg-soft">
    <Menubar.Menu value="note">
      <Menubar.Trigger class="rounded-none">Note</Menubar.Trigger>
      <Menubar.Content class="rounded-none">
        <Menubar.Item class="rounded-none">New</Menubar.Item>
      </Menubar.Content>
    </Menubar.Menu>
  </Menubar.Root>
);
```

## Good to know

- For applications such as an editor. The navigation of a website is a list of links, not a menubar.
- Each `Menu` needs its own `value`.
- The items are those of [DropdownMenu](dropdown-menu.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Menubar.Root` | The bar. |
| `Menubar.Menu` | One menu: its button and what opens. |
| `Menubar.Trigger` | The word in the bar. |
| `Menubar.Content` | What opens. |
| `Menubar.Item` | One of the rows. |
| `Menubar.CheckboxItem` | A row that is on or off. |
| `Menubar.RadioGroup` | Holds rows of which one is chosen. |
| `Menubar.RadioItem` | One of a `RadioGroup`. |
| `Menubar.Group` | Holds rows that belong together. |
| `Menubar.Label` | The words above a group. |
| `Menubar.Separator` | A line between two groups. |
| `Menubar.Shortcut` | The keys that do the same, at the end of a row. It only shows them. |
| `Menubar.Sub` | Holds a menu inside this menu. |
| `Menubar.SubTrigger` | The row that opens it. |
| `Menubar.SubContent` | The menu that opens beside it. |

## Props

### Menubar.Menu

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | A name for the menu that no other has. You can leave it out. |
| `offset` | `number` | `8` | The space between the bar and the menu, in pixels. |

### Menubar.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `variant` | `'danger'` |  | `danger` for what destroys something. |

### Menubar.CheckboxItem

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `checked` | `boolean` |  | Whether it is on, when you hold that yourself. Use it with `onCheckedChange`. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Runs with the new state. |

### Menubar.RadioGroup

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | The chosen one of the group. Use it with `onValueChange`. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |

### Menubar.RadioItem

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(event: Event) => void` |  | Chosen, by click or keyboard. `event.preventDefault()` keeps the menu open. |
| `value` | `string` | needed | What the group gets when it is chosen. |

### Menubar.SubTrigger

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | The menu behind it cannot be opened. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Left, Right | previous or next menu |
| Home, End | first or last menu |
| Enter, Space, Down on the trigger | opens on the first item (Up: on the last) |
| Up, Down | moves, wrapping |
| Home, End, PageUp, PageDown | first or last item |
| Enter, Space | chooses |
| Right | opens a submenu |
| Left | closes a submenu |
| a letter | jumps to an item that starts with it |
| Escape | closes, back to the bar |
| Tab | closes and leaves the bar |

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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/menubar/index.tsx).

```sh
npx bsui add menubar
```
