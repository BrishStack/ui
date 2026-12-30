# Button

Makes something happen on this page, such as saving or sending. What leads to another page is a [Link](link.md).

```tsx live
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

export default () => {
  const [saving, setSaving] = signal(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };

  return (
    <>
      <Button variant="primary" loading={saving()} onClick={save}>
        Save changes
      </Button>
      <Button>Print</Button>
      <Button variant="soft">Copy</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete order</Button>
    </>
  );
};
```

## Looks

`variant` says how much a button stands out: `primary` for the main action, `outline` for most, `soft` and `ghost` for what is less important, `danger` for what destroys something. The first example shows all five.

## Sizes

```tsx live
import { Button } from '@brishstack/ui/button';

export default () => (
  <>
    <Button size="sm">Small</Button>
    <Button>Medium</Button>
    <Button size="lg">Large</Button>
  </>
);
```

## With an icon

Put it before or after the words. It gets the right size and space by itself:

```tsx live
import { ArrowRightIcon, PlusIcon } from '@brishstack/icons/jsx';
import { Button } from '@brishstack/ui/button';

export default () => (
  <>
    <Button variant="primary">
      <PlusIcon /> New order
    </Button>
    <Button>
      Next <ArrowRightIcon />
    </Button>
  </>
);
```

## A link that looks like a button

```tsx live
import { Button } from '@brishstack/ui/button';

export default () => (
  <Button as="a" href="#shop" variant="primary">
    Go to the shop
  </Button>
);
```

## In a form

A button sends the form only when you write `type="submit"`:

```tsx live height=200
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Input } from '@brishstack/ui/input';

export default () => {
  const [sent, setSent] = signal(false);

  return (
    <form
      class="flex flex-wrap items-center gap-2.5"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <Input
        aria-label="Email"
        type="email"
        required
        placeholder="you@example.com"
        class="w-60"
      />
      <Button type="submit" variant="primary" disabled={sent()}>
        {sent() ? 'Sent' : 'Sign up'}
      </Button>
    </form>
  );
};
```

## Make it look different

Your classes win over its own. With values of the theme you change several things at once:

```tsx live
import { Button } from '@brishstack/ui/button';

export default () => (
  <>
    <Button class="rounded-full px-6">Round</Button>
    <Button class="w-full max-w-60 justify-start">Wide, text at the start</Button>
    <Button
      variant="primary"
      class="[--btn-primary-hover:#115e59] [--color-on-primary:white] [--color-primary:#0f766e]"
    >
      Another colour
    </Button>
  </>
);
```

Do you want this in many places? Make a component of it, and use that one everywhere:

```tsx
import type { Renderable } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';

export const PillButton = (props: {
  children: Renderable;
  onClick?: () => void;
}) => (
  <Button variant="primary" class="rounded-full px-6" onClick={props.onClick}>
    {props.children}
  </Button>
);
```

## Good to know

- `type` is `button`, so a button in a form submits only when you write `type="submit"`.
- `loading` shows a spinner in place of the text, and ignores presses, submitting included. The button keeps its size, its name and the focus, and screen readers hear that it is busy.
- Use one `primary` button in a view, for the main action. Name `danger` buttons after what they do: "Delete account", not "OK".
- `<Button as="a" href="/shop">` is a link that looks like a button.
- For a button with only an icon, use an [IconButton](icon-button.md).

`buttonClass({ variant, size, class })` returns the classes, for markup that is not a component.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'danger'`, `'ghost'`, `'outline'`, `'primary'`, `'soft'` | `'outline'` | How much it stands out. |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How large it is. |
| `loading` | `boolean` |  | Work is under way: a spinner takes the place of the text. Ignores presses, and stays focusable. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space | presses it |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--btn-danger-hover` | the red button under the pointer |
| `--btn-primary-hover` | the main button under the pointer |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-on-danger` | text on red |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--ui-control` | the height of a control |
| `--ui-control-lg` | the height of a large one |
| `--ui-control-sm` | the height of a small one |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-busy:` | work is under way |
| `aria-disabled:` | it cannot be used |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/button/index.tsx).

```sh
npx bsui add button
```
