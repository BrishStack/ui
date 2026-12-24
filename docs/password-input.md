# PasswordInput

```tsx
import { PasswordInput } from '@brishstack/ui/password-input';

<PasswordInput aria-label="Password" />
<FormField as={PasswordInput} label="New password" autocomplete="new-password" strength={strength()} />
```

- The button shows what was typed, and hides it again.
- For a new password, set `autocomplete="new-password"`, so that password managers offer one.
- `strength` is `{ score, text }`, with a score from 0 to 4 from your own check. The component does not judge passwords.
- In another language: `labels={{ show: '…', hide: '…' }}`.
