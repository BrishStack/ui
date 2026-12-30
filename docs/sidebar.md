# Sidebar

The links beside an app, in groups, with the current page marked.

```tsx live height=340
import { BoxIcon, HomeIcon, UsersIcon } from '@brishstack/icons/jsx';
import { Sidebar } from '@brishstack/ui/sidebar';

export default () => (
  <Sidebar.Root aria-label="Shop office" class="h-72">
    <Sidebar.Header>Tea house</Sidebar.Header>
    <Sidebar.Group label="Work">
      <Sidebar.Item href="#home">
        <HomeIcon /> Home
      </Sidebar.Item>
      <Sidebar.Item href="#orders" active>
        <BoxIcon /> Orders <Sidebar.Badge>8</Sidebar.Badge>
      </Sidebar.Item>
      <Sidebar.Item href="#people">
        <UsersIcon /> Customers
      </Sidebar.Item>
    </Sidebar.Group>
    <Sidebar.Footer>Nadia</Sidebar.Footer>
  </Sidebar.Root>
);
```

## Know where people are

Compare each address with the page, and `active` marks the right one:

```tsx live height=270
import { For, signal } from '@brishstack/js';
import { Sidebar } from '@brishstack/ui/sidebar';

const pages = ['Overview', 'Invoices', 'Clients'];

export default () => {
  const [here, setHere] = signal('Overview');

  return (
    <Sidebar.Root aria-label="Office" class="h-52">
      <Sidebar.Group>
        <For each={pages}>
          {(page) => (
            <Sidebar.Item
              href={`#${page.toLowerCase()}`}
              active={here() === page}
              onClick={(event) => {
                event.preventDefault();
                setHere(page);
              }}
            >
              {page}
            </Sidebar.Item>
          )}
        </For>
      </Sidebar.Group>
    </Sidebar.Root>
  );
};
```

## Beside the page

```tsx live height=290
import { Sidebar } from '@brishstack/ui/sidebar';

export default () => (
  <div class="flex h-60 w-full overflow-hidden rounded-panel border border-line">
    <Sidebar.Root
      aria-label="Project"
      class="h-full w-40 shrink-0 rounded-none border-y-0 border-s-0"
    >
      <Sidebar.Group>
        <Sidebar.Item href="#tasks" active>
          Tasks
        </Sidebar.Item>
        <Sidebar.Item href="#files">Files</Sidebar.Item>
      </Sidebar.Group>
    </Sidebar.Root>
    <main class="flex-1 p-5 text-sm">The page.</main>
  </div>
);
```

## Make it look different

```tsx live height=260
import { Sidebar } from '@brishstack/ui/sidebar';

export default () => (
  <Sidebar.Root aria-label="Music" class="h-48 border-0 bg-ink text-canvas">
    <Sidebar.Group>
      <Sidebar.Item href="#songs" active class="bg-canvas text-ink">
        Songs
      </Sidebar.Item>
      <Sidebar.Item
        href="#artists"
        class="text-canvas hover:bg-canvas hover:text-ink"
      >
        Artists
      </Sidebar.Item>
    </Sidebar.Group>
  </Sidebar.Root>
);
```

## Good to know

- `active` marks the page people are on, for screen readers too.
- To fill the height of the window: `class="h-dvh rounded-none border-y-0 border-s-0"`.
- On a phone, put the same groups in a [Sheet](sheet.md).
- With our [router](https://router.brishstack.com): `<Sidebar.Item as={Link} to="/orders">`, with its `Link`. It marks the page by itself, without `active`. On `/orders/42`, Orders stays soft too, because that page is below it.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Sidebar.Root` | Holds all the others, and the state. |
| `Sidebar.Header` | The top, such as a logo. |
| `Sidebar.Group` | Holds rows that belong together. |
| `Sidebar.Item` | A link to a page. |
| `Sidebar.Badge` | A number at the end of an item. |
| `Sidebar.Footer` | The bottom, such as who is signed in. |

## Props

### Sidebar.Group

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `label` | text or elements |  | The words above the group. |

### Sidebar.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `active` | `boolean` |  | This is the page you are on. It is marked for everyone, screen readers too. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-line` | thin lines |
| `--color-primary-text` | text in the main colour |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--color-soft` | quiet backgrounds, and what is under the pointer |
| `--color-surface` | its background |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |
| `--radius-panel` | the corners of a panel |

### States

Put one of these before a class, and the class counts only then.

| Before a class | Counts while |
| --- | --- |
| `aria-[current=page]:` | it leads to the page you are on |
| `data-active:` | you are on its page, or on one below it |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/sidebar/index.tsx).

```sh
npx bsui add sidebar
```
