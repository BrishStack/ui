# Slider

```tsx
import { Slider } from '@brishstack/ui/slider';

<Slider label="Volume" defaultValue={[40]} />
<Slider label={['Lowest price', 'Highest price']} defaultValue={[220, 680]} max={1000} step={10} />
```

- Values are always a list; two of them make a range. Their number does not change later.
- `label` names each handle.
- `onValueChange` runs while dragging, `onValueCommit` when it ends.
- `orientation="vertical"` stands it up. Its height is a class: `class="h-60"`.
