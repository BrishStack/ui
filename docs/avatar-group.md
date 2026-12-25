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

## Good to know

- It does not count for you: choose how many to show, and add an [Avatar](avatar.md) for the rest.
