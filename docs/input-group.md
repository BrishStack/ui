# InputGroup

A text field with something before or after the text, such as a currency, a unit or an icon.

```tsx live
import { InputGroup } from '@brishstack/ui/input-group';

export default () => (
  <InputGroup.Root class="max-w-xs">
    <InputGroup.Addon>৳</InputGroup.Addon>
    <InputGroup.Input aria-label="Price in taka" inputmode="decimal" value="1250" />
    <InputGroup.Addon>BDT</InputGroup.Addon>
  </InputGroup.Root>
);
```

## Good to know

- A press anywhere in the group puts the cursor in the input.
- Screen readers do not connect the unit to the input, so say it in the label.
