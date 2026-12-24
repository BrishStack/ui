# Drawer

```tsx
import { Drawer } from '@brishstack/ui/drawer';

<Drawer.Root>
  <Drawer.Trigger as={Button}>Basket</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Title>Your basket</Drawer.Title>
    <Drawer.Close as={Button} variant="primary">Check out</Drawer.Close>
  </Drawer.Content>
</Drawer.Root>
```

- For phones, where the bottom of the screen is near the thumb. On a wide screen, a [Sheet](sheet.md) or a [Dialog](dialog.md) fits better.
- Pull the handle down to close. It is also a button, so pressing it, or Enter, does the same.
- The handle's name for screen readers is `Close`. In another language: `<Drawer.Root labels={{ close: '…' }}>`.
- Everything else is as in [Dialog](dialog.md).
