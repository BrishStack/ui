# Text

```tsx
import { Text } from '@brishstack/ui/text';

<Text tone="quiet" size="sm">Prices include VAT.</Text>
```

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |
| `tone` | `ink`, `quiet`, `primary`, `success`, `warning`, `danger`, `info` | `ink` |

- A paragraph. Use `as="span"` for words inside one.
- Lines stay short enough to read. `class="max-w-none"` lets them run on.
