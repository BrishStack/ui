import { bx } from '@brishstack/css/merge';
import { mergeProps, type Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type PopoverRootProps, Popover as Primitive } from '@brishstack/primitives/popover';
import type { Part } from '../internal/part.js';
import { fade, panel } from '../internal/pointing.js';
import { useThemeScope } from '../theme-scope/index.js';

function Root(props: PopoverRootProps): Renderable {
  const defaults = { offset: 6, placement: 'bottom-start' } as const;
  return <Primitive.Root {...mergeProps(defaults, props)} />;
}

function Content(props: PartProps<'div'>): Renderable {
  const scope = useThemeScope();
  return (
    <Primitive.Content
      {...props}
      class={bx(
        panel,
        fade,
        'z-50 grid max-h-[calc(100dvh-1rem)] w-80 max-w-[calc(100vw-1rem)] gap-3 overflow-y-auto p-3.5',
        scope(),
        props.class,
      )}
    />
  );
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
