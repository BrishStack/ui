import { type VariantProps, variants } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';

const looks = { size: { sm: 'size-4 border-2', md: 'size-5.5 border-3', lg: 'size-8.5 border-3' } };
const spinnerClass = variants({
  base: 'inline-block shrink-0 animate-spin rounded-full rounded-ee-corner border-current border-b-transparent border-l-transparent',
  variants: looks,
  defaultVariants: { size: 'md' },
});

export type SpinnerProps = PartProps<'span'> &
  Omit<VariantProps<typeof looks>, 'class' | 'className'> & {
    /** What screen readers say. Empty, when text beside it already says so. Default `'Loading'`. */
    label?: string | undefined;
  };

/** Something is under way, and nobody knows for how long. */
export function Spinner(props: SpinnerProps): Renderable {
  const [own, rest] = splitProps(props, ['size', 'class', 'label']);
  const label = () => own.label ?? 'Loading';
  return (
    // biome-ignore lint/a11y/useAriaPropsSupportedByRole: named only while it has the role.
    <span
      role={label() ? 'status' : undefined}
      aria-label={label() || undefined}
      aria-hidden={label() ? undefined : 'true'}
      {...rest}
      class={spinnerClass({ size: own.size, class: own.class })}
    />
  );
}
