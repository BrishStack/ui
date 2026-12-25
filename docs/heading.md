# Heading

The title of a page or of a part of it, whose size does not depend on its level.

```tsx live
import { Heading } from '@brishstack/ui/heading';

export default () => (
  <div class="grid gap-3">
    <Heading>Your order</Heading>
    <Heading level={3}>Delivery</Heading>
    <Heading level={3} size="sm">
      Payment
    </Heading>
  </div>
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `level` | 1 to 6 | 2 |
| `size` | `sm`, `md`, `lg`, `xl` | by level |

## Good to know

- `level` is the place in the page's outline. Do not skip one for its size: set `size` instead.
