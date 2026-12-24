# ColorPicker

```tsx
import { ColorPicker } from '@brishstack/ui/color-picker';

<ColorPicker defaultValue="#0e7c86" name="colour" onValueChange={setColour} />
```

- The value is `#rrggbb`. There is no transparency.
- The button that picks from the screen is there only in browsers that can do that: Chrome and Edge, not Firefox or Safari.
- To open it from a button, put it in a [Popover](popover.md).
- In another language: `labels={{ area: '…', hue: '…', input: '…', screen: '…' }}`.
