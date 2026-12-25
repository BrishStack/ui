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

## Good to know

- A clear button appears with the text. It also calls `onInput`.
- In another language: `labels={{ clear: 'মুছুন' }}`.
