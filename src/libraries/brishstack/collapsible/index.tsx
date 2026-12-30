import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type CollapsibleRootProps, Collapsible as Primitive } from '@brishstack/primitives/collapsible';
import type { Part } from '../internal/part.js';
import { unfold } from '../../../internal/unfold.js';
import * as look from '../../../components/collapsible/look.js';

function Root(props: CollapsibleRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

function Content(props: PartProps<'div'>): Renderable {
  return <Primitive.Content {...props} class={bx(unfold, props.class)} />;
}

/** One part of the page that shows and hides. For several, use an Accordion. */
export const Collapsible = { Root, Trigger: Primitive.Trigger as Part<'button'>, Content };
export type { CollapsibleRootProps };
