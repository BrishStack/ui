# Splitter

```tsx
import { Splitter } from '@brishstack/ui/splitter';

<Splitter.Root class="h-80" defaultSize={30} min={20}>
  <Splitter.Panel>Folders</Splitter.Panel>
  <Splitter.Handle aria-label="Width of folders" />
  <Splitter.Panel>Messages</Splitter.Panel>
</Splitter.Root>
```

- Sizes are the first panel's share, in percent.
- The arrow keys move the bar too.
- `orientation="vertical"` puts the panels under each other.
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/splitter.md).
