import { type VariantProps, variants } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';

const looks = { size: { sm: 'size-4 stroke-3', md: 'size-5.5 stroke-[2.6]', lg: 'size-8.5 stroke-[2.2]' } };
const spinnerClass = variants({
  base: 'inline-block shrink-0 rtl:-scale-x-100',
  variants: looks,
  defaultVariants: { size: 'md' },
});
/** The shape of our buttons: round, with one crisp corner. */
const drop = 'M12 3a9 9 0 0 1 9 9v6.5a2.5 2.5 0 0 1-2.5 2.5H12a9 9 0 0 1 0-18z';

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
    >
      {/* A button sizes the icons in it: this one keeps to its frame. */}
      <svg
        class="block size-full!"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d={drop} opacity=".2" />
        <path
          d={drop}
          pathLength="100"
          stroke-dasharray="28 72"
          class="animate-[ui-run_1.1s_linear_infinite] motion-reduce:animate-[ui-run_3s_linear_infinite]"
        />
      </svg>
    </span>
  );
}
