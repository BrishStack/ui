# Tooltip

```tsx
import { Tooltip } from '@brishstack/ui/tooltip';

<Tooltip.Root>
  <Tooltip.Trigger as={IconButton} label="Copy link"><LinkIcon /></Tooltip.Trigger>
  <Tooltip.Content>Copy link <Kbd>C</Kbd></Tooltip.Content>
</Tooltip.Root>
```

| Prop of `Root` | Values | Default |
| --- | --- | --- |
| `placement` | as in [Popover](popover.md) | `top-start` |
| `openDelay`, `closeDelay` | ms | `700`, `300` |

- Touch screens do not show it. Never put something there that is not said elsewhere: an icon button still needs its `label`.
- Only words: for buttons or links inside, use a [Popover](popover.md).
- `<Tooltip.Provider openDelay={400}>` around a toolbar shares the delays: once one has shown, its neighbours open at once.
