import { bx } from '@brishstack/css/merge';
import type { Renderable } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { AspectRatio as Primitive } from '@brishstack/primitives/aspect-ratio';
import * as look from '../../../components/aspect-ratio/look.js';

/** Keeps a picture's or video's place while it loads: `<AspectRatio ratio={16 / 9}><img … /></AspectRatio>`. */
export function AspectRatio(props: PartProps<'div'> & { ratio?: number | undefined }): Renderable {
  return <Primitive {...props} class={bx(look.root, props.class)} />;
}
