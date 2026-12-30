# Badge

A word or two about the state of something, such as an order that is paid. It cannot be pressed.

```tsx live
import { Badge } from '@brishstack/ui/badge';

export default () => (
  <>
    <Badge variant="success">Paid</Badge>
    <Badge variant="info">Packed</Badge>
    <Badge variant="warning">Late</Badge>
    <Badge variant="danger">Refused</Badge>
    <Badge>Draft</Badge>
    <Badge variant="outline">Gift</Badge>
    <Badge variant="primary">New</Badge>
  </>
);
```

## With an icon or a number

```tsx live
import { CheckIcon } from '@brishstack/icons/jsx';
import { Badge } from '@brishstack/ui/badge';

export default () => (
  <>
    <Badge variant="success">
      <CheckIcon class="size-3.5" /> Delivered
    </Badge>
    <Badge variant="primary">12</Badge>
    <Badge variant="danger" role="status">
      3 failed
    </Badge>
  </>
);
```

## One variant for each state

Write the states of your app down once, and every page shows them the same way:

```tsx live
import { Badge } from '@brishstack/ui/badge';

const states = {
  paid: { variant: 'success', text: 'Paid' },
  open: { variant: 'warning', text: 'Not paid yet' },
  back: { variant: 'neutral', text: 'Sent back' },
} as const;

const State = (props: { of: keyof typeof states }) => (
  <Badge variant={states[props.of].variant}>{states[props.of].text}</Badge>
);

export default () => (
  <>
    <State of="paid" />
    <State of="open" />
    <State of="back" />
  </>
);
```

## Make it look different

```tsx live
import { Badge } from '@brishstack/ui/badge';

export default () => (
  <>
    <Badge class="rounded-full px-3">Round</Badge>
    <Badge class="rounded-none uppercase tracking-wide">Square</Badge>
    <Badge variant="outline" class="border-dashed">
      Dashed
    </Badge>
  </>
);
```

## Good to know

- Write the state in words: colour alone does not reach everyone.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'danger'`, `'info'`, `'neutral'`, `'outline'`, `'primary'`, `'success'`, `'warning'` | `'neutral'` | What it says with its colours. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-danger-soft:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-danger-soft` | light red backgrounds |
| `--color-danger-text` | red text |
| `--color-edge` | the border of a control |
| `--color-info-soft` | light blue backgrounds |
| `--color-info-text` | blue text |
| `--color-ink` | text |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-success-soft` | light green backgrounds |
| `--color-success-text` | green text |
| `--color-warning-soft` | light orange backgrounds |
| `--color-warning-text` | orange text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/badge/index.tsx).

```sh
npx bsui add badge
```
