# Popover

A small panel beside the button that opens it, for a few words or controls.

```tsx live
import { Button } from '@brishstack/ui/button';
import { Input } from '@brishstack/ui/input';
import { Popover } from '@brishstack/ui/popover';

export default () => (
  <Popover.Root>
    <Popover.Trigger as={Button}>Share</Popover.Trigger>
    <Popover.Content>
      <b>Share this list</b>
      <Input aria-label="Link" readonly value="brish.link/tea" />
      <Popover.Close as={Button} size="sm">
        Done
      </Popover.Close>
    </Popover.Content>
  </Popover.Root>
);
```

## Props

| Prop of `Root` | Values | Default |
| --- | --- | --- |
| `placement` | `top`, `right`, `bottom`, `left`, each also with `-start` or `-end` | `bottom-start` |
| `offset` | the gap in px | `6` |

## Good to know

- The panel is named by its button. Give `Content` an `aria-label` for another name.
- `Popover.Anchor` around something else places the panel there.
- `Popover.Close` is a button inside that closes it.
- For a list of actions, use a [DropdownMenu](dropdown-menu.md).

`Root` takes the other props of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/popover.md) too.
