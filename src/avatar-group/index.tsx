import { styled } from '../internal/styled.js';

/** Avatars that overlap. For the rest, add one that counts: `<Avatar name="5 more">+5</Avatar>`. */
export const AvatarGroup = /* @__PURE__ */ styled(
  'div',
  'flex w-max max-w-full *:not-first:-ms-1.5 [&>[data-part=avatar]]:ring-2 [&>[data-part=avatar]]:ring-canvas',
);
