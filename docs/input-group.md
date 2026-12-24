# InputGroup

```tsx
import { InputGroup } from '@brishstack/ui/input-group';

<InputGroup.Root>
  <InputGroup.Addon>৳</InputGroup.Addon>
  <InputGroup.Input aria-label="Price in taka" inputmode="decimal" />
  <InputGroup.Addon>BDT</InputGroup.Addon>
</InputGroup.Root>
```

- A press anywhere in the group puts the cursor in the input.
- Screen readers do not connect the unit to the input, so say it in the label.
