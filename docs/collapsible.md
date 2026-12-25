# Collapsible

A button that shows and hides one part of the page, such as details that few people need.

```tsx live
import { Button } from '@brishstack/ui/button';
import { Collapsible } from '@brishstack/ui/collapsible';

export default () => (
  <Collapsible.Root class="max-w-sm">
    <Collapsible.Trigger as={Button}>Delivery notes</Collapsible.Trigger>
    <Collapsible.Content>
      <p class="pt-3">
        Leave it with the neighbour on the left. The bell does not work.
      </p>
    </Collapsible.Content>
  </Collapsible.Root>
);
```

## Good to know

- Put padding on an element inside `Content`: its own height is animated.
- For several in a row, use an [Accordion](accordion.md).
