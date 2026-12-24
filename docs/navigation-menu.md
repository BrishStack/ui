# NavigationMenu

```tsx
import { NavigationMenu } from '@brishstack/ui/navigation-menu';

<NavigationMenu.Root aria-label="Main">
  <NavigationMenu.List>
    <NavigationMenu.Item value="shop">
      <NavigationMenu.Trigger>Shop</NavigationMenu.Trigger>
      <NavigationMenu.Content class="sm:grid-cols-[15rem_15rem]">
        <NavigationMenu.Card href="/black" title="Black tea" description="Assam and Darjeeling" />
        <NavigationMenu.Card href="/green" title="Green tea" description="Sencha" />
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Link href="/journal" active>Journal</NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

- `active` marks the page people are on, for screen readers too.
- `Content` is a grid: set its columns with a class. On a phone it is as wide as the menu.
- For your router's link: `<NavigationMenu.Link as={RouterLink} href="/journal">`.
- For actions such as Copy and Delete, use a [DropdownMenu](dropdown-menu.md).
