# Skeleton

A quiet shape in the place of something that is still loading.

```tsx live
import { Skeleton } from '@brishstack/ui/skeleton';

export default () => (
  <div aria-busy="true" class="grid w-full max-w-xs gap-3">
    <Skeleton class="h-6 w-1/3" />
    <Skeleton />
    <Skeleton class="w-3/4" />
  </div>
);
```

## Until the data is there

```tsx live height=210
import { Show, signal } from '@brishstack/js';
import { Avatar } from '@brishstack/ui/avatar';
import { Button } from '@brishstack/ui/button';
import { Skeleton } from '@brishstack/ui/skeleton';
import { Text } from '@brishstack/ui/text';

export default () => {
  const [ready, setReady] = signal(false);

  return (
    <div class="grid w-full max-w-xs gap-4">
      <div class="flex h-12 items-center gap-3" aria-busy={String(!ready())}>
        <Show
          when={ready()}
          fallback={
            <>
              <Skeleton class="size-10 rounded-full" />
              <div class="grid flex-1 gap-2">
                <Skeleton class="w-1/2" />
                <Skeleton class="w-3/4" />
              </div>
            </>
          }
        >
          <Avatar name="Ana Silva" />
          <div>
            <p class="text-sm font-semibold">Ana Silva</p>
            <Text size="sm" tone="quiet">
              ana@example.com
            </Text>
          </div>
        </Show>
      </div>
      <Button size="sm" onClick={() => setReady(!ready())}>
        {ready() ? 'Load again' : 'It is loaded'}
      </Button>
    </div>
  );
};
```

## Make it look different

```tsx live height=170
import { Skeleton } from '@brishstack/ui/skeleton';

export default () => (
  <div class="grid w-full max-w-xs gap-3">
    <Skeleton class="h-16 rounded-none" />
    <Skeleton class="animate-none bg-info-soft" />
  </div>
);
```

## Good to know

- Give it the size of what is coming, so that the page does not jump.
- Screen readers skip it: put `aria-busy` on the area it fills.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-control` | its round corners |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/skeleton/index.tsx).

```sh
npx bsui add skeleton
```
