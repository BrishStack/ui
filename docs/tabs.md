# Tabs

```tsx
import { Tabs } from '@brishstack/ui/tabs';

<Tabs.Root defaultValue="details">
  <Tabs.List aria-label="Assam">
    <Tabs.Trigger value="details">Details</Tabs.Trigger>
    <Tabs.Trigger value="brewing">Brewing</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="details">Picked in June.</Tabs.Content>
  <Tabs.Content value="brewing">Four minutes.</Tabs.Content>
</Tabs.Root>
```

- Tabs change what is shown in one place. To go to another page, use links: a [NavigationMenu](navigation-menu.md) or a [Sidebar](sidebar.md).
- `orientation="vertical"` puts the tabs beside the panel.
- When there are more tabs than fit, the row scrolls sideways.
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/tabs.md).
