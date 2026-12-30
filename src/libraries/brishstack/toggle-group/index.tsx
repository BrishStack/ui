import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { ToggleGroup as Primitive, type ToggleGroupRootProps } from '@brishstack/primitives/toggle-group';
import { segment, segments } from '../../../internal/segments.js';

function Root(props: ToggleGroupRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(segments, props.class)} />;
}

function Item(props: PartProps<'button'> & { value: string }): Renderable {
  return <Primitive.Item {...props} class={bx(segment, props.class)} />;
}

/** Related on and off buttons, such as text alignment. Name the group and each icon with `aria-label`. */
export const ToggleGroup = { Root, Item };
export type { ToggleGroupRootProps };
