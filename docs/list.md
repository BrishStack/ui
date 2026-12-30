# List

Lines of the same kind of thing, such as people, files or messages.

```tsx live
import { Avatar } from '@brishstack/ui/avatar';
import { Button } from '@brishstack/ui/button';
import { List } from '@brishstack/ui/list';

export default () => (
  <List.Root class="max-w-sm">
    <List.Link href="#nadia">
      <Avatar name="Nadia Rahman" />
      <List.Content title="Nadia Rahman" description="3 orders" />
    </List.Link>
    <List.Item>
      <Avatar name="Mei Tan" />
      <List.Content title="Mei Tan" description="Invited yesterday" />
      <Button size="sm">Remind</Button>
    </List.Item>
  </List.Root>
);
```

## From your data

```tsx live height=250
import { FileIcon, TrashIcon } from '@brishstack/icons/jsx';
import { For } from '@brishstack/js';
import { IconButton } from '@brishstack/ui/icon-button';
import { List } from '@brishstack/ui/list';

const files = [
  { name: 'Plan.pdf', size: '1.2 MB' },
  { name: 'Photos', size: '48 pictures' },
  { name: 'Notes.txt', size: '3 kB' },
];

export default () => (
  <List.Root class="max-w-sm">
    <For each={files}>
      {(file) => (
        <List.Item>
          <FileIcon class="size-5 text-quiet" />
          <List.Content title={file.name} description={file.size} />
          <IconButton label={`Delete ${file.name}`} size="sm" variant="ghost">
            <TrashIcon />
          </IconButton>
        </List.Item>
      )}
    </For>
  </List.Root>
);
```

## Make it look different

Here the lines between the rows are gone, and each row is a box:

```tsx live height=230
import { List } from '@brishstack/ui/list';

export default () => (
  <List.Root class="max-w-sm gap-2 divide-y-0">
    <List.Item class="rounded-control bg-soft px-3.5">
      <List.Content title="Monday" description="8 orders" />
    </List.Item>
    <List.Item class="rounded-control bg-soft px-3.5">
      <List.Content title="Tuesday" description="11 orders" />
    </List.Item>
  </List.Root>
);
```

## Good to know

- `Link` is a whole line that goes somewhere; `Item` is a line that stays, and can hold buttons.
- Long words in `Content` are cut off with dots.
- To choose from a list, use a [Listbox](listbox.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `List.Root` | The list. |
| `List.Item` | One row. |
| `List.Link` | Makes the whole row a link. |
| `List.Content` | The words in the middle of a row. |

## Props

### List.Content

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `title` | text or elements | needed | The main line. |
| `description` | text or elements |  | A quiet line under it. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-corner:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-corner` | its one corner with a point |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/list/index.tsx).

```sh
npx bsui add list
```
