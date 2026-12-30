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

## Letters, and hidden

```tsx live height=210
import { PinInput } from '@brishstack/ui/pin-input';

export default () => (
  <div class="grid gap-4">
    <PinInput aria-label="Coupon" length={5} type="alphanumeric" />
    <PinInput aria-label="PIN" length={4} mask />
  </div>
);
```

## Hold it yourself

Empty it when the code was wrong:

```tsx live height=190
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { PinInput } from '@brishstack/ui/pin-input';

export default () => {
  const [code, setCode] = signal('12');

  return (
    <div class="grid justify-items-start gap-3">
      <PinInput
        aria-label="Code"
        length={4}
        value={code()}
        onValueChange={setCode}
      />
      <Button size="sm" onClick={() => setCode('')}>
        Start again
      </Button>
    </div>
  );
};
```

## Make it look different

```tsx live
import { PinInput } from '@brishstack/ui/pin-input';

export default () => (
  <PinInput
    aria-label="Code"
    length={4}
    class="gap-4 [--color-surface:var(--color-soft)] [--radius-control:0px] [--radius-corner:0px]"
  />
);
```

## Good to know

- A pasted code fills all boxes, and phones offer the code from the message.
- `type="alphanumeric"` allows letters, and `mask` hides what is typed.
- In another language: `` labels={{ digit: (n) => `সংখ্যা ${n}` }} ``.
- With `name` and `required`, a form is not sent while it is empty.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |
| `onComplete` | `(value: string) => void` |  | When every box is filled. |
| `mask` | `boolean` |  | Show dots. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `value` | `string` |  | The characters typed so far, as one text. Use it with `onValueChange`. |
| `type` | `'alphanumeric'`, `'numeric'` | `'numeric'` | Which characters it takes. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |
| `required` | `boolean` |  | With a name: the form is not sent while it is empty. |
| `length` | `number` | `6` | How many boxes. |
| `labels` | `{ digit }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| a character | fills the box and moves on |
| Backspace | empties the box, or else the one before |
| Left, Right | previous or next box |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/pin-input/index.tsx).

```sh
npx bsui add pin-input
```
