# ContextMenu

A menu of actions for an area, such as a photo, that opens where people right-click.

```tsx live
import { signal } from '@brishstack/js';
import { ContextMenu } from '@brishstack/ui/context-menu';

export default () => {
  const [text, setText] = signal('Right-click here, or hold');

  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        tabindex={0}
        class="w-full max-w-xs rounded-panel border border-dashed border-edge p-10 text-center text-sm"
      >
        {text()}
      </ContextMenu.Trigger>
      <ContextMenu.Content aria-label="Photo">
        <ContextMenu.Item onSelect={() => setText('Opened')}>Open</ContextMenu.Item>
        <ContextMenu.Item onSelect={() => setText('Archived')}>
          Archive
        </ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item variant="danger" onSelect={() => setText('Deleted')}>
          Delete
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
};
```

## Good to know

- It opens by right-click, by the menu key or Shift+F10, and by a long touch.
- The keys work while the focus is in the area. When there is nothing in it to focus, such as a link, give `Trigger` `tabindex={0}`.
- Give `Content` an `aria-label`: there is no button to name it.
- Nothing shows that it is there, so offer the same actions in a visible place too.
- The items are those of [DropdownMenu](dropdown-menu.md).
