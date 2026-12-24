# TreeView

```tsx
import { TreeView } from '@brishstack/ui/tree-view';

<TreeView.Root aria-label="Files" defaultExpanded={['photos']} onValueChange={open}>
  <TreeView.Item value="photos" label="Photos" icon={<FolderIcon />}>
    <TreeView.Item value="assam" label="assam.jpg" icon={<FileIcon />} />
  </TreeView.Item>
</TreeView.Root>
```

- An item with children opens and closes. Its arrow comes by itself.
- To style one row, reach it through its item: `class="[&>[data-tree-row]]:text-danger-text"`.
- For links to pages, use a [Sidebar](sidebar.md): screen readers treat a tree as a control.
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/tree-view.md).
