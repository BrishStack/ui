# Label

The name of a control, which also takes people to it when they press it.

```tsx live
import { Input } from '@brishstack/ui/input';
import { Label } from '@brishstack/ui/label';

export default () => (
  <div class="grid w-full max-w-xs gap-1.5">
    <Label for="phone" hint="optional">
      Phone
    </Label>
    <Input id="phone" type="tel" />
  </div>
);
```

## For a group of controls

A label belongs to one control. For a group of them, name the group:

```tsx live height=170
import { Checkbox } from '@brishstack/ui/checkbox';

export default () => (
  <div class="grid gap-2">
    <span id="days" class="text-sm font-semibold">
      Days
    </span>
    <div role="group" aria-labelledby="days" class="flex gap-4">
      <Checkbox>Monday</Checkbox>
      <Checkbox>Tuesday</Checkbox>
    </div>
  </div>
);
```

## Make it look different

```tsx live height=170
import { Input } from '@brishstack/ui/input';
import { Label } from '@brishstack/ui/label';

export default () => (
  <div class="grid w-full max-w-xs gap-1.5">
    <Label for="town" class="text-xs tracking-wide text-quiet uppercase">
      Town
    </Label>
    <Input id="town" />
  </div>
);
```

[FormField](form-field.md) joins a label, help and an error to a control for you.

## Good to know

- `hint` is a quiet word after the name.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `hint` | text or elements |  | A quiet word after the name, such as `optional`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-ink:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-quiet` | quiet text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/label/index.tsx).

```sh
npx bsui add label
```
