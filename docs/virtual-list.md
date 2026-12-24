# VirtualList

```tsx
import { VirtualList } from '@brishstack/ui/virtual-list';

<VirtualList aria-label="Customers" count={customers.length} height={400}>
  {(index) => customers[index]?.name}
</VirtualList>
```

| Prop | Values | Default |
| --- | --- | --- |
| `count` | how many rows there are | required |
| `height` | of the list, in pixels | 320 |
| `itemSize` | of a row in pixels, or a function of its index | 44 |

- For thousands of rows. Below a few hundred, use a [List](list.md): it is simpler, and the browser's own search finds every row.
- Rows need a known height; they are not measured.
