# HoverCard

```tsx
import { HoverCard } from '@brishstack/ui/hover-card';

<HoverCard.Root>
  <HoverCard.Trigger as={Link} href="/people/nadia">@nadia</HoverCard.Trigger>
  <HoverCard.Content>
    <b>Nadia Rahman</b>
    <Text tone="quiet" size="sm">Buys for three tea rooms</Text>
  </HoverCard.Content>
</HoverCard.Root>
```

- A preview, for people with a mouse. Touch and screen readers do not get it, so the page behind the link must say the same.
- `openDelay` and `closeDelay` are 700 and 300 ms.
