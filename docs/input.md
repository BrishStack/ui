# Input

```tsx
import { Input } from '@brishstack/ui/input';

<Input aria-label="Name" placeholder="Your name" />
```

- It takes everything an `<input>` takes. Mark an error with `aria-invalid="true"`, or let [FormField](form-field.md) do it.
- A placeholder disappears while typing, so it does not replace a label.
