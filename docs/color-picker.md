# ColorPicker

A field for any colour, chosen by eye or typed as a code.

```tsx live height=240
import { ColorPicker } from '@brishstack/ui/color-picker';

export default () => <ColorPicker defaultValue="#0e7c86" name="colour" />;
```

## Good to know

- The value is `#rrggbb`. There is no transparency.
- The button that picks from the screen is there only in browsers that can do that: Chrome and Edge, not Firefox or Safari.
- To hold the colour yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- To open it from a button, put it in a [Popover](popover.md).
- In another language: `labels={{ area: '…', hue: '…', input: '…', screen: '…' }}`.
