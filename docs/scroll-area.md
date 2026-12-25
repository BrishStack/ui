# ScrollArea

A box with its own scrolling, for a long list or text in a small place.

```tsx live
import { For } from '@brishstack/js';
import { ScrollArea } from '@brishstack/ui/scroll-area';

const regions = [
  'Assam',
  'Darjeeling',
  'Nilgiri',
  'Sylhet',
  'Uva',
  'Yunnan',
  'Uji',
  'Alishan',
];

export default () => (
  <ScrollArea aria-label="Regions" class="h-36 w-full max-w-xs p-3">
    <For each={regions}>{(region) => <p class="py-1">{region}</p>}</For>
  </ScrollArea>
);
```

## Good to know

- Give it a height, and a name with `aria-label`: it can be scrolled by keyboard, so people reach it with Tab.
- The scrollbar is the device's own, made thin.
