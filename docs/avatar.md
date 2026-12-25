# Avatar

A small round picture of a person, or their initials when there is no picture.

```tsx live
import { Avatar } from '@brishstack/ui/avatar';

export default () => (
  <>
    <Avatar name="Nadia Rahman" status="Online" />
    <Avatar name="Tomás Vega" tone="info" />
    <Avatar name="5 more">+5</Avatar>
    <Avatar size="lg" />
  </>
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `name` | whose it is |  |
| `src` | the picture |  |
| `status` | words for the dot, such as `Online` |  |
| `size` | `sm`, `md`, `lg` | `md` |
| `tone` | `neutral`, `success`, `warning`, `danger`, `info` | `neutral` |

## Good to know

- The initials show until the picture has loaded, and stay if it does not.
- Without a `name` it shows a person and is hidden from screen readers: right when the name is written beside it.
- Children take the place of the initials.
