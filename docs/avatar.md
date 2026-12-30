# Avatar

A small round picture of a person, or their initials when there is no picture.

```tsx live
import { Avatar } from '@brishstack/ui/avatar';

export default () => (
  <>
    <Avatar name="Nadia Rahman" status="Online" />
    <Avatar name="Tomás Vega" tone="info" />
    <Avatar name="5 more">+5</Avatar>
    <Avatar size="lg" />
  </>
);
```

## Sizes and colours

`tone` is behind the initials. Give each person the same one everywhere:

```tsx live
import { Avatar } from '@brishstack/ui/avatar';

export default () => (
  <>
    <Avatar size="sm" name="Ana Silva" tone="success" />
    <Avatar size="md" name="Ben Okafor" tone="info" />
    <Avatar size="lg" name="Chen Li" tone="warning" />
  </>
);
```

## With a picture

Give `src`, and keep `name`: it is what screen readers say, and what shows when the picture is missing.

```tsx
import { Avatar } from '@brishstack/ui/avatar';

export const Me = () => <Avatar name="Ana Silva" src="/people/ana.jpg" />;
```

## Beside a name

Leave `name` out when the name is written next to it, so that it is not read twice:

```tsx live
import { Avatar } from '@brishstack/ui/avatar';
import { Text } from '@brishstack/ui/text';

export default () => (
  <div class="flex items-center gap-3">
    <Avatar>AS</Avatar>
    <div>
      <p class="text-sm font-semibold">Ana Silva</p>
      <Text size="sm" tone="quiet">
        Design
      </Text>
    </div>
  </div>
);
```

## Make it look different

```tsx live
import { Avatar } from '@brishstack/ui/avatar';

export default () => (
  <>
    <Avatar name="Ana Silva" class="rounded-control" />
    <Avatar name="Ben Okafor" class="size-16 text-xl" />
    <Avatar name="Chen Li" class="bg-primary text-on-primary" />
  </>
);
```

## Good to know

- The initials show until the picture has loaded, and stay if it does not.
- Without a `name` it shows a person and is hidden from screen readers: right when the name is written beside it.
- Children take the place of the initials.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How large it is. |
| `tone` | `'danger'`, `'info'`, `'neutral'`, `'success'`, `'warning'` | `'neutral'` | The colours behind the initials. |
| `name` | `string` |  | Whose it is, for screen readers and for the initials. Without it, the avatar is decoration. |
| `src` | `string` |  | The address of the picture. |
| `status` | `string` |  | Shows a dot, and says this: `Online`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-canvas:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-canvas` | the page behind it |
| `--color-danger-soft` | light red backgrounds |
| `--color-danger-text` | red text |
| `--color-info-soft` | light blue backgrounds |
| `--color-info-text` | blue text |
| `--color-ink` | text |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-success-soft` | light green backgrounds |
| `--color-success-text` | green text |
| `--color-warning-soft` | light orange backgrounds |
| `--color-warning-text` | orange text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/avatar/index.tsx).

```sh
npx bsui add avatar
```
