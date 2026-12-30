# ButtonGroup

Two or more buttons for the same thing, joined into one shape.

```tsx live
import { Button } from '@brishstack/ui/button';
import { ButtonGroup } from '@brishstack/ui/button-group';

export default () => (
  <ButtonGroup aria-label="Order">
    <Button>Copy</Button>
    <Button>Move</Button>
    <Button>Archive</Button>
  </ButtonGroup>
);
```

## With a menu at the end

```tsx live
import { MoreHorizontalIcon } from '@brishstack/icons/jsx';
import { Button } from '@brishstack/ui/button';
import { ButtonGroup } from '@brishstack/ui/button-group';
import { DropdownMenu } from '@brishstack/ui/dropdown-menu';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => (
  <ButtonGroup aria-label="Report">
    <Button>Print</Button>
    <Button>Download</Button>
    <DropdownMenu.Root placement="bottom-end">
      <DropdownMenu.Trigger as={IconButton} label="More">
        <MoreHorizontalIcon />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Send by email</DropdownMenu.Item>
        <DropdownMenu.Item>Copy the link</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </ButtonGroup>
);
```

## Only icons

```tsx live
import { MinusIcon, PlusIcon } from '@brishstack/icons/jsx';
import { ButtonGroup } from '@brishstack/ui/button-group';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => (
  <ButtonGroup aria-label="Zoom">
    <IconButton label="Smaller">
      <MinusIcon />
    </IconButton>
    <IconButton label="Larger">
      <PlusIcon />
    </IconButton>
  </ButtonGroup>
);
```

## Make it look different

The look of the buttons is set on each [Button](button.md). The group takes classes for its place and width:

```tsx live
import { Button } from '@brishstack/ui/button';
import { ButtonGroup } from '@brishstack/ui/button-group';

export default () => (
  <ButtonGroup aria-label="Answer" class="w-full max-w-xs">
    <Button size="sm" class="flex-1">
      No
    </Button>
    <Button size="sm" class="flex-1">
      Maybe
    </Button>
    <Button size="sm" class="flex-1">
      Yes
    </Button>
  </ButtonGroup>
);
```

## Good to know

- For actions that belong together. To choose one of several, use a [SegmentedControl](segmented-control.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--radius-control:0px]`.

| Value | What it is here |
| --- | --- |
| `--color-on-danger` | text on red |
| `--color-on-primary` | text on the main colour |
| `--radius-control` | its round corners |
| `--radius-corner` | its one corner with a point |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/button-group/index.tsx).

```sh
npx bsui add button-group
```
