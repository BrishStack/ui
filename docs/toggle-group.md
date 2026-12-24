# ToggleGroup

```tsx
import { ToggleGroup } from '@brishstack/ui/toggle-group';

<ToggleGroup.Root type="multiple" aria-label="Style">
  <ToggleGroup.Item value="bold" aria-label="Bold"><BoldIcon /></ToggleGroup.Item>
  <ToggleGroup.Item value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroup.Item>
</ToggleGroup.Root>
```

- With `type="single"`, pressing the chosen one again leaves nothing chosen. Where one must always be chosen, use a [SegmentedControl](segmented-control.md).
