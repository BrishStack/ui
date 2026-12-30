import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';
import * as look from '../../../components/button-group/look.js';

const Group = /* @__PURE__ */ styled('div', look.root);

/** Buttons that belong together, joined into one shape. Name the group with `aria-label`. */
export function ButtonGroup(props: PartProps<'div'>): Renderable {
  return <Group role="group" {...props} />;
}
