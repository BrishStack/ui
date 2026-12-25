# ToggleGroup

Buttons in one bar that are each on or off, such as bold and italic.

```tsx live
import { BoldIcon, ItalicIcon, UnderlineIcon } from '@brishstack/icons/jsx';
import { ToggleGroup } from '@brishstack/ui/toggle-group';

export default () => (
  <ToggleGroup.Root type="multiple" aria-label="Style" defaultValue={['bold']}>
    <ToggleGroup.Item value="bold" aria-label="Bold">
      <BoldIcon />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="italic" aria-label="Italic">
      <ItalicIcon />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="underline" aria-label="Underline">
      <UnderlineIcon />
    </ToggleGroup.Item>
  </ToggleGroup.Root>
);
```

## Good to know

- With `type="single"`, pressing the chosen one again leaves nothing chosen. Where one must always be chosen, use a [SegmentedControl](segmented-control.md).
