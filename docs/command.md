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

## Good to know

- `onSelect` runs with the `value` of the item, by click and by Enter.
- `keywords` are other words that find the same item.
- `Empty` goes beside `List`, not inside it.
- To open it over the page, use a [CommandDialog](command-dialog.md).
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/command.md).
