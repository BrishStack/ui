# Spinner

```tsx
import { Spinner } from '@brishstack/ui/spinner';

<Spinner />
<Spinner label="" size="sm" /> Saving
```

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |
| `label` | text | `Loading` |

- `label` is what screen readers say, `Loading` unless you change it. Leave it empty when the text beside it says the same.
- In a button, use its `loading` instead.
