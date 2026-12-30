# RadioGroup

A few choices, all in view, of which people pick one.

```tsx live
import { RadioGroup } from '@brishstack/ui/radio-group';

export default () => (
  <RadioGroup.Root
    aria-label="Delivery"
    defaultValue="home"
    name="delivery"
    class="max-w-xs"
  >
    <RadioGroup.Item value="home" description="2 to 3 days">
      Home delivery
    </RadioGroup.Item>
    <RadioGroup.Item value="shop" description="Ready today">
      Pick up
    </RadioGroup.Item>
  </RadioGroup.Root>
);
```

## Hold the choice yourself

```tsx live height=210
import { signal } from '@brishstack/js';
import { RadioGroup } from '@brishstack/ui/radio-group';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [pay, setPay] = signal('card');

  return (
    <div class="grid w-full max-w-xs gap-3">
      <RadioGroup.Root aria-label="Payment" value={pay()} onValueChange={setPay}>
        <RadioGroup.Item value="card">Card</RadioGroup.Item>
        <RadioGroup.Item value="cash">Cash</RadioGroup.Item>
      </RadioGroup.Root>
      <Text role="status" size="sm" tone="quiet">
        {pay() === 'cash'
          ? 'Have the right amount ready.'
          : 'You pay on the next page.'}
      </Text>
    </div>
  );
};
```

## Without borders, or beside each other

```tsx live height=210
import { RadioGroup } from '@brishstack/ui/radio-group';

export default () => (
  <div class="grid w-full max-w-md gap-6">
    <RadioGroup.Root aria-label="How often" defaultValue="week" class="gap-2">
      <RadioGroup.Item plain value="day">
        Every day
      </RadioGroup.Item>
      <RadioGroup.Item plain value="week">
        Every week
      </RadioGroup.Item>
    </RadioGroup.Root>
    <RadioGroup.Root aria-label="Size" orientation="horizontal" defaultValue="m">
      <RadioGroup.Item value="s">S</RadioGroup.Item>
      <RadioGroup.Item value="m">M</RadioGroup.Item>
      <RadioGroup.Item value="l">L</RadioGroup.Item>
    </RadioGroup.Root>
  </div>
);
```

## Make it look different

```tsx live height=190
import { RadioGroup } from '@brishstack/ui/radio-group';

export default () => (
  <RadioGroup.Root
    aria-label="Plan"
    defaultValue="free"
    class="max-w-xs [--color-on-primary:white] [--color-primary:#0f766e]"
  >
    <RadioGroup.Item value="free" class="rounded-none" description="For one person">
      Free
    </RadioGroup.Item>
    <RadioGroup.Item value="team" class="rounded-none" description="For up to ten">
      Team
    </RadioGroup.Item>
  </RadioGroup.Root>
);
```

## Good to know

- Name the group with `aria-label` or `aria-labelledby`.
- `plain` on an item leaves out its border, for a long list of short choices.
- For more than about seven choices, use a [Select](select.md).
- To hold the choice yourself, give `value` and `onValueChange`. Otherwise `defaultValue` says where it starts.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `RadioGroup.Root` | Holds all the others, and the state. |
| `RadioGroup.Item` | One choice, with its label. |

## Props

### RadioGroup.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | Runs with the new value. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `required` | `boolean` | `false` | The form is not sent while it is empty. |
| `orientation` | `'horizontal'`, `'vertical'` | `'vertical'` | Under each other, or beside each other. |
| `loop` | `boolean` | `true` | The arrow keys go from the last to the first. |
| `value` | `string` |  | The value, when you hold it yourself. Use it with `onValueChange`. |
| `name` | `string` |  | Its name in a form. Give one, and it is sent. |

### RadioGroup.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | needed | What the group gets, and what a form sends, when it is chosen. |
| `description` | text or elements |  | A quiet line under the choice. |
| `plain` | `boolean` |  | Without the border: for a long list of short choices. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| arrows | moves and chooses, wrapping |
| Home, End | first or last |
| Tab | moves on; the set is one stop |

Left and Right swap in right-to-left.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[orientation=horizontal]:` | it lies |
| `data-[state=checked]:` | it is chosen |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/radio-group/index.tsx).

```sh
npx bsui add radio-group
```
