# List

```tsx
import { List } from '@brishstack/ui/list';

<List.Root>
  <List.Link href="/people/nadia">
    <Avatar name="Nadia Rahman" />
    <List.Content title="Nadia Rahman" description="3 orders" />
  </List.Link>
  <List.Item>
    <List.Content title="Mei Tan" description="Invited yesterday" />
    <Button size="sm">Remind</Button>
  </List.Item>
</List.Root>
```

- `Link` is a whole line that goes somewhere; `Item` is a line that stays, and can hold buttons.
- Long words in `Content` are cut off with dots.
- To choose from a list, use a [Listbox](listbox.md).
