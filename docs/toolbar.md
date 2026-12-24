# Toolbar

```tsx
import { Toolbar } from '@brishstack/ui/toolbar';

<Toolbar.Root aria-label="Text">
  <Toolbar.Button aria-label="Bold" aria-pressed="true"><BoldIcon /></Toolbar.Button>
  <Toolbar.Separator />
  <Toolbar.Link href="/help">Help</Toolbar.Link>
</Toolbar.Root>
```

- People reach it with one Tab, and move inside it with the arrow keys.
- `aria-pressed` marks what is on. Leave it out for a button that does something once.
- `orientation="vertical"` stands it up.
