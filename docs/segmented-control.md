# SegmentedControl

Two to five short choices in one bar, such as Day, Week and Month.

```tsx live
import { SegmentedControl } from '@brishstack/ui/segmented-control';

export default () => (
  <SegmentedControl.Root aria-label="Range" defaultValue="week">
    <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
    <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
    <SegmentedControl.Item value="month">Month</SegmentedControl.Item>
  </SegmentedControl.Root>
);
```

## Good to know

- One of two to five short choices, and one is always chosen. It is a [RadioGroup](radio-group.md) in another shape, and takes the same props.
- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
