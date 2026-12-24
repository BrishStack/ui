import { bx } from '@brishstack/css/merge';
import { mergeProps, type Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Tooltip as Primitive, type TooltipProviderProps, type TooltipRootProps } from '@brishstack/primitives/tooltip';
import type { Part } from '../internal/part.js';
import { fade, pointing } from '../internal/pointing.js';
import { useThemeScope } from '../theme-scope/index.js';

function Root(props: TooltipRootProps): Renderable {
  const defaults = { offset: 6, placement: 'top-start' } as const;
  return <Primitive.Root {...mergeProps(defaults, props)} />;
}

function Content(props: PartProps<'div'>): Renderable {
  const scope = useThemeScope();
  return (
    <Primitive.Content
      {...props}
      class={bx(
        pointing,
        fade,
        'z-50 flex w-max max-w-[min(20rem,calc(100vw-1rem))] items-center gap-2 rounded-control bg-ink px-2.75 py-1.5 text-[0.8125rem] text-canvas',
        scope(),
        props.class,
      )}
    />
  );
}

/** A few words about a control, on hover and focus. Touch does not show it, so say nothing only here. */
export const Tooltip = { Provider: Primitive.Provider, Root, Trigger: Primitive.Trigger as Part<'button'>, Content };
export type { TooltipProviderProps, TooltipRootProps };
