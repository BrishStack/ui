import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import { Separator as Primitive, type SeparatorProps } from '@brishstack/primitives/separator';
import * as look from '../../../components/separator/look.js';

/** A line between groups. */
export function Separator(props: SeparatorProps): Renderable {
  return <Primitive {...props} class={bx(look.root, props.class)} />;
}
export type { SeparatorProps };
