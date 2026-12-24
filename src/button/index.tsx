import { type VariantProps, variants } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import type { Part } from '../internal/part.js';

const looks = {
  variant: {
    primary: 'btn-primary',
    outline: 'btn-outline border-edge bg-surface',
    soft: '',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
  },
  size: {
    sm: 'min-h-(--ui-control-sm) px-3',
    md: 'min-h-(--ui-control) px-3.5',
    lg: 'min-h-(--ui-control-lg) px-4.5 text-base',
  },
};

/** The classes of a button, for an element that is not one. */
export const buttonClass = variants({
  // One line, until the text is wider than the space there is.
  base: 'btn max-w-full shrink-0 py-1 whitespace-normal font-[550] aria-disabled:cursor-not-allowed aria-disabled:opacity-60 [&_svg]:size-4.5 [&_svg]:shrink-0',
  variants: looks,
  defaultVariants: { variant: 'outline', size: 'md' },
});

export type ButtonOwnProps = Omit<VariantProps<typeof looks>, 'class' | 'className'> & {
  /** Work is under way: shows a spinner and ignores presses, and stays focusable. */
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
      class={buttonClass({ variant: own.variant, size: own.size, class: own.class })}
      aria-busy={own.loading ? 'true' : undefined}
      aria-disabled={own.loading ? 'true' : props['aria-disabled']}
      onClick={onClick}
    >
      <Show when={own.loading}>
        <span
          data-part="spinner"
          aria-hidden="true"
          class="size-4 shrink-0 animate-spin rounded-full rounded-ee-corner border-2 border-current border-b-transparent border-l-transparent"
        />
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
