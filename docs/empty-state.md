# EmptyState

What stands in the place of a list that has nothing in it yet.

```tsx live height=280
import { BoxIcon } from '@brishstack/icons/jsx';
import { Button } from '@brishstack/ui/button';
import { EmptyState } from '@brishstack/ui/empty-state';

export default () => (
  <EmptyState.Root>
    <BoxIcon />
    <EmptyState.Title as="h2">No orders yet</EmptyState.Title>
    <EmptyState.Description>
      Share your shop, and the first order will show up here.
    </EmptyState.Description>
    <EmptyState.Actions>
      <Button variant="primary">Copy the link</Button>
    </EmptyState.Actions>
  </EmptyState.Root>
);
```

## When a search finds nothing

Say what was searched, and how to get out of it:

```tsx live height=280
import { SearchIcon } from '@brishstack/icons/jsx';
import { Show, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { EmptyState } from '@brishstack/ui/empty-state';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [query, setQuery] = signal('zebra');

  return (
    <Show when={query()} fallback={<Text>All 48 products are here again.</Text>}>
      <EmptyState.Root>
        <SearchIcon />
        <EmptyState.Title as="h2">Nothing for “{query()}”</EmptyState.Title>
        <EmptyState.Description>
          Try another word, or look at everything.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Button onClick={() => setQuery('')}>Show all products</Button>
        </EmptyState.Actions>
      </EmptyState.Root>
    </Show>
  );
};
```

## Make it look different

```tsx live height=230
import { CloudUploadIcon } from '@brishstack/icons/jsx';
import { EmptyState } from '@brishstack/ui/empty-state';

export default () => (
  <EmptyState.Root class="rounded-panel border-2 border-dashed border-line [&>svg]:text-info-text">
    <CloudUploadIcon />
    <EmptyState.Title as="h2">Drop a file to begin</EmptyState.Title>
    <EmptyState.Description>Or paste a link.</EmptyState.Description>
  </EmptyState.Root>
);
```

## Good to know

- Say why it is empty and what to do about it.
- `Title` is an `h3`. Choose the level that fits the page: `<EmptyState.Title as="h2">`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `EmptyState.Root` | The place where the content would be. |
| `EmptyState.Title` | The heading. |
| `EmptyState.Description` | One or two sentences under the title. |
| `EmptyState.Actions` | What people can do now. |

## Props

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-ink:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-quiet` | quiet text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/empty-state/index.tsx).

```sh
npx bsui add empty-state
```
