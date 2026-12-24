# Sheet

```tsx
import { Sheet } from '@brishstack/ui/sheet';

<Sheet.Root>
  <Sheet.Trigger as={Button}>Filters</Sheet.Trigger>
  <Sheet.Content side="end">
    <Sheet.Title>Filters</Sheet.Title>
    <Sheet.Body>…</Sheet.Body>
    <Sheet.Footer>
      <Sheet.Close as={Button} variant="primary">Show 24 teas</Sheet.Close>
    </Sheet.Footer>
  </Sheet.Content>
</Sheet.Root>
```

| Prop of `Content` | Values | Default |
| --- | --- | --- |
| `side` | `start`, `end`, `top`, `bottom` | `end` |
| `closeButton` | boolean | `true` |

- `start` and `end` follow the direction of the text.
- Another width is a class: `<Sheet.Content class="w-[30rem]">`.
- Everything else is as in [Dialog](dialog.md).
