import { type Renderable, splitProps } from '@brishstack/js';
import { Toggle as Primitive, type ToggleProps as PrimitiveProps } from '@brishstack/primitives/toggle';
import { type ButtonOwnProps, buttonClass } from '../button/index.js';
import * as look from '../../../components/toggle/look.js';

export type ToggleProps = PrimitiveProps & Pick<ButtonOwnProps, 'size'>;

/** A button that stays pressed. Name an icon-only one with `aria-label`. */
export function Toggle(props: ToggleProps): Renderable {
  const [own, rest] = splitProps(props, ['size', 'class']);
  return (
    <Primitive
      {...rest}
      class={buttonClass({
        size: own.size,
        class: [look.root, own.class],
      })}
    />
  );
}
