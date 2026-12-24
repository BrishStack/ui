# SplitButton

```tsx
import { SplitButton } from '@brishstack/ui/split-button';

<SplitButton.Root variant="primary">
  <SplitButton.Action onClick={publish}>Publish</SplitButton.Action>
  <SplitButton.Trigger label="More ways to publish" />
  <SplitButton.Content>
    <SplitButton.Item onSelect={schedule}>Schedule for later</SplitButton.Item>
    <SplitButton.Item onSelect={saveDraft}>Save as draft</SplitButton.Item>
  </SplitButton.Content>
</SplitButton.Root>
```

- `variant` and `size` on `Root` are for both halves, as in [Button](button.md).
- `label` names the arrow, so say what is behind it.
- The menu holds variations of the main action. For unrelated actions, use a [DropdownMenu](dropdown-menu.md), whose other parts also work here.
