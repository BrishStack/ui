import type { VariantProps } from '@brishstack/css/merge';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import * as look from '../../../components/spinner/look.js';

export type SpinnerProps = PartProps<'span'> &
  Omit<VariantProps<typeof look.choices>, 'class' | 'className'> & {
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
      class={look.spinnerClass({ size: own.size, class: own.class })}
    >
      {/* A button sizes the icons in it: this one keeps to its frame. */}
      <svg
        class={look.picture}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <path d={look.drop} opacity=".2" />
        <path d={look.drop} pathLength="100" stroke-dasharray="28 72" class={look.line} />
      </svg>
    </span>
  );
}
