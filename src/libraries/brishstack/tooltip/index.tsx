import { bx } from '@brishstack/css/merge';
import { mergeProps, type Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Tooltip as Primitive, type TooltipProviderProps, type TooltipRootProps } from '@brishstack/primitives/tooltip';
import type { Part } from '../internal/part.js';
import { useThemeScope } from '../theme-scope/index.js';
import * as look from '../../../components/tooltip/look.js';

function Root(props: TooltipRootProps): Renderable {
  const defaults = { offset: 6, placement: 'top-start' } as const;
  return <Primitive.Root {...mergeProps(defaults, props)} />;
}

function Content(props: PartProps<'div'>): Renderable {
  const scope = useThemeScope();
  return <Primitive.Content {...props} class={bx(look.content, scope(), props.class)} />;
}

/** A few words about a control, on hover and focus. Touch does not show it, so say nothing only here. */
export const Tooltip = { Provider: Primitive.Provider, Root, Trigger: Primitive.Trigger as Part<'button'>, Content };
export type { TooltipProviderProps, TooltipRootProps };
