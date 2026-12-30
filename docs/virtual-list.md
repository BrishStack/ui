# VirtualList

A list of thousands of rows that stays fast, because only the rows in view are on the page.

```tsx live height=272
import { VirtualList } from '@brishstack/ui/virtual-list';

const customers = Array.from(
  { length: 10_000 },
  (_, index) => `Customer ${index + 1}`,
);

export default () => (
  <VirtualList
    aria-label="Customers"
    count={customers.length}
    height={220}
    class="max-w-sm"
  >
    {(index) => customers[index]}
  </VirtualList>
);
```

## Rows with more in them, and of other heights

`itemSize` can be a function of the place in the list:

```tsx live height=290
import { VirtualList } from '@brishstack/ui/virtual-list';

const rows = Array.from({ length: 5000 }, (_, index) => ({
  name: `Song ${index + 1}`,
  isAlbum: index % 6 === 0,
}));

export default () => (
  <VirtualList
    aria-label="Songs"
    count={rows.length}
    height={240}
    itemSize={(index) => (rows[index]?.isAlbum ? 64 : 40)}
    class="max-w-sm"
  >
    {(index) => (
      <span class="flex w-full items-center justify-between gap-3">
        <span class={rows[index]?.isAlbum ? 'font-semibold' : ''}>
          {rows[index]?.name}
        </span>
        <span class="text-quiet">3:20</span>
      </span>
    )}
  </VirtualList>
);
```

## Make it look different

```tsx live height=230
import { VirtualList } from '@brishstack/ui/virtual-list';

export default () => (
  <VirtualList
    aria-label="Numbers"
    count={1000}
    height={180}
    itemSize={32}
    class="max-w-48 rounded-none border-0 bg-soft"
  >
    {(index) => index + 1}
  </VirtualList>
);
```

## Good to know

- For thousands of rows. Below a few hundred, use a [List](list.md): it is simpler, and the browser's own search finds every row.
- Rows need a known height; they are not measured.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `overscan` | `number` | `3` | Extra items kept on each side. |
| `count` | `number` | needed | How many rows there are in all. |
| `children` | `(index: number) => Renderable` | needed | Draws one row: `(index) => …`. |
| `height` | `number` | `320` | In pixels. |
| `itemSize` | `number \| ((index: number) => number)` | `44` | The height of a row in pixels, or of each by its index. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| arrows, PageUp, PageDown, Home, End | scrolls, as the browser does |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-panel:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-edge` | the border of a control |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-ring` | the ring of the focus |
| `--color-surface` | its background |
| `--radius-panel` | the corners of a panel |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/virtual-list/index.tsx).

```sh
npx bsui add virtual-list
```
