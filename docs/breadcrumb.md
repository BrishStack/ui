# Breadcrumb

Where a page is in a site with several levels, and the links back up.

```tsx live
import { Breadcrumb } from '@brishstack/ui/breadcrumb';

export default () => (
  <Breadcrumb.Root>
    <Breadcrumb.Link href="#shop">Shop</Breadcrumb.Link>
    <Breadcrumb.Link href="#black">Black tea</Breadcrumb.Link>
    <Breadcrumb.Page>Assam</Breadcrumb.Page>
  </Breadcrumb.Root>
);
```

## Leave out the middle

On a long way, put the steps in between into a menu:

```tsx live
import { MoreHorizontalIcon } from '@brishstack/icons/jsx';
import { Breadcrumb } from '@brishstack/ui/breadcrumb';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => (
  <Breadcrumb.Root>
    <Breadcrumb.Link href="#home">Home</Breadcrumb.Link>
    <Breadcrumb.Item>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger
          as={IconButton}
          label="Steps in between"
          size="sm"
          variant="ghost"
        >
          <MoreHorizontalIcon />
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Kitchen</DropdownMenu.Item>
          <DropdownMenu.Item>Pots and pans</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </Breadcrumb.Item>
    <Breadcrumb.Link href="#kettles">Kettles</Breadcrumb.Link>
    <Breadcrumb.Page>Blue kettle</Breadcrumb.Page>
  </Breadcrumb.Root>
);
```

## From a list

```tsx live
import { For } from '@brishstack/js';
import { Breadcrumb } from '@brishstack/ui/breadcrumb';

const way = [
  { title: 'Home', href: '#home' },
  { title: 'Projects', href: '#projects' },
];

export default () => (
  <Breadcrumb.Root>
    <For each={way}>
      {(step) => <Breadcrumb.Link href={step.href}>{step.title}</Breadcrumb.Link>}
    </For>
    <Breadcrumb.Page>Website</Breadcrumb.Page>
  </Breadcrumb.Root>
);
```

## Make it look different

```tsx live
import { Breadcrumb } from '@brishstack/ui/breadcrumb';

export default () => (
  <Breadcrumb.Root class="text-xs">
    <Breadcrumb.Link href="#docs" class="no-underline hover:underline">
      Docs
    </Breadcrumb.Link>
    <Breadcrumb.Link href="#guides" class="no-underline hover:underline">
      Guides
    </Breadcrumb.Link>
    <Breadcrumb.Page class="font-semibold text-primary-text">
      Install
    </Breadcrumb.Page>
  </Breadcrumb.Root>
);
```

## Good to know

- `Page` is the page people are on, and comes last. The arrows come by themselves.
- `Item` holds anything else on the way, such as a [DropdownMenu](dropdown-menu.md) with the steps left out.
- In another language, name it: `<Breadcrumb.Root aria-label="আপনি এখানে">`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Breadcrumb.Root` | The list, with a name for screen readers. |
| `Breadcrumb.Item` | One place on the way. |
| `Breadcrumb.Link` | A link to a page above this one. |
| `Breadcrumb.Page` | The page you are on. It is no link. |

## Props

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-corner:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-quiet` | quiet text |
| `--color-ring` | the ring of the focus |
| `--radius-corner` | its one corner with a point |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/breadcrumb/index.tsx).

```sh
npx bsui add breadcrumb
```
