# Command

```tsx
import { Command } from '@brishstack/ui/command';

<Command.Root label="Commands">
  <Command.Input placeholder="Type a command" />
  <Command.List>
    <Command.Group heading="Go to">
      <Command.Item value="orders" keywords={['sales']} onSelect={openOrders}><ReceiptIcon /> Orders</Command.Item>
    </Command.Group>
  </Command.List>
  <Command.Empty>Nothing found.</Command.Empty>
</Command.Root>
```

- `keywords` are other words that find the same item.
- `Empty` goes beside `List`, not inside it.
- To open it over the page, use a [CommandDialog](command-dialog.md).
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/command.md).
