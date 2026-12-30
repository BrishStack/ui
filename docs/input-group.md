# InputGroup

A text field with something before or after the text, such as a currency, a unit or an icon.

```tsx live
import { InputGroup } from '@brishstack/ui/input-group';

export default () => (
  <InputGroup.Root class="max-w-xs">
    <InputGroup.Addon>৳</InputGroup.Addon>
    <InputGroup.Input aria-label="Price in taka" inputmode="decimal" value="1250" />
    <InputGroup.Addon>BDT</InputGroup.Addon>
  </InputGroup.Root>
);
```

## With an icon or a button

```tsx live height=200
import { MailIcon } from '@brishstack/icons/jsx';
import { Button } from '@brishstack/ui/button';
import { InputGroup } from '@brishstack/ui/input-group';

export default () => (
  <div class="grid w-full max-w-xs gap-3">
    <InputGroup.Root>
      <InputGroup.Addon>
        <MailIcon class="size-4.5" />
      </InputGroup.Addon>
      <InputGroup.Input
        aria-label="Email"
        type="email"
        placeholder="you@example.com"
      />
    </InputGroup.Root>
    <InputGroup.Root>
      <InputGroup.Input aria-label="Coupon" placeholder="Coupon" />
      <InputGroup.Addon>
        <Button size="sm" variant="ghost">
          Use
        </Button>
      </InputGroup.Addon>
    </InputGroup.Root>
  </div>
);
```

## With a label

Give the input an `id`, and point the [Label](label.md) at it:

```tsx live height=170
import { InputGroup } from '@brishstack/ui/input-group';
import { Label } from '@brishstack/ui/label';

export default () => (
  <div class="grid w-full max-w-xs gap-1.5">
    <Label for="site">Your address on the web</Label>
    <InputGroup.Root>
      <InputGroup.Addon>https://</InputGroup.Addon>
      <InputGroup.Input id="site" placeholder="example.com" />
    </InputGroup.Root>
  </div>
);
```

## Make it look different

```tsx live height=150
import { InputGroup } from '@brishstack/ui/input-group';

export default () => (
  <InputGroup.Root class="max-w-xs border-transparent bg-soft [--radius-control:0px]">
    <InputGroup.Input aria-label="Distance in kilometres" inputmode="decimal" />
    <InputGroup.Addon class="font-semibold text-ink">km</InputGroup.Addon>
  </InputGroup.Root>
);
```

## Good to know

- A press anywhere in the group puts the cursor in the input.
- Screen readers do not connect the unit to the input, so say it in the label.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `InputGroup.Root` | The box around the field and what stands next to it. |
| `InputGroup.Input` | The field. |
| `InputGroup.Addon` | What stands before or after it: a word, an icon or a button. |

## Props

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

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

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/input-group/index.tsx).

```sh
npx bsui add input-group
```
