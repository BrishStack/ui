import { bx } from '@brishstack/css/merge';
import { mergeProps, type Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type PopoverRootProps, Popover as Primitive } from '@brishstack/primitives/popover';
import type { Part } from '../internal/part.js';
import { useThemeScope } from '../theme-scope/index.js';
import * as look from '../../../components/popover/look.js';

function Root(props: PopoverRootProps): Renderable {
  const defaults = { offset: 6, placement: 'bottom-start' } as const;
  return <Primitive.Root {...mergeProps(defaults, props)} />;
}

function Content(props: PartProps<'div'>): Renderable {
  const scope = useThemeScope();
  return <Primitive.Content {...props} class={bx(look.content, scope(), props.class)} />;
}

/** A small panel beside a button, for a few controls. Named by its trigger, or with `aria-label`. */
export const Popover = {
  Root,
  Trigger: Primitive.Trigger as Part<'button'>,
  Anchor: Primitive.Anchor,
  Content,
  Close: Primitive.Close as Part<'button'>,
};
export type { PopoverRootProps };
