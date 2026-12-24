# CommandDialog

```tsx
import { CommandDialog } from '@brishstack/ui/command-dialog';

<CommandDialog label="Commands" hotkey="k">
  <Command.Input placeholder="Type a command"><Kbd>Esc</Kbd></Command.Input>
  <Command.List>
    <Command.Item value="new" onSelect={create}>New order</Command.Item>
  </Command.List>
  <Command.Empty>Nothing found.</Command.Empty>
</CommandDialog>
```

- Its parts are those of [Command](command.md).
- `hotkey` opens it with Ctrl or Command and that letter. Give people a button too, with `open` and `onOpenChange`: a phone has no Ctrl key.
- It closes when a command runs. To keep it open, call `event.preventDefault()` in the item's `onClick`.
