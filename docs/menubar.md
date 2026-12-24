# Menubar

```tsx
import { Menubar } from '@brishstack/ui/menubar';

<Menubar.Root aria-label="Editor">
  <Menubar.Menu value="file">
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Item onSelect={create}>New <Menubar.Shortcut>N</Menubar.Shortcut></Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

- For applications such as an editor. The navigation of a website is a list of links, not a menubar.
- Each `Menu` needs its own `value`.
- The items are those of [DropdownMenu](dropdown-menu.md).

The keys are in the guide of [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/menubar.md).
