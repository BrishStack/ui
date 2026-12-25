# Progress

A bar that shows how far something is, such as an upload.

```tsx live
import { Progress } from '@brishstack/ui/progress';

export default () => (
  <div class="grid w-full max-w-sm gap-6">
    <Progress
      label="Uploading photos"
      value={6}
      max={10}
      getValueLabel={(value, max) => `${value} of ${max}`}
    />
    <Progress label="Saving" />
  </div>
);
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `label` | what is under way |  |
| `value` | how far it is |  |
| `max` | what `value` ends at | 100 |
| `getValueLabel` | how far it is, in words | a percentage |

## Good to know

- Leave out `value` while you do not know how long it takes.
- Without a `label`, set `aria-label`.
- For a short wait with no known end, a [Spinner](spinner.md) takes less room.
