# Command

A list of everything an app can do, found by typing.

```tsx live height=305
import { PlusIcon, ReceiptIcon, UsersIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Command } from '@brishstack/ui/command';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [last, setLast] = signal('nothing');

  return (
    <div class="grid w-full max-w-sm gap-3">
      <Command.Root label="Commands">
        <Command.Input placeholder="Type a command" />
        <Command.List>
          <Command.Group heading="Go to">
            <Command.Item value="orders" keywords={['sales']} onSelect={setLast}>
              <ReceiptIcon /> Orders
            </Command.Item>
            <Command.Item value="customers" onSelect={setLast}>
              <UsersIcon /> Customers
            </Command.Item>
          </Command.Group>
          <Command.Group heading="Do">
            <Command.Item value="new order" onSelect={setLast}>
              <PlusIcon /> New order
            </Command.Item>
          </Command.Group>
        </Command.List>
        <Command.Empty>Nothing found.</Command.Empty>
      </Command.Root>
      <Text role="status" tone="quiet">
        Chosen: {last()}
      </Text>
    </div>
  );
};
```

## Do something when it is chosen

Give an item its own `onSelect`, and call what it is for:

```tsx live height=260
import { signal } from '@brishstack/js';
import { Command } from '@brishstack/ui/command';

export default () => {
  const [size, setSize] = signal(16);

  return (
    <div class="grid w-full max-w-sm gap-3">
      <Command.Root label="Text">
        <Command.Input placeholder="What do you want to do?" />
        <Command.List>
          <Command.Item
            value="larger"
            keywords={['bigger', 'zoom in']}
            onSelect={() => setSize(size() + 2)}
          >
            Larger text
          </Command.Item>
          <Command.Item
            value="smaller"
            keywords={['zoom out']}
            onSelect={() => setSize(size() - 2)}
          >
            Smaller text
          </Command.Item>
          <Command.Item value="undo" disabled>
            Undo
          </Command.Item>
        </Command.List>
        <Command.Empty>Nothing found.</Command.Empty>
      </Command.Root>
      <p style={{ 'font-size': `${size()}px` }}>The text is {size()} pixels.</p>
    </div>
  );
};
```

## Make it look different

```tsx live height=220
import { Command } from '@brishstack/ui/command';

export default () => (
  <Command.Root label="Pages" class="max-w-xs rounded-none border-0 bg-soft">
    <Command.Input placeholder="Go to…" />
    <Command.List class="max-h-32">
      <Command.Item value="home" class="py-3">
        Home
      </Command.Item>
      <Command.Item value="team" class="py-3">
        Team
      </Command.Item>
    </Command.List>
  </Command.Root>
);
```

## Good to know

- `onSelect` runs with the `value` of the item, by click and by Enter.
- `keywords` are other words that find the same item.
- `Empty` goes beside `List`, not inside it.
- To open it over the page, use a [CommandDialog](command-dialog.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Command.Root` | The box around all of it. |
| `Command.Input` | The field where people type. |
| `Command.List` | The rows that fit what was typed. |
| `Command.Group` | Holds rows that belong together. |
| `Command.Item` | Something that can be done. |
| `Command.Empty` | What it says when nothing fits. |

## Props

### Command.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `filter` | `(query, value, keywords, text) => boolean` |  | Whether an item shows for what is typed. By default: its text, value or keywords contain it. |
| `label` | `string` | needed | The name of the list, for screen readers. |

### Command.Group

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `heading` | `string` | needed | The words above the group. |

### Command.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | Its name for `onSelect`, and a word that finds it. |
| `keywords` | `string[]` |  | Other words that find it, such as `["mail"]` for "Message". |
| `disabled` | `boolean` | `false` | It is shown, and cannot be chosen. |
| `onSelect` | `(value: string) => void` |  | Runs when it is chosen, by a press or with Enter. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Up, Down | moves the highlight |
| Enter | runs the highlighted item |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-primary` | the main colour |
| `--color-quiet` | quiet text |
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
| `data-highlighted:` | the arrow keys are on it |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/command/index.tsx).

```sh
npx bsui add command
```
