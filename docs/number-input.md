# NumberInput

```tsx
import { NumberInput } from '@brishstack/ui/number-input';

<NumberInput aria-label="Packs" defaultValue={1} min={1} max={20} onValueChange={setPacks} />
<FormField as={NumberInput} label="Weight" step={0.5} name="weight" />
```

- The value is a number, or `null` while the field is empty.
- The arrow keys step; Page Up and Page Down step ten times.
- Digits and separators follow `locale`. A form gets the plain number.
- `class` is for the box; other props go to the input.
- In another language: `labels={{ decrease: 'কমান', increase: 'বাড়ান' }}`.
- Not for phone numbers or codes: use an [Input](input.md) with `inputmode="numeric"`.
