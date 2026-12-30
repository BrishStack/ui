import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { RadioGroup as Primitive, type RadioGroupRootProps } from '@brishstack/primitives/radio-group';
import { segment, segments } from '../../../internal/segments.js';
import * as look from '../../../components/segmented-control/look.js';

function Root(props: RadioGroupRootProps): Renderable {
  return <Primitive.Root orientation="horizontal" {...props} class={bx(segments, props.class)} />;
}

function Item(props: PartProps<'button'> & { value: string }): Renderable {
  return <Primitive.Item {...props} class={bx(segment, look.item, props.class)} />;
}

/** One of two to five short choices, such as Day, Week, Month. Name the group with `aria-label`. */
export const SegmentedControl = { Root, Item };
export type { RadioGroupRootProps as SegmentedControlRootProps };
