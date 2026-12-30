# Progress

A bar that shows how far something is, such as an upload.

```tsx live
import { Progress } from '@brishstack/ui/progress';

export default () => (
  <div class="grid w-full max-w-sm gap-6">
    <Progress
      label="Uploading photos"
      value={6}
      max={10}
      getValueLabel={(value, max) => `${value} of ${max}`}
    />
    <Progress label="Saving" />
  </div>
);
```

## While it moves

Give the new `value`, and the bar follows:

```tsx live height=170
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Progress } from '@brishstack/ui/progress';

export default () => {
  const [done, setDone] = signal(20);

  return (
    <div class="grid w-full max-w-sm gap-4">
      <Progress label="Downloading" value={done()} />
      <div class="flex gap-2.5">
        <Button
          size="sm"
          disabled={done() === 100}
          onClick={() => setDone(Math.min(100, done() + 20))}
        >
          Go on
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setDone(0)}>
          From the start
        </Button>
      </div>
    </div>
  );
};
```

## Make it look different

```tsx live height=170
import { Progress } from '@brishstack/ui/progress';

export default () => (
  <div class="grid w-full max-w-sm gap-6">
    <Progress label="Storage" value={72} class="[--color-primary:#0f766e]" />
    <Progress
      aria-label="Nearly full"
      value={95}
      class="[--color-primary:var(--color-danger)]"
    />
  </div>
);
```

## Good to know

- Leave out `value` while you do not know how long it takes.
- Without a `label`, set `aria-label`.
- For a short wait with no known end, a [Spinner](spinner.md) takes less room.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `max` | `number` | `100` | The number that is all of it. |
| `getValueLabel` | `(value: number, max: number) => string` |  | What screen readers hear: `(value, max) => "2 of 5 files"`. |
| `value` | `number` |  | How far it is, or `null` when nobody knows. |
| `label` | text or elements |  | What is under way, above the bar with how far it is. Without it, set `aria-label`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-edge:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-primary` | the main colour |
| `--color-quiet` | quiet text |
| `--color-soft` | quiet backgrounds, and what is under the pointer |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `data-[state=indeterminate]:` | some of several are chosen, or nobody knows how far it is |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/progress/index.tsx).

```sh
npx bsui add progress
```
