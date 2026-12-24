import { bx } from '@brishstack/css/merge';
import { mergeProps, type Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type HoverCardRootProps, HoverCard as Primitive } from '@brishstack/primitives/hover-card';
import type { Part } from '../internal/part.js';
import { fade, panel } from '../internal/pointing.js';
import { useThemeScope } from '../theme-scope/index.js';

function Root(props: HoverCardRootProps): Renderable {
  const defaults = { offset: 6, placement: 'bottom-start' } as const;
  return <Primitive.Root {...mergeProps(defaults, props)} />;
}

function Content(props: PartProps<'div'>): Renderable {
  const scope = useThemeScope();
  return (
    <Primitive.Content
      {...props}
      class={bx(panel, fade, 'z-50 grid w-72 max-w-[calc(100vw-1rem)] gap-3 p-3.5', scope(), props.class)}
    />
  );
}

/** A preview of where a link goes. A shortcut only: the page behind the link must say the same. */
export const HoverCard = { Root, Trigger: Primitive.Trigger as Part<'a'>, Content };
export type { HoverCardRootProps };
