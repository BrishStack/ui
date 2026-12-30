import type { VariantProps } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import type { Part } from '../internal/part.js';
import { Spinner } from '../spinner/index.js';
import * as look from '../../../components/button/look.js';

export { buttonClass } from '../../../components/button/look.js';

export type ButtonOwnProps = Omit<VariantProps<typeof look.choices>, 'class' | 'className'> & {
  /** Work is under way: a spinner takes the place of the text. Ignores presses, and stays focusable. */
  loading?: boolean | undefined;
};
export type ButtonProps = PartProps<'button'> & ButtonOwnProps;

function ButtonBase(props: ButtonProps): Renderable {
  const [own, rest] = splitProps(props, ['variant', 'size', 'loading', 'class', 'type', 'onClick', 'children']);
  const onClick = (event: MouseEvent) => {
    if (own.loading) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    (own.onClick as ((event: MouseEvent) => void) | undefined)?.(event);
  };
  return (
    <Polymorphic
      tag="button"
      {...rest}
      type={own.type ?? (props.as === undefined || props.as === 'button' ? 'button' : undefined)}
      class={look.buttonClass({ variant: own.variant, size: own.size, class: own.class })}
      aria-busy={own.loading ? 'true' : undefined}
      aria-disabled={own.loading ? 'true' : props['aria-disabled']}
      onClick={onClick}
    >
      <Show when={own.loading}>
        <Spinner size="sm" label="" data-part="spinner" class={look.spinner} />
      </Show>
      {own.children}
    </Polymorphic>
  );
}

/**
 * A button: `variant` is `primary`, `outline` (the default), `soft`, `ghost` or `danger`; `size` is
 * `sm`, `md` or `lg`. `as="a"` makes a link that looks like one.
 */
export const Button = ButtonBase as Part<'button', ButtonOwnProps>;
