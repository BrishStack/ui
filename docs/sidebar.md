# Sidebar

The links beside an app, in groups, with the current page marked.

```tsx live height=340
import { BoxIcon, HomeIcon, UsersIcon } from '@brishstack/icons/jsx';
import { Sidebar } from '@brishstack/ui/sidebar';

export default () => (
  <Sidebar.Root aria-label="Shop office" class="h-72">
    <Sidebar.Header>Tea house</Sidebar.Header>
    <Sidebar.Group label="Work">
      <Sidebar.Item href="#home">
        <HomeIcon /> Home
      </Sidebar.Item>
      <Sidebar.Item href="#orders" active>
        <BoxIcon /> Orders <Sidebar.Badge>8</Sidebar.Badge>
      </Sidebar.Item>
      <Sidebar.Item href="#people">
        <UsersIcon /> Customers
      </Sidebar.Item>
    </Sidebar.Group>
    <Sidebar.Footer>Nadia</Sidebar.Footer>
  </Sidebar.Root>
);
```

## Good to know

- `active` marks the page people are on, for screen readers too.
- To fill the height of the window: `class="h-dvh rounded-none border-y-0 border-s-0"`.
- On a phone, put the same groups in a [Sheet](sheet.md).
- For your router's link: `<Sidebar.Item as={RouterLink} href="/orders">`.
