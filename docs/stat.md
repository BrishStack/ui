# Stat

One number that matters, with its name and how it changed.

```tsx live
import { Stat } from '@brishstack/ui/stat';

export default () => (
  <div class="flex flex-wrap gap-10">
    <Stat label="Sales this week" value="৳48,200" change="12% more" trend="up" />
    <Stat label="Refunds" value="9" change="3 more" trend="up" tone="danger" />
  </div>
);
```

## In cards

```tsx live height=220
import { Card } from '@brishstack/ui/card';
import { Stat } from '@brishstack/ui/stat';

export default () => (
  <div class="grid w-full grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] gap-4">
    <Card.Root>
      <Stat label="Visitors" value="1,204" change="8% more" trend="up" />
    </Card.Root>
    <Card.Root>
      <Stat label="Time on a page" value="2:10" change="as last week" />
    </Card.Root>
    <Card.Root>
      <Stat label="Errors" value="3" change="5 fewer" trend="down" tone="success" />
    </Card.Root>
  </div>
);
```

`trend` is only the arrow. `tone` says whether that is good: fewer errors are.

## Make it look different

```tsx live height=170
import { Stat } from '@brishstack/ui/stat';

export default () => (
  <Stat label="Seats left" value="7" class="border-s-4 border-primary ps-4" />
);
```

## Good to know

- Say the change in words: the arrow and its colour do not reach everyone.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `label` | text or elements | needed | What is counted. |
| `value` | text or elements | needed | The number, as people read it: `৳ 12,400`. |
| `change` | text or elements |  | How it moved, in words: `12% more than last week`. |
| `trend` | `'down'`, `'up'` |  | The arrow before `change`. |
| `tone` | `'danger'`, `'neutral'`, `'success'` |  | Whether that is good. By default up is good and down is bad, which is wrong for refunds. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-danger-text:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-danger-text` | red text |
| `--color-ink` | text |
| `--color-quiet` | quiet text |
| `--color-success-text` | green text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/stat/index.tsx).

```sh
npx bsui add stat
```
