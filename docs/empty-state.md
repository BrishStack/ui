# EmptyState

```tsx
import { EmptyState } from '@brishstack/ui/empty-state';

<EmptyState.Root>
  <BoxIcon />
  <EmptyState.Title>No orders yet</EmptyState.Title>
  <EmptyState.Description>Share your shop, and the first order will show up here.</EmptyState.Description>
  <EmptyState.Actions>
    <Button variant="primary">Copy the link</Button>
  </EmptyState.Actions>
</EmptyState.Root>
```

- Say why it is empty and what to do about it.
- `Title` is an `h3`. Choose the level that fits the page: `<EmptyState.Title as="h2">`.
