# Kbd

The name of a key, drawn as the key itself.

```tsx live
import { Kbd } from '@brishstack/ui/kbd';

export default () => (
  <p class="text-sm">
    Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search.
  </p>
);
```

## A list of shortcuts

```tsx live height=220
import { For } from '@brishstack/js';
import { DescriptionList } from '@brishstack/ui/description-list';
import { Kbd } from '@brishstack/ui/kbd';

const keys = [
  { name: 'Search', keys: ['Ctrl', 'K'] },
  { name: 'Save', keys: ['Ctrl', 'S'] },
  { name: 'Help', keys: ['?'] },
];

export default () => (
  <DescriptionList.Root class="max-w-xs">
    <For each={keys}>
      {(row) => (
        <>
          <DescriptionList.Term>{row.name}</DescriptionList.Term>
          <DescriptionList.Details class="flex gap-1">
            <For each={row.keys}>{(key) => <Kbd>{key}</Kbd>}</For>
          </DescriptionList.Details>
        </>
      )}
    </For>
  </DescriptionList.Root>
);
```

## Make it look different

```tsx live
import { Kbd } from '@brishstack/ui/kbd';

export default () => (
  <p class="text-sm">
    <Kbd class="bg-ink text-canvas">Esc</Kbd> closes,{' '}
    <Kbd class="rounded-full px-3">Enter</Kbd> sends.
  </p>
);
```

## Good to know

- It only shows a key. Listen for the key yourself, or use what does: a [CommandDialog](command-dialog.md) has `hotkey`.
- On a Mac, people know Ctrl as Command. Show the key of the computer they are on.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-surface` | its background |
| `--radius-control` | its round corners |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/kbd/index.tsx).

```sh
npx bsui add kbd
```
