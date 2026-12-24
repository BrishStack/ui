# ContextMenu

```tsx
import { ContextMenu } from '@brishstack/ui/context-menu';

<ContextMenu.Root>
  <ContextMenu.Trigger>…</ContextMenu.Trigger>
  <ContextMenu.Content aria-label="Photo">
    <ContextMenu.Item onSelect={open}>Open</ContextMenu.Item>
    <ContextMenu.Item onSelect={archive}>Archive</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>
```

- It opens by right-click, by the menu key or Shift+F10, and by a long touch.
- Give `Content` an `aria-label`: there is no button to name it.
- Nothing shows that it is there, so offer the same actions in a visible place too.
- The items are those of [DropdownMenu](dropdown-menu.md).
