# Spinner

A line that runs around a drop, for a short wait when nobody knows how long it takes.

```tsx live
import { Spinner } from '@brishstack/ui/spinner';

export default () => (
  <>
    <Spinner size="lg" />
    <Spinner />
    <p class="flex items-center gap-2 text-sm">
      <Spinner label="" size="sm" /> Saving
    </p>
  </>
);
```

## In the place of what is loading

```tsx live height=210
import { Show, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Spinner } from '@brishstack/ui/spinner';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [busy, setBusy] = signal(true);

  return (
    <div class="grid w-full max-w-xs gap-3">
      <div class="grid h-24 place-items-center rounded-panel border border-line">
        <Show when={busy()} fallback={<Text>3 new messages</Text>}>
          <Spinner label="Loading messages" />
        </Show>
      </div>
      <Button size="sm" onClick={() => setBusy(!busy())}>
        {busy() ? 'It is there' : 'Load again'}
      </Button>
    </div>
  );
};
```

## Make it look different

It takes the colour of the text around it:

```tsx live
import { Spinner } from '@brishstack/ui/spinner';

export default () => (
  <>
    <Spinner class="text-success-text" />
    <Spinner class="size-12 text-info-text" />
  </>
);
```

## Good to know

- `label` is what screen readers say, `Loading` unless you change it. Leave it empty when the text beside it says the same.
- With reduced motion, the line runs slowly.
- In a button, use its `loading` instead.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How large it is. |
| `label` | `string` | `'Loading'` | What screen readers say. Empty, when text beside it already says so. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/spinner/index.tsx).

```sh
npx bsui add spinner
```
