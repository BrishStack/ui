# Field

The label, help and error around a control, as parts that you put in your own order.

```tsx live
import { signal } from '@brishstack/js';
import { Field } from '@brishstack/ui/field';
import { Textarea } from '@brishstack/ui/textarea';

export default () => {
  const [note, setNote] = signal('Ring twice, please.');

  return (
    <Field.Root invalid={note().length > 40} class="max-w-sm">
      <Field.Label>Note</Field.Label>
      <Field.Description>For the driver, in at most 40 letters.</Field.Description>
      <Field.Control
        as={Textarea}
        value={note()}
        onInput={(event) => setNote(event.currentTarget.value)}
      />
      <Field.Error>That is {note().length - 40} too many.</Field.Error>
    </Field.Root>
  );
};
```

## Good to know

- The parts find each other: the label names the control, and the description and error are read with it.
- `Error` is there only while `invalid` is set.
- `Control` is an [Input](input.md). `as` takes any control that passes its props on.
- When you do not need another order, [FormField](form-field.md) is shorter.
