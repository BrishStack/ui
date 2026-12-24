# PinInput

```tsx
import { PinInput } from '@brishstack/ui/pin-input';

<PinInput aria-label="Code from the message" onComplete={verify} />
<FormField as={PinInput} label="Code" length={4} error={error()} />
```

| Prop | Values | Default |
| --- | --- | --- |
| `length` | how many boxes | 6 |
| `onComplete` | runs with the code when every box is filled |  |

- A pasted code fills all boxes, and phones offer the code from the message.
- `type="alphanumeric"` allows letters, and `mask` hides what is typed.
- In another language: `labels={{ digit: (n) => `সংখ্যা ${n}` }}`.
- With `name` and `required`, a form is not sent while it is empty.
