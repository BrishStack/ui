# VirtualList

A list of thousands of rows that stays fast, because only the rows in view are on the page.

```tsx live height=272
import { VirtualList } from '@brishstack/ui/virtual-list';

const customers = Array.from(
  { length: 10_000 },
  (_, index) => `Customer ${index + 1}`,
);

export default () => (
  <VirtualList
    aria-label="Customers"
    count={customers.length}
    height={220}
    class="max-w-sm"
  >
    {(index) => customers[index]}
  </VirtualList>
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `count` | how many rows there are | required |
| `height` | of the list, in pixels | 320 |
| `itemSize` | of a row in pixels, or a function of its index | 44 |

## Good to know

- For thousands of rows. Below a few hundred, use a [List](list.md): it is simpler, and the browser's own search finds every row.
- Rows need a known height; they are not measured.
