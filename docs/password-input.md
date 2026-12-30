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

## To sign in

`autocomplete="current-password"` lets a password manager fill it in:

```tsx live height=310
import { Button } from '@brishstack/ui/button';
import { Form } from '@brishstack/ui/form';
import { FormField } from '@brishstack/ui/form-field';
import { PasswordInput } from '@brishstack/ui/password-input';

export default () => (
  <Form.Root class="max-w-xs" onSubmit={(event) => event.preventDefault()}>
    <FormField
      label="Email"
      type="email"
      name="email"
      autocomplete="username"
      required
    />
    <FormField
      as={PasswordInput}
      label="Password"
      name="password"
      autocomplete="current-password"
      required
    />
    <Form.Actions>
      <Button type="submit" variant="primary">
        Sign in
      </Button>
    </Form.Actions>
  </Form.Root>
);
```

## Make it look different

```tsx live
import { PasswordInput } from '@brishstack/ui/password-input';

export default () => (
  <PasswordInput
    aria-label="Password"
    class="max-w-xs [--color-edge:transparent] [--color-surface:var(--color-soft)] [--radius-control:0px]"
  />
);
```

## Good to know

- The button shows what was typed, and hides it again.
- For a new password, set `autocomplete="new-password"`, so that password managers offer one.
- `strength` is `{ score, text }`, with a score from 0 to 4 from your own check. The component does not judge passwords.
- In another language: `labels={{ show: '…', hide: '…' }}`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `labels` | `{ show, hide }` |  | The words that it says itself, for another language. |
| `strength` | `{ score, text }` |  | How strong your own check says it is, 0 to 4, in words too. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space | on the eye: shows or hides the password |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-danger-text:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-danger-text` | red text |
| `--color-line` | thin lines |
| `--color-quiet` | quiet text |
| `--color-success-text` | green text |
| `--color-warning-text` | orange text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/password-input/index.tsx).

```sh
npx bsui add password-input
```
