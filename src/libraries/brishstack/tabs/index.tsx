import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Tabs as Primitive, type TabsRootProps } from '@brishstack/primitives/tabs';
import * as look from '../../../components/tabs/look.js';

function Root(props: TabsRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

/** The row of tabs. It scrolls sideways when there are more than fit. */
function List(props: PartProps<'div'>): Renderable {
  return <Primitive.List {...props} class={bx(look.list, props.class)} />;
}

function Trigger(props: PartProps<'button'> & { value: string }): Renderable {
  return <Primitive.Trigger {...props} class={bx(look.trigger, props.class)} />;
}

function Content(props: PartProps<'div'> & { value: string }): Renderable {
  return <Primitive.Content {...props} class={bx(look.content, props.class)} />;
}

/** Panels in one place, one at a time. Name `List` with `aria-label`. */
export const Tabs = { Root, List, Trigger, Content };
export type { TabsRootProps };
