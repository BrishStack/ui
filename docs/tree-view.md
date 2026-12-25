# TreeView

Things inside things that open and close, such as files in folders.

```tsx live
import { FileIcon, FolderIcon } from '@brishstack/icons/jsx';
import { TreeView } from '@brishstack/ui/tree-view';

export default () => (
  <TreeView.Root
    aria-label="Files"
    defaultExpanded={['photos']}
    defaultValue="assam"
    class="max-w-xs"
  >
    <TreeView.Item value="photos" label="Photos" icon={<FolderIcon />}>
      <TreeView.Item value="assam" label="assam.jpg" icon={<FileIcon />} />
      <TreeView.Item value="sencha" label="sencha.jpg" icon={<FileIcon />} />
    </TreeView.Item>
    <TreeView.Item value="invoices" label="Invoices" icon={<FolderIcon />}>
      <TreeView.Item value="june" label="june.pdf" icon={<FileIcon />} />
    </TreeView.Item>
  </TreeView.Root>
);
```

## Good to know

- An item with children opens and closes. Its arrow comes by itself.
- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- To style one row, reach it through its item: `class="[&>[data-tree-row]]:text-danger-text"`.
- For links to pages, use a [Sidebar](sidebar.md): screen readers treat a tree as a control.
- Everything else is as in [the primitive](https://github.com/BrishStack/primitives/blob/main/docs/tree-view.md).
