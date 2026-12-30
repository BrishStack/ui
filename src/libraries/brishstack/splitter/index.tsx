import { bx } from '@brishstack/css/merge';
import { MoreVerticalIcon } from '@brishstack/icons/jsx';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Splitter as Primitive, type SplitterRootProps } from '@brishstack/primitives/splitter';
import * as look from '../../../components/splitter/look.js';

function Root(props: SplitterRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

/** One of the two. Tab stops at it only while its content scrolls. */
function Panel(props: PartProps<'div'>): Renderable {
  return <Primitive.Panel {...props} class={bx(look.panel, props.class)} />;
}

/** The bar to drag. Name it with `aria-label`. */
function Handle(props: PartProps<'div'>): Renderable {
  return (
    <Primitive.Handle {...props} class={bx(look.handle, props.class)}>
      <MoreVerticalIcon class={look.handleIcon} />
    </Primitive.Handle>
  );
}

/** Two panels with a bar between them to drag. Give `Root` a height with a class. */
export const Splitter = { Root, Panel, Handle };
export type { SplitterRootProps };
