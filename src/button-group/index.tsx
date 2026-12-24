import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';

const Group = /* @__PURE__ */ styled(
  'div',
  'inline-flex max-w-full *:shrink *:rounded-none *:not-first:-ms-px *:first:rounded-s-control *:last:rounded-e-control *:last:rounded-ee-corner *:hover:z-1 *:focus-visible:z-2 *:relative [&>.btn-primary+.btn-primary]:border-s-on-primary [&>.btn-danger+.btn-danger]:border-s-on-danger',
);

/** Buttons that belong together, joined into one shape. Name the group with `aria-label`. */
export function ButtonGroup(props: PartProps<'div'>): Renderable {
  return <Group role="group" {...props} />;
}
