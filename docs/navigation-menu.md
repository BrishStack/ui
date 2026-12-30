# NavigationMenu

The links at the top of a website, some of which open a panel with more links.

```tsx live
import { NavigationMenu } from '@brishstack/ui/navigation-menu';

export default () => (
  <NavigationMenu.Root aria-label="Tea house">
    <NavigationMenu.List>
      <NavigationMenu.Item value="shop">
        <NavigationMenu.Trigger>Shop</NavigationMenu.Trigger>
        <NavigationMenu.Content class="sm:grid-cols-[15rem_15rem]">
          <NavigationMenu.Card
            href="#black"
            title="Black tea"
            description="Assam and Darjeeling"
          />
          <NavigationMenu.Card
            href="#green"
            title="Green tea"
            description="Sencha and gunpowder"
          />
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Link href="#journal" active>
          Journal
        </NavigationMenu.Link>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Link href="#about">About us</NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
);
```

## Only links

```tsx live height=130
import { NavigationMenu } from '@brishstack/ui/navigation-menu';

export default () => (
  <NavigationMenu.Root aria-label="Main">
    <NavigationMenu.List>
      <NavigationMenu.Item>
        <NavigationMenu.Link href="#home" active>
          Home
        </NavigationMenu.Link>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Link href="#prices">Prices</NavigationMenu.Link>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Link href="#contact">Contact</NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
);
```

On a phone, put the links in a [Sheet](sheet.md) when there are more than fit.

## Make it look different

```tsx live height=130
import { NavigationMenu } from '@brishstack/ui/navigation-menu';

export default () => (
  <NavigationMenu.Root aria-label="Shop">
    <NavigationMenu.List class="gap-4">
      <NavigationMenu.Item>
        <NavigationMenu.Link
          href="#new"
          active
          class="rounded-none border-b-2 border-primary bg-transparent"
        >
          New
        </NavigationMenu.Link>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Link href="#sale" class="rounded-none">
          Sale
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
);
```

## Good to know

- `active` marks the page people are on, for screen readers too.
- `Content` is a grid: set its columns with a class. On a phone it is as wide as the menu.
- For your router's link: `<NavigationMenu.Link render={(props) => <RouterLink {...props} to="/journal" />}>`, as in [Link](link.md#with-the-router).
- For actions such as Copy and Delete, use a [DropdownMenu](dropdown-menu.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `NavigationMenu.Root` | Holds all the others, and the state. |
| `NavigationMenu.List` | The row of links and buttons. |
| `NavigationMenu.Item` | One place in the row. |
| `NavigationMenu.Trigger` | A button that opens a panel. |
| `NavigationMenu.Content` | The panel. |
| `NavigationMenu.Link` | A link in the row. |
| `NavigationMenu.Card` | A link in the panel, with a title and a line. |

## Props

### NavigationMenu.Root

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string` |  | The value at the start. It looks after itself from there. |
| `onValueChange` | `(value: string) => void` |  | `''` when everything is closed. |
| `value` | `string` |  | The name of the open item, when you hold it yourself. Use it with `onValueChange`. |

### NavigationMenu.Item

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` |  | A name for the item that no other has. You can leave it out. |

### NavigationMenu.Link

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `active` | `boolean` |  | This is the page you are on. It is marked for everyone, screen readers too. |

### NavigationMenu.Card

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `active` | `boolean` |  | This is the page you are on. It is marked for everyone, screen readers too. |
| `title` | text or elements | needed | The main line. |
| `description` | text or elements |  | A quiet line under the title. |

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Tab | moves between buttons and links |
| Enter, Space | opens or closes a panel |
| Escape | closes the panel |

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
| `data-[state=open]:` | it is open |
| `data-active:` | you are on its page, or on one below it |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/navigation-menu/index.tsx).

```sh
npx bsui add navigation-menu
```
