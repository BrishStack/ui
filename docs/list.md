# List

Lines of the same kind of thing, such as people, files or messages.

```tsx live
import { Avatar } from '@brishstack/ui/avatar';
import { Button } from '@brishstack/ui/button';
import { List } from '@brishstack/ui/list';

export default () => (
  <List.Root class="max-w-sm">
    <List.Link href="#nadia">
      <Avatar name="Nadia Rahman" />
      <List.Content title="Nadia Rahman" description="3 orders" />
    </List.Link>
    <List.Item>
      <Avatar name="Mei Tan" />
      <List.Content title="Mei Tan" description="Invited yesterday" />
      <Button size="sm">Remind</Button>
    </List.Item>
  </List.Root>
);
```

## Good to know

- `Link` is a whole line that goes somewhere; `Item` is a line that stays, and can hold buttons.
- Long words in `Content` are cut off with dots.
- To choose from a list, use a [Listbox](listbox.md).
