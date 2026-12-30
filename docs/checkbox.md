# Checkbox

A box to tick: a yes or no in a form, or any number of things in a list.

```tsx live
import { For, signal } from '@brishstack/js';
import { Checkbox } from '@brishstack/ui/checkbox';

const extras = ['Gift wrap', 'A card with your words'];

export default () => {
  const [chosen, setChosen] = signal(['Gift wrap']);
  const all = () => chosen().length === extras.length;

  return (
    <div class="grid gap-3">
      <Checkbox
        checked={all() || (chosen().length > 0 && 'indeterminate')}
        onCheckedChange={(on) => setChosen(on ? extras : [])}
      >
        Make it a gift
      </Checkbox>
      <For each={extras}>
        {(extra) => (
          <Checkbox
            class="ms-7"
            checked={chosen().includes(extra)}
            onCheckedChange={(on) =>
              setChosen(
                on
                  ? [...chosen(), extra]
                  : chosen().filter((other) => other !== extra),
              )
            }
          >
            {extra}
          </Checkbox>
        )}
      </For>
    </div>
  );
};
```

## The states

```tsx live
import { Checkbox } from '@brishstack/ui/checkbox';

export default () => (
  <div class="grid gap-3">
    <Checkbox>Off</Checkbox>
    <Checkbox defaultChecked>On</Checkbox>
    <Checkbox checked="indeterminate">Some of several</Checkbox>
    <Checkbox disabled>Cannot be used</Checkbox>
  </div>
);
```

## In a form

Boxes with the same `name` send one entry each. Read them with `getAll`:

```tsx live height=260
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Checkbox } from '@brishstack/ui/checkbox';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [sent, setSent] = signal('');

  return (
    <form
      class="grid justify-items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(
          new FormData(event.currentTarget).getAll('news').join(', ') || 'nothing',
        );
      }}
    >
      <Checkbox name="news" value="offers" defaultChecked>
        Offers
      </Checkbox>
      <Checkbox name="news" value="events">
        Events
      </Checkbox>
      <Button type="submit" size="sm">
        Save
      </Button>
      <Text role="status" size="sm" tone="quiet">
        Sent: {sent()}
      </Text>
    </form>
  );
};
```

With `required`, the form is not sent until the box is ticked: `<Checkbox name="terms" required>I accept the terms</Checkbox>`.

## Make it look different

`class` is for the whole line, and values of the theme reach the box inside it:

```tsx live
import { Checkbox } from '@brishstack/ui/checkbox';

export default () => (
  <div class="grid w-full max-w-xs gap-3">
    <Checkbox
      defaultChecked
      class="[--color-on-primary:white] [--color-primary:#0f766e]"
    >
      Another colour
    </Checkbox>
    <Checkbox defaultChecked class="rounded-control border border-line p-3">
      In a box
    </Checkbox>
  </div>
);
```

## Good to know

- The children are its label. Without them, name it with `aria-label`.
- Give it a `name` to take part in a form.
- `class` is for the outside.
- For something that works at once, without a form, use a [Switch](switch.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` |  | Give a name to take part in a form. |
| `value` | `string` | `'on'` | What a form sends when it is checked. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `defaultChecked` | `CheckedState` | `false` | Whether it is on at the start. |
| `onCheckedChange` | `(checked: CheckedState) => void` |  | Runs with the new state. |
| `required` | `boolean` | `false` | The form is not sent while it is empty. |
| `checked` | `CheckedState` |  | `true`, `false`, or `'indeterminate'` for some of several. Use it with `onCheckedChange`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Space | checks or unchecks |
| Enter | nothing, as for a native checkbox |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-danger` | red, for errors |
| `--color-edge` | the border of a control |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-invalid:` | the value is wrong |
| `data-[state=checked]:` | it is chosen |
| `data-[state=indeterminate]:` | some of several are chosen, or nobody knows how far it is |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/checkbox/index.tsx).

```sh
npx bsui add checkbox
```
