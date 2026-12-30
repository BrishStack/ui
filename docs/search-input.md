# SearchInput

A field to search in, with a button that empties it.

```tsx live
import { signal } from '@brishstack/js';
import { SearchInput } from '@brishstack/ui/search-input';
import { Text } from '@brishstack/ui/text';

const teas = ['Assam', 'Darjeeling', 'Jasmine', 'Mint', 'Sencha'];

export default () => {
  const [query, setQuery] = signal('');
  const found = () =>
    teas.filter((tea) => tea.toLowerCase().includes(query().toLowerCase()));

  return (
    <div class="grid w-full max-w-xs gap-3">
      <SearchInput
        aria-label="Search teas"
        onInput={(event) => setQuery(event.currentTarget.value)}
      />
      <Text role="status">{found().join(', ') || 'No tea has that name.'}</Text>
    </div>
  );
};
```

## Only when Enter is pressed

For a search on a server, wait for the form. `type="search"` fields send it with Enter:

```tsx live height=180
import { signal } from '@brishstack/js';
import { SearchInput } from '@brishstack/ui/search-input';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [asked, setAsked] = signal('');

  return (
    <form
      role="search"
      class="grid w-full max-w-xs gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        setAsked(String(new FormData(event.currentTarget).get('q')));
      }}
    >
      <SearchInput
        aria-label="Search the shop"
        name="q"
        placeholder="Search the shop"
      />
      <Text role="status" size="sm" tone="quiet">
        {asked() ? `Looking for “${asked()}”` : 'Press Enter to search'}
      </Text>
    </form>
  );
};
```

## Make it look different

```tsx live
import { SearchInput } from '@brishstack/ui/search-input';

export default () => (
  <SearchInput
    aria-label="Search"
    placeholder="Search"
    class="max-w-xs [--color-edge:transparent] [--color-surface:var(--color-soft)] [--radius-control:0px]"
  />
);
```

## Good to know

- A clear button appears with the text. It also calls `onInput`.
- In another language: `labels={{ clear: 'মুছুন' }}`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `labels` | `{ clear }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-quiet:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-quiet` | quiet text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/search-input/index.tsx).

```sh
npx bsui add search-input
```
