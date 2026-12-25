# Sheet

A panel at a side of the screen, for filters, a menu or details that belong to the page beside it.

```tsx live
import { Button } from '@brishstack/ui/button';
import { Checkbox } from '@brishstack/ui/checkbox';
import { Sheet } from '@brishstack/ui/sheet';

export default () => (
  <Sheet.Root>
    <Sheet.Trigger as={Button}>Filters</Sheet.Trigger>
    <Sheet.Content>
      <Sheet.Title>Filters</Sheet.Title>
      <Sheet.Body>
        <Checkbox defaultChecked>In stock</Checkbox>
        <Checkbox>On sale</Checkbox>
      </Sheet.Body>
      <Sheet.Footer>
        <Sheet.Close as={Button} variant="primary">
          Show 24 teas
        </Sheet.Close>
      </Sheet.Footer>
    </Sheet.Content>
  </Sheet.Root>
);
```

## Props

| Prop of `Content` | Values | Default |
| --- | --- | --- |
| `side` | `start`, `end`, `top`, `bottom` | `end` |
| `closeButton` | boolean | `true` |

## Good to know

- `start` and `end` follow the direction of the text.
- Another width is a class: `<Sheet.Content class="w-[30rem]">`.
- Everything else is as in [Dialog](dialog.md).
