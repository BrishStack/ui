# ScrollArea

A box with its own scrolling, for a long list or text in a small place.

```tsx live
import { For } from '@brishstack/js';
import { ScrollArea } from '@brishstack/ui/scroll-area';

const regions = [
  'Assam',
  'Darjeeling',
  'Nilgiri',
  'Sylhet',
  'Uva',
  'Yunnan',
  'Uji',
  'Alishan',
];

export default () => (
  <ScrollArea aria-label="Regions" class="h-36 w-full max-w-xs p-3">
    <For each={regions}>{(region) => <p class="py-1">{region}</p>}</For>
  </ScrollArea>
);
```

## Sideways

```tsx live height=190
import { For } from '@brishstack/js';
import { ScrollArea } from '@brishstack/ui/scroll-area';

export default () => (
  <ScrollArea aria-label="Months" class="w-full max-w-sm">
    <div class="flex w-max gap-3 p-3">
      <For each={['January', 'February', 'March', 'April', 'May', 'June']}>
        {(month) => (
          <div class="grid h-20 w-28 place-items-center rounded-control bg-soft text-sm">
            {month}
          </div>
        )}
      </For>
    </div>
  </ScrollArea>
);
```

## Make it look different

```tsx live height=190
import { ScrollArea } from '@brishstack/ui/scroll-area';

export default () => (
  <ScrollArea
    aria-label="Terms"
    class="h-24 w-full max-w-xs rounded-none border-0 bg-soft p-4 text-sm"
  >
    <p>
      You may use the hall from 8 to 22. Put the chairs back where they were, close
      the windows, and switch off the lights. Bring the key back the next morning,
      before 10. If something breaks, tell us the same day.
    </p>
  </ScrollArea>
);
```

## Good to know

- Give it a height, and a name with `aria-label`: it can be scrolled by keyboard, so people reach it with Tab.
- The scrollbar is the device's own, made thin.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| arrows, PageUp, PageDown, Home, End, Space | scrolls, as the browser does |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-line` | thin lines |
| `--color-ring` | the ring of the focus |
| `--radius-panel` | the corners of a panel |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/scroll-area/index.tsx).

```sh
npx bsui add scroll-area
```
