# IconButton

A square button with an icon in place of words, for an action that people know by its sign.

```tsx live
import { CopyIcon, EditIcon, TrashIcon } from '@brishstack/icons/jsx';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => (
  <>
    <IconButton label="Edit">
      <EditIcon />
    </IconButton>
    <IconButton label="Copy" variant="ghost">
      <CopyIcon />
    </IconButton>
    <IconButton label="Delete" variant="danger">
      <TrashIcon />
    </IconButton>
  </>
);
```

## Looks and sizes

```tsx live
import { PlusIcon, SearchIcon, StarIcon } from '@brishstack/icons/jsx';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => (
  <>
    <IconButton label="Add" variant="primary">
      <PlusIcon />
    </IconButton>
    <IconButton label="Search" variant="soft">
      <SearchIcon />
    </IconButton>
    <IconButton label="Small one" size="sm">
      <StarIcon />
    </IconButton>
    <IconButton label="Large one" size="lg">
      <StarIcon />
    </IconButton>
  </>
);
```

## While it works

```tsx live
import { RefreshIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => {
  const [busy, setBusy] = signal(false);

  return (
    <IconButton
      label="Refresh"
      loading={busy()}
      onClick={() => {
        setBusy(true);
        setTimeout(() => setBusy(false), 1200);
      }}
    >
      <RefreshIcon />
    </IconButton>
  );
};
```

## On or off

Keep the name, and say the state with `aria-pressed`:

```tsx live
import { HeartIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => {
  const [liked, setLiked] = signal(false);

  return (
    <IconButton
      label="Like"
      aria-pressed={String(liked())}
      onClick={() => setLiked(!liked())}
      class="aria-pressed:text-danger-text"
    >
      <HeartIcon />
    </IconButton>
  );
};
```

## Make it look different

```tsx live
import { PlayIcon, SettingsIcon } from '@brishstack/icons/jsx';
import { IconButton } from '@brishstack/ui/icon-button';

export default () => (
  <>
    <IconButton label="Play" variant="primary" class="rounded-full">
      <PlayIcon />
    </IconButton>
    <IconButton label="Settings" variant="ghost" class="size-14 [&_svg]:size-7">
      <SettingsIcon />
    </IconButton>
  </>
);
```

People who see it can also need the words: put a [Tooltip](tooltip.md) on it.

## Good to know

- `label` is required: it is the only name the button has.
- While `loading`, the spinner takes the place of the icon.
- Everything else is as in [Button](button.md).

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

| Prop | Takes | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'danger'`, `'ghost'`, `'outline'`, `'primary'`, `'soft'` | `'outline'` | How much it stands out. |
| `size` | `'sm'`, `'md'`, `'lg'` | `'md'` | How large it is. |
| `loading` | `boolean` |  | Work is under way: a spinner takes the place of the text. Ignores presses, and stays focusable. |
| `label` | `string` | needed | What the button does, for people who cannot see the icon. |

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Keys

| Key | Does |
| --- | --- |
| Enter, Space | presses it |

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--ui-control:teal]`.

| Value | What it is here |
| --- | --- |
| `--ui-control` | the height of a control |
| `--ui-control-lg` | the height of a large one |
| `--ui-control-sm` | the height of a small one |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/icon-button/index.tsx).

```sh
npx bsui add icon-button
```
