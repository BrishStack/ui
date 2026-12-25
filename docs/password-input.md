# PasswordInput

A field for a password, with a button that shows what was typed.

```tsx live
import { signal } from '@brishstack/js';
import { FormField } from '@brishstack/ui/form-field';
import { PasswordInput } from '@brishstack/ui/password-input';

const short = { score: 1, text: 'Too short. Use at least 8 letters.' } as const;
const good = { score: 3, text: 'Good. Longer is stronger.' } as const;

export default () => {
  const [password, setPassword] = signal('');

  return (
    <FormField
      as={PasswordInput}
      label="New password"
      autocomplete="new-password"
      onInput={(event) => setPassword(event.currentTarget.value)}
      strength={password().length < 8 ? short : good}
      class="max-w-xs"
    />
  );
};
```

## Good to know

- The button shows what was typed, and hides it again.
- For a new password, set `autocomplete="new-password"`, so that password managers offer one.
- `strength` is `{ score, text }`, with a score from 0 to 4 from your own check. The component does not judge passwords.
- In another language: `labels={{ show: '…', hide: '…' }}`.
