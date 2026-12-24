import { bx } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import { Button, type ButtonOwnProps, type ButtonProps } from '../button/index.js';
import type { Part } from '../internal/part.js';

const width = { sm: 'w-(--ui-control-sm)', md: 'w-(--ui-control)', lg: 'w-(--ui-control-lg)' };

export type IconButtonOwnProps = ButtonOwnProps & {
  /** What the button does, for people who cannot see the icon. */
  label: string;
};
export type IconButtonProps = ButtonProps & IconButtonOwnProps;

function IconButtonBase(props: IconButtonProps): Renderable {
  const [own, rest] = splitProps(props, ['label', 'class']);
  return (
    <Button
      {...(rest as ButtonOwnProps)}
      aria-label={own.label}
      class={bx(width[props.size ?? 'md'], 'px-0 [&[aria-busy]>svg]:hidden', own.class)}
    />
  );
}

/** A square button with only an icon. While `loading`, the spinner takes the icon's place. */
export const IconButton = IconButtonBase as Part<'button', IconButtonOwnProps>;
