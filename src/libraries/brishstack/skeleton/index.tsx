import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';
import * as look from '../../../components/skeleton/look.js';

const Shape = /* @__PURE__ */ styled('div', look.shape);

/**
 * The shape of what is loading: size it with `class`. Screen readers skip it, so put `aria-busy` on
 * the area it fills.
 */
export function Skeleton(props: PartProps<'div'>): Renderable {
  return <Shape aria-hidden="true" {...props} />;
}
