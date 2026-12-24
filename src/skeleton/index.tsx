import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';

const Shape = /* @__PURE__ */ styled(
  'div',
  'h-3 w-full animate-pulse rounded-[min(6px,var(--radius-control))] bg-soft motion-reduce:animate-none',
);

/**
 * The shape of what is loading: size it with `class`. Screen readers skip it, so put `aria-busy` on
 * the area it fills.
 */
export function Skeleton(props: PartProps<'div'>): Renderable {
  return <Shape aria-hidden="true" {...props} />;
}
