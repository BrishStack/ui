# Spinner

A line that runs around a drop, for a short wait when nobody knows how long it takes.

```tsx live
import { Spinner } from '@brishstack/ui/spinner';

export default () => (
  <>
    <Spinner size="lg" />
    <Spinner />
    <p class="flex items-center gap-2 text-sm">
      <Spinner label="" size="sm" /> Saving
    </p>
  </>
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |
| `label` | text | `Loading` |

## Good to know

- `label` is what screen readers say, `Loading` unless you change it. Leave it empty when the text beside it says the same.
- With reduced motion, the line runs slowly.
- In a button, use its `loading` instead.
