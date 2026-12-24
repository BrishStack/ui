# Field

```tsx
import { Field } from '@brishstack/ui/field';

<Field.Root invalid={!valid()}>
  <Field.Label>Note</Field.Label>
  <Field.Control as={Textarea} />
  <Field.Description>For the driver.</Field.Description>
  <Field.Error>Use at most 200 letters.</Field.Error>
</Field.Root>
```

- The parts find each other: the label names the control, and the description and error are read with it.
- `Error` is there only while `invalid` is set.
- `Control` is an [Input](input.md). `as` takes any control that passes its props on.
- When you do not need another order, [FormField](form-field.md) is shorter.
