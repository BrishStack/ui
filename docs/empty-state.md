# EmptyState

What stands in the place of a list that has nothing in it yet.

```tsx live height=280
import { BoxIcon } from '@brishstack/icons/jsx';
import { Button } from '@brishstack/ui/button';
import { EmptyState } from '@brishstack/ui/empty-state';

export default () => (
  <EmptyState.Root>
    <BoxIcon />
    <EmptyState.Title as="h2">No orders yet</EmptyState.Title>
    <EmptyState.Description>
      Share your shop, and the first order will show up here.
    </EmptyState.Description>
    <EmptyState.Actions>
      <Button variant="primary">Copy the link</Button>
    </EmptyState.Actions>
  </EmptyState.Root>
);
```

## Good to know

- Say why it is empty and what to do about it.
- `Title` is an `h3`. Choose the level that fits the page: `<EmptyState.Title as="h2">`.
