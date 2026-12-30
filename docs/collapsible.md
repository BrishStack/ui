# Collapsible

A button that shows and hides one part of the page, such as details that few people need.

```tsx live
import { Button } from '@brishstack/ui/button';
import { Collapsible } from '@brishstack/ui/collapsible';

export default () => (
  <Collapsible.Root class="max-w-sm">
    <Collapsible.Trigger as={Button}>Delivery notes</Collapsible.Trigger>
    <Collapsible.Content>
      <p class="pt-3">
        Leave it with the neighbour on the left. The bell does not work.
      </p>
    </Collapsible.Content>
  </Collapsible.Root>
);
```

## Other words when it is open

Hold `open`, and the button can say what it will do:

```tsx live height=220
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Collapsible } from '@brishstack/ui/collapsible';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [open, setOpen] = signal(false);

  return (
    <Collapsible.Root open={open()} onOpenChange={setOpen} class="max-w-sm">
      <Text>The lamp is made of recycled glass.</Text>
      <Collapsible.Content>
        <Text class="pt-2">
          It is 40 cm high and weighs 2 kg. The bulb is in the box.
        </Text>
      </Collapsible.Content>
      <Collapsible.Trigger as={Button} variant="ghost" size="sm" class="mt-2">
        {open() ? 'Show less' : 'Show more'}
      </Collapsible.Trigger>
    </Collapsible.Root>
  );
};
```

## An arrow that turns

`group-data-[state=open]:` on the icon counts while the button with `group` is open:

```tsx live height=200
import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { Button } from '@brishstack/ui/button';
import { Checkbox } from '@brishstack/ui/checkbox';
import { Collapsible } from '@brishstack/ui/collapsible';

export default () => (
  <Collapsible.Root class="max-w-sm">
    <Collapsible.Trigger as={Button} class="group w-full justify-between">
      Filters{' '}
      <ChevronDownIcon class="transition group-data-[state=open]:rotate-180" />
    </Collapsible.Trigger>
    <Collapsible.Content>
      <div class="grid gap-3 pt-3">
        <Checkbox>In stock</Checkbox>
        <Checkbox>On sale</Checkbox>
      </div>
    </Collapsible.Content>
  </Collapsible.Root>
);
```

## Good to know

- Put padding on an element inside `Content`: its own height is animated.
- For several in a row, use an [Accordion](accordion.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Collapsible.Root` | Holds all the others, and the state. |
| `Collapsible.Trigger` | The button that shows and hides. |
| `Collapsible.Content` | What it shows and hides. |

## Props

### Collapsible.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `false` | Whether it is open at the start. |
| `onOpenChange` | `(open: boolean) => void` |  | Runs with `true` when it opens and `false` when it closes. |
| `disabled` | `boolean` | `false` | Cannot be used, and is not sent with a form. |
| `open` | `boolean` |  | Whether it is open, when you hold that yourself. Use it with `onOpenChange`. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space | shows or hides |

## Change its look

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=closed]:` | it closes |
| `data-[state=open]:` | it is open |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/collapsible/index.tsx).

```sh
npx bsui add collapsible
```
