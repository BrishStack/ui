import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { ScrollArea as Primitive } from '@brishstack/primitives/scroll-area';

/** A box that scrolls, by keyboard too. Give it a height with a class, and a name with `aria-label`. */
export function ScrollArea(props: PartProps<'div'>): Renderable {
  return (
    <Primitive
      {...props}
      class={bx(
        'min-w-0 overscroll-contain rounded-panel border border-line text-sm [scrollbar-color:var(--color-edge)_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
        props.class,
      )}
    />
  );
}
