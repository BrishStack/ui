# DropdownMenu

A button that opens a list of actions, such as edit, copy and delete.

```tsx live
import { ArchiveIcon, EditIcon, TrashIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

export default () => {
  const [wrap, setWrap] = signal(true);

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger as={Button}>Order</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>
          <EditIcon /> Edit <DropdownMenu.Shortcut>E</DropdownMenu.Shortcut>
        </DropdownMenu.Item>
        <DropdownMenu.CheckboxItem checked={wrap()} onCheckedChange={setWrap}>
          Gift wrap
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.Item>
          <ArchiveIcon /> Archive
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="danger">
          <TrashIcon /> Delete
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
};
```

## A menu in a menu

```tsx
import { Button } from '@brishstack/ui/button';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

export const MoveOrder = () => (
  <DropdownMenu.Root>
    <DropdownMenu.Trigger as={Button}>Order</DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>Edit</DropdownMenu.Item>
      <DropdownMenu.Sub>
        <DropdownMenu.SubTrigger>Move to</DropdownMenu.SubTrigger>
        <DropdownMenu.SubContent>
          <DropdownMenu.Item>Next week</DropdownMenu.Item>
          <DropdownMenu.Item>Archive</DropdownMenu.Item>
        </DropdownMenu.SubContent>
      </DropdownMenu.Sub>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
);
```

It opens beside its menu, or under its own row where there is no room for that, as on a phone.

## Good to know

- Also `RadioGroup` with `RadioItem`, `Group` and `Label`.
- `onSelect` runs by click and by keyboard, and then the menu closes. Call `event.preventDefault()` to keep it open.
- `Shortcut` only shows the key. Listening for it is up to you.
- A menu is for actions. To choose a value, use a [Select](select.md); for links, use plain links.

`Root` takes the props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/dropdown-menu.md), such as `placement`, `offset` and `onOpenChange`. Its guide lists the keys.
