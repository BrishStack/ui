# Alert

```tsx
import { Alert } from '@brishstack/ui/alert';

<Alert.Root variant="danger">
  <Alert.Title>Payment failed</Alert.Title>
  <Alert.Description>Your card was not charged. Try another card.</Alert.Description>
</Alert.Root>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `info`, `success`, `warning`, `danger` | `info` |
| `icon` | your own icon, or `null` for none | by variant |

- Added to an open page, a `danger` alert is read out at once and the others when it is quiet. For an alert that is there from the start, set `role="none"`.
- Say what happened and what to do next.
