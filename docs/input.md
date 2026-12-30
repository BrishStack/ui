# Input

A field for one line of text, such as a name. For several lines, use a [Textarea](textarea.md).

```tsx live
import { Input } from '@brishstack/ui/input';

export default () => (
  <Input aria-label="Name" placeholder="Your name" class="max-w-xs" />
);
```

## Kinds

`type` brings the right keyboard on a phone, and the browser checks the text when a form is sent:

```tsx live height=260
import { Input } from '@brishstack/ui/input';

export default () => (
  <div class="grid w-full max-w-xs gap-3">
    <Input type="email" aria-label="Email" placeholder="you@example.com" />
    <Input type="tel" aria-label="Phone" placeholder="Phone" />
    <Input inputmode="numeric" aria-label="Postcode" placeholder="Postcode" />
  </div>
);
```

## States

```tsx live height=250
import { Input } from '@brishstack/ui/input';

export default () => (
  <div class="grid w-full max-w-xs gap-3">
    <Input aria-label="Wrong" aria-invalid="true" value="not an address" />
    <Input aria-label="Disabled" disabled value="Cannot be used" />
    <Input aria-label="To read" readonly value="Can be read and copied" />
  </div>
);
```

## Hold the text yourself

```tsx live height=170
import { signal } from '@brishstack/js';
import { Input } from '@brishstack/ui/input';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [name, setName] = signal('Ana');

  return (
    <div class="grid w-full max-w-xs gap-2">
      <Input
        aria-label="Name"
        value={name()}
        onInput={(event) => setName(event.currentTarget.value)}
      />
      <Text role="status">Hello {name() || 'you'}!</Text>
    </div>
  );
};
```

## Make it look different

```tsx live height=230
import { Input } from '@brishstack/ui/input';

export default () => (
  <div class="grid w-full max-w-xs gap-3">
    <Input aria-label="Round" placeholder="Round" class="rounded-full px-5" />
    <Input
      aria-label="Filled"
      placeholder="Filled"
      class="border-transparent bg-soft"
    />
    <Input
      aria-label="Line"
      placeholder="Only a line"
      class="rounded-none border-0 border-b-2 border-primary px-0"
    />
  </div>
);
```

## Good to know

- It takes everything an `<input>` takes. Mark an error with `aria-invalid="true"`, or let [FormField](form-field.md) do it.
- A placeholder disappears while typing, so it does not replace a label.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--ui-control` | the height of a control |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-invalid:` | the value is wrong |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/input/index.tsx).

```sh
npx bsui add input
```
