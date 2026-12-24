# Avatar

```tsx
import { Avatar } from '@brishstack/ui/avatar';

<Avatar name="Nadia Rahman" src="/nadia.jpg" status="Online" />
<Avatar name="5 more">+5</Avatar>
```

| Prop | Values | Default |
| --- | --- | --- |
| `name` | whose it is |  |
| `src` | the picture |  |
| `status` | words for the dot, such as `Online` |  |
| `size` | `sm`, `md`, `lg` | `md` |
| `tone` | `neutral`, `success`, `warning`, `danger`, `info` | `neutral` |

- The initials show until the picture has loaded, and stay if it does not.
- Without a `name` it shows a person and is hidden from screen readers: right when the name is written beside it.
- Children take the place of the initials.
