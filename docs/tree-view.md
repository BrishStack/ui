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

## From your data

A component that draws itself again goes as deep as your data does:

```tsx live height=270
import { FileIcon, FolderIcon } from '@brishstack/icons/jsx';
import { For, type Renderable } from '@brishstack/js';
import { TreeView } from '@brishstack/ui/tree-view';

type Node = { name: string; inside?: Node[] };
const files: Node[] = [
  {
    name: 'src',
    inside: [
      { name: 'pages', inside: [{ name: 'home.tsx' }] },
      { name: 'app.tsx' },
    ],
  },
  { name: 'package.json' },
];

const Row = (props: { node: Node; path: string }): Renderable => {
  const path = `${props.path}/${props.node.name}`;
  if (!props.node.inside)
    return (
      <TreeView.Item value={path} label={props.node.name} icon={<FileIcon />} />
    );
  return (
    <TreeView.Item value={path} label={props.node.name} icon={<FolderIcon />}>
      <For each={props.node.inside}>
        {(node) => <Row node={node} path={path} />}
      </For>
    </TreeView.Item>
  );
};

export default () => (
  <TreeView.Root aria-label="Project" defaultExpanded={['/src']} class="max-w-xs">
    <For each={files}>{(node) => <Row node={node} path="" />}</For>
  </TreeView.Root>
);
```

## Open and close all

```tsx live height=270
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { TreeView } from '@brishstack/ui/tree-view';

export default () => {
  const [open, setOpen] = signal(['fruit']);

  return (
    <div class="grid w-full max-w-xs gap-3">
      <div class="flex gap-2.5">
        <Button size="sm" onClick={() => setOpen(['fruit', 'greens'])}>
          Open all
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen([])}>
          Close all
        </Button>
      </div>
      <TreeView.Root
        aria-label="Market"
        expanded={open()}
        onExpandedChange={setOpen}
      >
        <TreeView.Item value="fruit" label="Fruit">
          <TreeView.Item value="pear" label="Pears" />
        </TreeView.Item>
        <TreeView.Item value="greens" label="Greens">
          <TreeView.Item value="leek" label="Leeks" />
        </TreeView.Item>
      </TreeView.Root>
    </div>
  );
};
```

## Make it look different

The row of an item is `[data-tree-row]`. Reach all of them from `Root`:

```tsx live height=200
import { TreeView } from '@brishstack/ui/tree-view';

export default () => (
  <TreeView.Root
    aria-label="Team"
    defaultExpanded={['design']}
    class="max-w-xs [&_[data-tree-row]]:min-h-11 [&_[data-tree-row]]:rounded-none"
  >
    <TreeView.Item value="design" label="Design">
      <TreeView.Item
        value="ana"
        label="Ana"
        class="[&>[data-tree-row]]:text-info-text"
      />
    </TreeView.Item>
    <TreeView.Item value="sales" label="Sales" />
  </TreeView.Root>
);
```

## Good to know

- An item with children opens and closes. Its arrow comes by itself.
- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- To style one row, reach it through its item: `class="[&>[data-tree-row]]:text-danger-text"`.
- For links to pages, use a [Sidebar](sidebar.md): screen readers treat a tree as a control.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `TreeView.Root` | Holds all the others, and the state. |
| `TreeView.Item` | One row, with the rows under it as its children. |

## Props

### TreeView.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |
| `defaultExpanded` | `string[]` | `[]` | The branches that are open at the start. |
| `onExpandedChange` | `(expanded: string[]) => void` |  | Runs with the names of all open branches. |
| `value` | `string` |  | The name of the chosen item, when you hold it yourself. Use it with `onValueChange`. |
| `expanded` | `string[]` |  | The branches that are open, when you hold them yourself. Use it with `onExpandedChange`. |

### TreeView.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | Its name, that no other item has. |
| `label` | `string` | needed | The words on the row. The children of an item are the items under it. |
| `icon` | text or elements |  | An icon before the label. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Up, Down | previous or next item |
| Right | opens a branch, or enters it |
| Left | closes it, or goes to the parent |
| Home, End | first or last |
| Enter, Space | selects |
| a letter | finds an item |
| Tab | moves on; the set is one stop |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-primary-text` | text in the main colour |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/tree-view/index.tsx).

```sh
npx bsui add tree-view
```
