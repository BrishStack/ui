# PinInput

A box for each digit of a short code, such as one that was sent to a phone.

```tsx live
import { signal } from '@brishstack/js';
import { FormField } from '@brishstack/ui/form-field';
import { PinInput } from '@brishstack/ui/pin-input';

export default () => {
  const [code, setCode] = signal('');

  return (
    <FormField
      as={PinInput}
      label="Code"
      description={code() ? `Checking ${code()}` : 'We sent it to your phone.'}
      onComplete={setCode}
      class="w-auto"
    />
  );
};
```

## Props

| Prop | Values | Default |
| --- | --- | --- |
| `length` | how many boxes | 6 |
| `onComplete` | runs with the code when every box is filled |  |

## Good to know

- A pasted code fills all boxes, and phones offer the code from the message.
- `type="alphanumeric"` allows letters, and `mask` hides what is typed.
- In another language: `` labels={{ digit: (n) => `সংখ্যা ${n}` }} ``.
- With `name` and `required`, a form is not sent while it is empty.
