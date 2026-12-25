# Alert

A message that stays on the page until its cause is gone, such as a payment that failed.

```tsx live height=240
import { Alert } from '@brishstack/ui/alert';

export default () => (
  <>
    <Alert.Root variant="danger">
      <Alert.Title>Payment failed</Alert.Title>
      <Alert.Description>
        Your card was not charged. Try another card.
      </Alert.Description>
    </Alert.Root>
    <Alert.Root>
      <Alert.Title>We are closed on Friday</Alert.Title>
      <Alert.Description>Orders from Thursday leave on Saturday.</Alert.Description>
    </Alert.Root>
  </>
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `info`, `success`, `warning`, `danger` | `info` |
| `icon` | your own icon, or `null` for none | by variant |

## Good to know

- Added to an open page, a `danger` alert is read out at once and the others when it is quiet. For an alert that is there from the start, set `role="none"`.
- Say what happened and what to do next.
