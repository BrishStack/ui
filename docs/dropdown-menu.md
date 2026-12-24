# DropdownMenu

```tsx
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';

<DropdownMenu.Root>
  <DropdownMenu.Trigger as={Button}>Order</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item onSelect={edit}><EditIcon /> Edit <DropdownMenu.Shortcut>E</DropdownMenu.Shortcut></DropdownMenu.Item>
    <DropdownMenu.CheckboxItem checked={wrap()} onCheckedChange={setWrap}>Gift wrap</DropdownMenu.CheckboxItem>
    <DropdownMenu.Sub>
      <DropdownMenu.SubTrigger>Move to</DropdownMenu.SubTrigger>
      <DropdownMenu.SubContent>
        <DropdownMenu.Item>Archive</DropdownMenu.Item>
      </DropdownMenu.SubContent>
    </DropdownMenu.Sub>
    <DropdownMenu.Separator />
    <DropdownMenu.Item variant="danger">Delete</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```

- Also `RadioGroup` with `RadioItem`, `Group` and `Label`.
- `onSelect` runs by click and by keyboard, and then the menu closes. Call `event.preventDefault()` to keep it open.
- `Shortcut` only shows the key. Listening for it is up to you.
- A menu is for actions. To choose a value, use a [Select](select.md); for links, use plain links.

`Root` takes the props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/dropdown-menu.md), such as `placement`, `offset` and `onOpenChange`. Its guide lists the keys.
