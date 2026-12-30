# Link

Leads to another page, from inside a text or alone. What happens on this page is a [Button](button.md).

```tsx live
import { Link } from '@brishstack/ui/link';
import { Text } from '@brishstack/ui/text';

export default () => (
  <Text>
    By ordering you accept the <Link href="#terms">terms</Link>. Questions? See our{' '}
    <Link href="https://example.com" external>
      shop on the map
    </Link>
    .
  </Text>
);
```

## With an icon

```tsx live
import { DownloadIcon } from '@brishstack/icons/jsx';
import { Link } from '@brishstack/ui/link';

export default () => (
  <Link href="#file" class="inline-flex items-center gap-1.5">
    <DownloadIcon class="size-4" /> Download the plan
  </Link>
);
```

## With the router

Your router's link component does the going, and `Link` the look:

```tsx check=no
import { Link as RouterLink } from '@brishstack/router/js';
import { Link } from '@brishstack/ui/link';

export const Terms = () => (
  <Link as={RouterLink} to="/terms">
    Terms
  </Link>
);
```

## Make it look different

```tsx live
import { Link } from '@brishstack/ui/link';

export default () => (
  <>
    <Link href="#a" class="text-info-text">
      Blue
    </Link>
    <Link href="#b" class="decoration-dotted">
      Dotted
    </Link>
    <Link href="#c" class="no-underline hover:underline">
      Line under the pointer
    </Link>
  </>
);
```

Take the line away only where everyone sees that it is a link, such as in a menu.

## Good to know

- `external` opens a new tab and says so to screen readers. Change the words with `externalLabel`.
- For your router's link, use `as`: `<Link as={RouterLink} href="/terms">`.
- It is always underlined, so that it stands out without its colour.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `external` | `boolean` | `false` | Opens a new tab, and says so. |
| `externalLabel` | `string` |  | What screen readers hear after an external link. Default `'(opens in a new tab)'`. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter | opens the page |

## Change its look

### Values of the theme

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-primary-text:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-primary-text` | text in the main colour |
| `--color-ring` | the ring of the focus |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/link/index.tsx).

```sh
npx bsui add link
```
