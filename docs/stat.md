# Stat

```tsx
import { Stat } from '@brishstack/ui/stat';

<Stat label="Sales this week" value="৳48,200" change="12% more" trend="up" />
<Stat label="Refunds" value="9" change="3 more" trend="up" tone="danger" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `label` | what is counted | required |
| `value` | the number | required |
| `change` | how it moved |  |
| `trend` | `up`, `down`: the arrow |  |
| `tone` | `success`, `danger`, `neutral`: whether that is good | up is good, down is bad |

- Say the change in words: the arrow and its colour do not reach everyone.
