# Popover

```tsx
import { Popover } from '@brishstack/ui/popover';

<Popover.Root>
  <Popover.Trigger as={Button}>Share</Popover.Trigger>
  <Popover.Content>
    <b>Share this list</b>
    <Input aria-label="Link" readonly value={link()} />
  </Popover.Content>
</Popover.Root>
```

| Prop of `Root` | Values | Default |
| --- | --- | --- |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `bottom-start` |
| `offset` | the gap in px | `6` |

- The panel is named by its button. Give `Content` an `aria-label` for another name.
- `Popover.Anchor` around something else places the panel there.
- `Popover.Close` is a button inside that closes it.
- For a list of actions, use a [DropdownMenu](dropdown-menu.md).

`Root` takes the other props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/popover.md) too.
