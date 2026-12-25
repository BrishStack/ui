# Separator

A thin line between groups of things.

```tsx live
import { Separator } from '@brishstack/ui/separator';

export default () => (
  <div class="grid w-full max-w-xs gap-3 text-sm">
    <p>Assam, 100 g</p>
    <Separator />
    <div class="flex gap-3">
      <span>Copy</span>
      <Separator orientation="vertical" />
      <span>Move</span>
    </div>
  </div>
);
```

## Good to know

- A vertical one needs a parent in a row, such as `class="flex"`.
- `decorative` hides it from screen readers.
