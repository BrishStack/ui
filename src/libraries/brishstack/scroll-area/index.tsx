import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { ScrollArea as Primitive } from '@brishstack/primitives/scroll-area';
import * as look from '../../../components/scroll-area/look.js';

/** A box that scrolls, by keyboard too. Give it a height with a class, and a name with `aria-label`. */
export function ScrollArea(props: PartProps<'div'>): Renderable {
  return <Primitive {...props} class={bx(look.root, props.class)} />;
}
