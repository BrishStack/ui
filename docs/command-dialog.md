# CommandDialog

A [Command](command.md) that opens over any page of an app, with a key.

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Command } from '@brishstack/ui/command';
import { CommandDialog } from '@brishstack/ui/command-dialog';
import { Kbd } from '@brishstack/ui/kbd';

export default () => {
  const [open, setOpen] = signal(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Commands <Kbd>Ctrl J</Kbd>
      </Button>
      <CommandDialog
        label="Commands"
        hotkey="j"
        open={open()}
        onOpenChange={setOpen}
      >
        <Command.Input placeholder="Type a command">
          <Kbd>Esc</Kbd>
        </Command.Input>
        <Command.List>
          <Command.Item value="new">New order</Command.Item>
          <Command.Item value="print">Print the labels</Command.Item>
          <Command.Item value="customers">Find a customer</Command.Item>
        </Command.List>
        <Command.Empty>Nothing found.</Command.Empty>
      </CommandDialog>
    </>
  );
};
```

## Go to a page

Run your router's `navigate` in `onSelect`. The dialog closes by itself:

```tsx live
import { SearchIcon } from '@brishstack/icons/jsx';
import { For, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Command } from '@brishstack/ui/command';
import { CommandDialog } from '@brishstack/ui/command-dialog';

const pages = [
  { title: 'Orders', to: '#orders' },
  { title: 'Settings', to: '#settings' },
];

export default () => {
  const [open, setOpen] = signal(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <SearchIcon /> Search
      </Button>
      <CommandDialog label="Pages" open={open()} onOpenChange={setOpen}>
        <Command.Input placeholder="Go to…" />
        <Command.List>
          <For each={pages}>
            {(page) => (
              <Command.Item
                value={page.title}
                onSelect={() => location.assign(page.to)}
              >
                {page.title}
              </Command.Item>
            )}
          </For>
        </Command.List>
        <Command.Empty>No such page.</Command.Empty>
      </CommandDialog>
    </>
  );
};
```

## Make it look different

`class` is for the window:

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Command } from '@brishstack/ui/command';
import { CommandDialog } from '@brishstack/ui/command-dialog';

export default () => {
  const [open, setOpen] = signal(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open a wide one</Button>
      <CommandDialog
        label="Commands"
        open={open()}
        onOpenChange={setOpen}
        class="max-w-3xl rounded-none"
      >
        <Command.Input placeholder="Type a command" />
        <Command.List>
          <Command.Item value="new">New file</Command.Item>
        </Command.List>
      </CommandDialog>
    </>
  );
};
```

## Good to know

- Its parts are those of [Command](command.md).
- `hotkey` opens and closes it with Ctrl or Command and that letter. Many apps use `k`. Give people a button too, with `open` and `onOpenChange`: a phone has no Ctrl key.
- It closes when a command runs. To keep it open, call `event.preventDefault()` in the item's `onClick`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `filter` | `(query, value, keywords, text) => boolean` |  | Whether an item shows for what is typed. By default: its text, value or keywords contain it. |
| `label` | `string` | needed | The name of the window, for screen readers. |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `open` | `boolean` |  | The open state, when you own it. |
| `hotkey` | `string` |  | A letter that opens and closes it from anywhere, with Ctrl or Command: `k`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Up, Down | moves the highlight |
| Enter | runs the highlighted item |

## Change its look

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/command-dialog/index.tsx).

```sh
npx bsui add command-dialog
```
