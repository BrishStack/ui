import { bx } from '@brishstack/css/merge';
import { MoreVerticalIcon } from '@brishstack/icons/jsx';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Splitter as Primitive, type SplitterRootProps } from '@brishstack/primitives/splitter';

function Root(props: SplitterRootProps): Renderable {
  return (
    <Primitive.Root
      {...props}
      class={bx('w-full min-w-0 overflow-hidden rounded-panel border border-line text-sm', props.class)}
    />
  );
}

/** One of the two. Tab stops at it only while its content scrolls. */
function Panel(props: PartProps<'div'>): Renderable {
  return (
    <Primitive.Panel
      {...props}
      class={bx('focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring', props.class)}
    />
  );
}

/** The bar to drag. Name it with `aria-label`. */
function Handle(props: PartProps<'div'>): Renderable {
  return (
    <Primitive.Handle
      {...props}
      class={bx(
        'group grid shrink-0 touch-none place-items-center bg-soft text-quiet select-none hover:bg-line focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[orientation=vertical]:w-3.5 aria-[orientation=vertical]:cursor-col-resize aria-[orientation=horizontal]:h-3.5 aria-[orientation=horizontal]:cursor-row-resize',
        props.class,
      )}
    >
      <MoreVerticalIcon class="size-3.5 group-aria-[orientation=horizontal]:rotate-90" />
    </Primitive.Handle>
  );
}

/** Two panels with a bar between them to drag. Give `Root` a height with a class. */
export const Splitter = { Root, Panel, Handle };
export type { SplitterRootProps };
