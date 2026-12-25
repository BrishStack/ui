# ButtonGroup

Two or more buttons for the same thing, joined into one shape.

```tsx live
import { Button } from '@brishstack/ui/button';
import { ButtonGroup } from '@brishstack/ui/button-group';

export default () => (
  <ButtonGroup aria-label="Order">
    <Button>Copy</Button>
    <Button>Move</Button>
    <Button>Archive</Button>
  </ButtonGroup>
);
```

## Good to know

- For actions that belong together. To choose one of several, use a [SegmentedControl](segmented-control.md).
