# Heading

The title of a page or of a part of it, whose size does not depend on its level.

```tsx live
import { Heading } from '@brishstack/ui/heading';

export default () => (
  <div class="grid gap-3">
    <Heading>Your order</Heading>
    <Heading level={3}>Delivery</Heading>
    <Heading level={3} size="sm">
      Payment
    </Heading>
  </div>
);
```

## All sizes

```tsx live height=240
import { Heading } from '@brishstack/ui/heading';

export default () => (
  <div class="grid gap-3">
    <Heading size="xl">Extra large</Heading>
    <Heading size="lg">Large</Heading>
    <Heading size="md">Medium</Heading>
    <Heading size="sm">Small</Heading>
  </div>
);
```

## With a sentence under it

```tsx live height=180
import { Heading } from '@brishstack/ui/heading';
import { Text } from '@brishstack/ui/text';

export default () => (
  <header class="grid gap-1">
    <Heading level={2}>Settings</Heading>
    <Text tone="quiet">What you change here counts for your whole team.</Text>
  </header>
);
```

To link to a heading, give it an `id`: `<Heading id="billing">` answers to `/settings#billing`.

## Make it look different

```tsx live height=180
import { Heading } from '@brishstack/ui/heading';

export default () => (
  <div class="grid gap-3">
    <Heading class="font-light tracking-tight">Light and tight</Heading>
    <Heading class="border-b border-line pb-2">With a line</Heading>
    <Heading size="sm" class="tracking-widest text-quiet uppercase">
      In capitals
    </Heading>
  </div>
);
```

For another font in every heading, set `headingFont` in [your theme](theming.md).

## Good to know

- `level` is the place in the page's outline. Do not skip one for its size: set `size` instead.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `size` | `'sm'`, `'md'`, `'lg'`, `'xl'` | follows `level` | How large it looks, whatever its level. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | Its place in the page's outline, 1 to 6. It sets the size too, unless you give one. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-ink:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/heading/index.tsx).

```sh
npx bsui add heading
```
