# HoverCard

A preview of what is behind a link, while the pointer rests on it.

```tsx live
import { HoverCard } from '@brishstack/ui/hover-card';
import { Link } from '@brishstack/ui/link';
import { Text } from '@brishstack/ui/text';

export default () => (
  <HoverCard.Root>
    <HoverCard.Trigger as={Link} href="#nadia">
      @nadia
    </HoverCard.Trigger>
    <HoverCard.Content>
      <b>Nadia Rahman</b>
      <Text tone="quiet" size="sm">
        Buys for three tea rooms
      </Text>
    </HoverCard.Content>
  </HoverCard.Root>
);
```

## Good to know

- A preview, for people with a mouse. Touch and screen readers do not get it, so the page behind the link must say the same.
- `openDelay` and `closeDelay` are 700 and 300 ms.
- For something that people press or read at rest, use a [Popover](popover.md).
