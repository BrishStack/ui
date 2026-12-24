# Progress

```tsx
import { Progress } from '@brishstack/ui/progress';

<Progress label="Uploading photos" value={6} max={10} getValueLabel={(value, max) => `${value} of ${max}`} />
<Progress label="Saving" />
```

| Prop | Values | Default |
| --- | --- | --- |
| `label` | what is under way |  |
| `value` | how far it is |  |
| `max` | what `value` ends at | 100 |
| `getValueLabel` | how far it is, in words | a percentage |

- Leave out `value` while you do not know how long it takes.
- Without a `label`, set `aria-label`.
- For a short wait with no known end, a [Spinner](spinner.md) takes less room.
