import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { AspectRatio as Primitive } from '@brishstack/primitives/aspect-ratio';

/** Keeps a picture's or video's place while it loads: `<AspectRatio ratio={16 / 9}><img … /></AspectRatio>`. */
export function AspectRatio(props: PartProps<'div'> & { ratio?: number | undefined }): Renderable {
  return (
    <Primitive
      {...props}
      class={bx(
        'relative grid w-full min-w-0 place-items-center overflow-hidden rounded-panel bg-soft [&>:is(img,video,iframe)]:absolute [&>:is(img,video,iframe)]:inset-0 [&>:is(img,video,iframe)]:size-full [&>:is(img,video,iframe)]:object-cover',
        props.class,
      )}
    />
  );
}
