# Drawer

A panel that comes up from the bottom of a phone, and is pulled down to close.

```tsx live
import { Button } from '@brishstack/ui/button';
import { DescriptionList } from '@brishstack/ui/description-list';
import { Drawer } from '@brishstack/ui/drawer';

export default () => (
  <Drawer.Root>
    <Drawer.Trigger as={Button}>Basket</Drawer.Trigger>
    <Drawer.Content>
      <Drawer.Title>Your basket</Drawer.Title>
      <DescriptionList.Root>
        <DescriptionList.Term>Assam, 100 g</DescriptionList.Term>
        <DescriptionList.Details>৳420</DescriptionList.Details>
        <DescriptionList.Term>Delivery</DescriptionList.Term>
        <DescriptionList.Details>৳60</DescriptionList.Details>
      </DescriptionList.Root>
      <Drawer.Close as={Button} variant="primary">
        Check out
      </Drawer.Close>
    </Drawer.Content>
  </Drawer.Root>
);
```

## Good to know

- For phones, where the bottom of the screen is near the thumb. On a wide screen, a [Sheet](sheet.md) or a [Dialog](dialog.md) fits better.
- Pull the handle down to close. It is also a button, so pressing it, or Enter, does the same.
- The handle's name for screen readers is `Close`. In another language: `<Drawer.Root labels={{ close: '…' }}>`.
- Everything else is as in [Dialog](dialog.md).
