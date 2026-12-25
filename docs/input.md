# Input

A field for one line of text, such as a name. For several lines, use a [Textarea](textarea.md).

```tsx live
import { Input } from '@brishstack/ui/input';

export default () => (
  <Input aria-label="Name" placeholder="Your name" class="max-w-xs" />
);
```

## Good to know

- It takes everything an `<input>` takes. Mark an error with `aria-invalid="true"`, or let [FormField](form-field.md) do it.
- A placeholder disappears while typing, so it does not replace a label.
