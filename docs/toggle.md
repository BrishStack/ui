# Toggle

A button that stays pressed until it is pressed again, for a tool such as bold.

```tsx live
import { BoldIcon, PinIcon } from '@brishstack/icons/jsx';
import { Toggle } from '@brishstack/ui/toggle';

export default () => (
  <>
    <Toggle aria-label="Bold" defaultPressed>
      <BoldIcon />
    </Toggle>
    <Toggle>
      <PinIcon /> Keep on top
    </Toggle>
  </>
);
```

## Good to know

- Keep its name the same when it is pressed: screen readers say that it is.
- `size` is `sm`, `md` or `lg`.
- To hold its state yourself, give `pressed` and `onPressedChange`.
- For a setting, use a [Switch](switch.md).
