# Pagination

The page numbers under a long list, to go from one page of it to another.

```tsx live
import { Pagination } from '@brishstack/ui/pagination';

export default () => <Pagination count={5} defaultPage={2} />;
```

## With your list

Hold the page, and show only its part of the list:

```tsx live height=300
import { For, signal } from '@brishstack/js';
import { Pagination } from '@brishstack/ui/pagination';

const names = Array.from({ length: 42 }, (_, index) => `Guest ${index + 1}`);
const size = 5;

export default () => {
  const [page, setPage] = signal(1);
  const shown = () => names.slice((page() - 1) * size, page() * size);

  return (
    <div class="grid w-full gap-4">
      <ul class="text-sm">
        <For each={shown()}>{(name) => <li class="py-1">{name}</li>}</For>
      </ul>
      <Pagination
        count={Math.ceil(names.length / size)}
        page={page()}
        onPageChange={setPage}
      />
    </div>
  );
};
```

## Many pages

The ones in between become dots. `siblings` says how many stay beside the current one:

```tsx live height=130
import { Pagination } from '@brishstack/ui/pagination';

export default () => <Pagination count={40} defaultPage={20} siblings={2} />;
```

## Make it look different

```tsx live height=130
import { Pagination } from '@brishstack/ui/pagination';

export default () => (
  <Pagination
    count={5}
    defaultPage={3}
    class="[--color-on-primary:white] [--color-primary:#0f766e] [--radius-control:9999px] [--radius-corner:9999px]"
  />
);
```

## Good to know

- With `` href={(page) => `/orders?page=${page}`} `` the pages are links, which can be shared, opened in a new tab and found by search engines.
- In another language: `` labels={{ root: 'পাতা', previous: 'আগের', next: 'পরের', page: (n) => `পাতা ${n}` }} ``.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultPage` | `number` | `1` | The page it starts at. |
| `onPageChange` | `(page: number) => void` |  | Runs with the number of the page. |
| `siblings` | `number` | `1` | Pages shown each side of the current one. |
| `count` | `number` | needed | How many pages there are. |
| `page` | `number` |  | The page you are at, when you hold it yourself. Use it with `onPageChange`. |
| `href` | `(page: number) => string` |  | Makes links instead of buttons, so that each page has its own address. |
| `labels` | `{ root, previous, next, page }` |  | The words that it says itself, for another language. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space | goes to that page |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-on-primary` | text on the main colour |
| `--color-primary` | the main colour |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-[current=page]:` | it leads to the page you are on |
| `aria-disabled:` | it cannot be used |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/pagination/index.tsx).

```sh
npx bsui add pagination
```
