# Tabs

Several panels in one place, of which one shows at a time.

```tsx live
import { Tabs } from '@brishstack/ui/tabs';

export default () => (
  <Tabs.Root defaultValue="details">
    <Tabs.List aria-label="Assam">
      <Tabs.Trigger value="details">Details</Tabs.Trigger>
      <Tabs.Trigger value="brewing">Brewing</Tabs.Trigger>
      <Tabs.Trigger value="reviews">Reviews</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="details">
      Picked in June, on the south bank of the river.
    </Tabs.Content>
    <Tabs.Content value="brewing">
      Four minutes in water that has just boiled.
    </Tabs.Content>
    <Tabs.Content value="reviews">No reviews yet.</Tabs.Content>
  </Tabs.Root>
);
```

## Good to know

- Tabs change what is shown in one place. To go to another page, use links: a [NavigationMenu](navigation-menu.md) or a [Sidebar](sidebar.md).
- `orientation="vertical"` puts the tabs beside the panel.
- When there are more tabs than fit, the row scrolls sideways.
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/tabs.md).
