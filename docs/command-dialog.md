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

## Good to know

- Its parts are those of [Command](command.md).
- `hotkey` opens and closes it with Ctrl or Command and that letter. Many apps use `k`. Give people a button too, with `open` and `onOpenChange`: a phone has no Ctrl key.
- It closes when a command runs. To keep it open, call `event.preventDefault()` in the item's `onClick`.
