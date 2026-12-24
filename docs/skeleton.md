# Skeleton

```tsx
import { Skeleton } from '@brishstack/ui/skeleton';

<div aria-busy="true">
  <Skeleton class="h-6 w-1/3" />
  <Skeleton />
</div>
```

- Give it the size of what is coming, so that the page does not jump.
- Screen readers skip it: put `aria-busy` on the area it fills.
