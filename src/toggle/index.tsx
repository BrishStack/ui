import { type Renderable, splitProps } from '@brishstack/js';
import { Toggle as Primitive, type ToggleProps as PrimitiveProps } from '@brishstack/primitives/toggle';
import { type ButtonOwnProps, buttonClass } from '../button/index.js';

export type ToggleProps = PrimitiveProps & Pick<ButtonOwnProps, 'size'>;

/** A button that stays pressed. Name an icon-only one with `aria-label`. */
export function Toggle(props: ToggleProps): Renderable {
  const [own, rest] = splitProps(props, ['size', 'class']);
  return (
    <Primitive
      {...rest}
      class={buttonClass({
        size: own.size,
        class: [
          'px-2.5 data-[state=on]:border-primary data-[state=on]:bg-soft data-[state=on]:text-primary-text data-[state=on]:inset-ring data-[state=on]:inset-ring-primary',
          own.class,
        ],
      })}
    />
  );
}
