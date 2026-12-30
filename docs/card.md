# Card

A box around one subject, such as a product, with its title, words and buttons.

```tsx live height=220
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';

export default () => (
  <Card.Root class="w-full max-w-xs">
    <Card.Title as="h2">Darjeeling</Card.Title>
    <Card.Description>
      First flush, 100 g. Light, with a taste of grapes.
    </Card.Description>
    <Card.Footer>
      <Button variant="primary">Add to cart</Button>
    </Card.Footer>
  </Card.Root>
);
```

## With a picture

```tsx live height=360
import { ImageIcon } from '@brishstack/icons/jsx';
import { AspectRatio } from '@brishstack/ui/aspect-ratio';
import { Button } from '@brishstack/ui/button';
import { Card } from '@brishstack/ui/card';
import { Text } from '@brishstack/ui/text';

export default () => (
  <Card.Root class="w-full max-w-xs">
    <AspectRatio ratio={16 / 9}>
      <ImageIcon class="size-8 text-quiet" />
    </AspectRatio>
    <Card.Title as="h2">A walk in the hills</Card.Title>
    <Card.Description>
      Four hours, with a guide. For everyone from 8 years.
    </Card.Description>
    <Card.Footer>
      <Button variant="primary">Book</Button>
      <Text size="sm" tone="quiet">
        12 places left
      </Text>
    </Card.Footer>
  </Card.Root>
);
```

## Several beside each other

The columns fit themselves to the room there is:

```tsx live height=330
import { Card } from '@brishstack/ui/card';

export default () => (
  <div class="grid w-full grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] gap-4">
    <Card.Root>
      <Card.Title>Basic</Card.Title>
      <Card.Description>For one person.</Card.Description>
    </Card.Root>
    <Card.Root>
      <Card.Title>Team</Card.Title>
      <Card.Description>For up to ten people.</Card.Description>
    </Card.Root>
    <Card.Root>
      <Card.Title>Company</Card.Title>
      <Card.Description>For everyone.</Card.Description>
    </Card.Root>
  </div>
);
```

## The whole card is a link

The link is in the title, and its `after:` layer covers the card. So screen readers read a short name, and people can press anywhere:

```tsx live height=190
import { Card } from '@brishstack/ui/card';

export default () => (
  <Card.Root class="relative w-full max-w-xs hover:bg-soft">
    <Card.Title as="h2">
      <a
        href="#guide"
        class="text-inherit no-underline after:absolute after:inset-0"
      >
        Read the guide
      </a>
    </Card.Title>
    <Card.Description>Ten minutes, with examples.</Card.Description>
  </Card.Root>
);
```

## Make it look different

```tsx live height=190
import { Card } from '@brishstack/ui/card';

export default () => (
  <Card.Root class="w-full max-w-xs rounded-none border-2 border-primary p-6 shadow-lg">
    <Card.Title as="h2" class="text-xl">
      Square and strong
    </Card.Title>
    <Card.Description>
      Corners, border, padding and shadow are classes.
    </Card.Description>
  </Card.Root>
);
```

## Good to know

- `Card.Title` is an `h3`. Choose the level that fits the page: `<Card.Title as="h2">`.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Parts

| Part | What it is |
| --- | --- |
| `Card.Root` | The box. |
| `Card.Title` | The heading. |
| `Card.Description` | One or two sentences under the title. |
| `Card.Footer` | The last line, such as a button. |

## Props

Every part also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-ink:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-ink` | text |
| `--color-quiet` | quiet text |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/card/index.tsx).

```sh
npx bsui add card
```
