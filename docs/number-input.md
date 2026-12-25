# NumberInput

A number to type, with a button on each side to step it down or up.

```tsx live
import { FormField } from '@brishstack/ui/form-field';
import { NumberInput } from '@brishstack/ui/number-input';

export default () => (
  <>
    <FormField
      as={NumberInput}
      label="Packs"
      name="packs"
      defaultValue={1}
      min={1}
      max={20}
      class="w-40"
    />
    <FormField
      as={NumberInput}
      label="Weight in kg"
      name="weight"
      defaultValue={0.5}
      step={0.5}
      class="w-40"
    />
  </>
);
```

## Good to know

- The value is a number, or `null` while the field is empty.
- To hold the number yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.
- The arrow keys step; Page Up and Page Down step ten times.
- Digits and separators follow `locale`. A form gets the plain number.
- `class` is for the box; other props go to the input.
- In another language: `labels={{ decrease: 'কমান', increase: 'বাড়ান' }}`.
- Not for phone numbers or codes: use an [Input](input.md) with `inputmode="numeric"`.
