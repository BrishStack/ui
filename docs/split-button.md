# SplitButton

A button for the usual action, joined to an arrow that opens other ways to do it.

```tsx live
import { signal } from '@brishstack/js';
import { Badge } from '@brishstack/ui/badge';
import { SplitButton } from '@brishstack/ui/split-button';

export default () => {
  const [state, setState] = signal('Draft');

  return (
    <>
      <Badge role="status">{state()}</Badge>
      <SplitButton.Root variant="primary">
        <SplitButton.Action onClick={() => setState('Published')}>
          Publish
        </SplitButton.Action>
        <SplitButton.Trigger label="More ways to publish" />
        <SplitButton.Content>
          <SplitButton.Item onSelect={() => setState('Scheduled')}>
            Schedule for later
          </SplitButton.Item>
          <SplitButton.Item onSelect={() => setState('Draft')}>
            Save as draft
          </SplitButton.Item>
        </SplitButton.Content>
      </SplitButton.Root>
    </>
  );
};
```

## Good to know

- `variant` and `size` on `Root` are for both halves, as in [Button](button.md).
- `label` names the arrow, so say what is behind it.
- The menu holds variations of the main action. For unrelated actions, use a [DropdownMenu](dropdown-menu.md), whose other parts also work here.
