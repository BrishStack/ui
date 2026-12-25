# Badge

A word or two about the state of something, such as an order that is paid. It cannot be pressed.

```tsx live
import { Badge } from '@brishstack/ui/badge';

export default () => (
  <>
    <Badge variant="success">Paid</Badge>
    <Badge variant="info">Packed</Badge>
    <Badge variant="warning">Late</Badge>
    <Badge variant="danger">Refused</Badge>
    <Badge>Draft</Badge>
    <Badge variant="outline">Gift</Badge>
    <Badge variant="primary">New</Badge>
  </>
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `neutral`, `primary`, `outline`, `success`, `warning`, `danger`, `info` | `neutral` |

## Good to know

- Write the state in words: colour alone does not reach everyone.
