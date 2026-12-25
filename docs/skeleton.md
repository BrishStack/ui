# Skeleton

A quiet shape in the place of something that is still loading.

```tsx live
import { Skeleton } from '@brishstack/ui/skeleton';

export default () => (
  <div aria-busy="true" class="grid w-full max-w-xs gap-3">
    <Skeleton class="h-6 w-1/3" />
    <Skeleton />
    <Skeleton class="w-3/4" />
  </div>
);
```

## Good to know

- Give it the size of what is coming, so that the page does not jump.
- Screen readers skip it: put `aria-busy` on the area it fills.
