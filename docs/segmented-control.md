# SegmentedControl

```tsx
import { SegmentedControl } from '@brishstack/ui/segmented-control';

<SegmentedControl.Root aria-label="Range" defaultValue="week" onValueChange={setRange}>
  <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
  <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
</SegmentedControl.Root>
```

- One of two to five short choices, and one is always chosen. It is a radio group, and takes the same props.
