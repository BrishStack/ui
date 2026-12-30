# AvatarGroup

The people of a team or an order in one row of overlapping avatars.

```tsx live
import { Avatar } from '@brishstack/ui/avatar';
import { AvatarGroup } from '@brishstack/ui/avatar-group';

export default () => (
  <AvatarGroup role="group" aria-label="Team">
    <Avatar name="Nadia Rahman" />
    <Avatar name="Tomás Vega" tone="warning" />
    <Avatar name="Mei Tan" tone="info" />
    <Avatar name="5 more">+5</Avatar>
  </AvatarGroup>
);
```

## Show some, count the rest

```tsx live
import { For } from '@brishstack/js';
import { Avatar } from '@brishstack/ui/avatar';
import { AvatarGroup } from '@brishstack/ui/avatar-group';

const team = [
  'Ana Silva',
  'Ben Okafor',
  'Chen Li',
  'Dana Novak',
  'Eli Haddad',
  'Fay Moore',
];
const shown = 3;

export default () => (
  <AvatarGroup role="group" aria-label={`Team of ${team.length}`}>
    <For each={team.slice(0, shown)}>{(name) => <Avatar name={name} />}</For>
    <Avatar name={`${team.length - shown} more`}>+{team.length - shown}</Avatar>
  </AvatarGroup>
);
```

## Make it look different

The size is set on each [Avatar](avatar.md), and how far they overlap on the group. Here they stand apart:

```tsx live
import { Avatar } from '@brishstack/ui/avatar';
import { AvatarGroup } from '@brishstack/ui/avatar-group';

export default () => (
  <AvatarGroup role="group" aria-label="Team" class="gap-2 [&>*]:ms-0">
    <Avatar size="lg" name="Ana Silva" tone="success" />
    <Avatar size="lg" name="Ben Okafor" tone="info" />
    <Avatar size="lg" name="Chen Li" tone="warning" />
  </AvatarGroup>
);
```

## Good to know

- It does not count for you: choose how many to show, and add an [Avatar](avatar.md) for the rest.

<!-- Written by `npm run guides`. Change `scripts/words.mjs`, or the comments in the source. -->

## Props

It also takes `class`, and what the element it draws takes, such as `id` and `onClick`.

## Change its look

### Values to change

Its look comes from these. Set one in [your theme](theming.md#change-a-value) for all components, or on this one with a class such as `[--color-canvas:teal]`.

| Value | What it is here |
| --- | --- |
| `--color-canvas` | the page behind it |

### Your own copy

When classes and the theme are not enough, take the source into your project and change every line of it. See [what that means](commands.md#own-a-component), or [read it first](https://github.com/BrishStack/ui/blob/main/src/libraries/brishstack/avatar-group/index.tsx).

```sh
npx bsui add avatar-group
```
