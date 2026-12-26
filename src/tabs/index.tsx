import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Tabs as Primitive, type TabsRootProps } from '@brishstack/primitives/tabs';

function Root(props: TabsRootProps): Renderable {
  return (
    <Primitive.Root
      {...props}
      class={bx(
        'grid w-full min-w-0 grid-cols-1 gap-3 data-[orientation=vertical]:grid-cols-[auto_1fr] data-[orientation=vertical]:gap-5',
        props.class,
      )}
    />
  );
}

/** The row of tabs. It scrolls sideways when there are more than fit. */
function List(props: PartProps<'div'>): Renderable {
  return (
    <Primitive.List
      {...props}
      class={bx(
        'flex min-w-0 gap-1 overflow-x-auto border-b border-line data-[orientation=vertical]:flex-col data-[orientation=vertical]:border-e data-[orientation=vertical]:border-b-0',
        props.class,
      )}
    />
  );
}

function Trigger(props: PartProps<'button'> & { value: string }): Renderable {
  return (
    <Primitive.Trigger
      {...props}
      class={bx(
        'inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-2 rounded-t-control border-b-2 border-transparent px-3.25 text-sm font-[550] text-quiet outline-none hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=active]:rounded-es-control data-[state=active]:rounded-ee-corner data-[state=active]:border-primary data-[state=active]:bg-soft data-[state=active]:text-primary-text [&_svg]:size-4.5',
        props.class,
      )}
    />
  );
}

function Content(props: PartProps<'div'> & { value: string }): Renderable {
  return (
    <Primitive.Content
      {...props}
      class={bx(
        'min-w-0 rounded-corner text-sm outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring',
        props.class,
      )}
    />
  );
}

/** Panels in one place, one at a time. Name `List` with `aria-label`. */
export const Tabs = { Root, List, Trigger, Content };
export type { TabsRootProps };
