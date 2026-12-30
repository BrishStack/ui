# Separator

A thin line between groups of things.

```tsx live
import { Separator } from '@brishstack/ui/separator';

export default () => (
  <div class="grid w-full max-w-xs gap-3 text-sm">
    <p>Assam, 100 g</p>
    <Separator />
    <div class="flex gap-3">
      <span>Copy</span>
      <Separator orientation="vertical" />
      <span>Move</span>
    </div>
  </div>
);
```

## With a word in it

```tsx live height=130
import { Separator } from '@brishstack/ui/separator';

export default () => (
  <div class="flex w-full max-w-xs items-center gap-3 text-sm text-quiet">
    <Separator decorative class="flex-1" /> or{' '}
    <Separator decorative class="flex-1" />
  </div>
);
```

## Make it look different

```tsx live height=150
import { Separator } from '@brishstack/ui/separator';

export default () => (
  <div class="grid w-full max-w-xs gap-6">
    <Separator class="h-0.5 bg-primary" />
    <Separator class="h-0 border-t-2 border-dashed border-edge bg-transparent" />
  </div>
);
```

## Good to know

- A vertical one needs a parent in a row, such as `class="flex"`.
- `decorative` hides it from screen readers.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `orientation` | `'horizontal'`, `'vertical'` | `'horizontal'` | The direction it lies in. |
| `decorative` | `boolean` |  | Only for looks: hidden from assistive technology. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-line:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-line` | thin lines |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[orientation=horizontal]:` | it lies |
| `data-[orientation=vertical]:` | it stands |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/separator/index.tsx).

```sh
npx bsui add separator
```
