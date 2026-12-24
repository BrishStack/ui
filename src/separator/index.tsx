import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import { Separator as Primitive, type SeparatorProps } from '@brishstack/primitives/separator';

/** A line between groups. */
export function Separator(props: SeparatorProps): Renderable {
  return (
    <Primitive
      {...props}
      class={bx(
        'shrink-0 bg-line data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch',
        props.class,
      )}
    />
  );
}
export type { SeparatorProps };
