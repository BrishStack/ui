import { bx } from '@brishstack/css/merge';
import { ArrowLeftIcon, ArrowRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type CarouselRootProps, Carousel as Primitive } from '@brishstack/primitives/carousel';
import * as look from '../../../components/carousel/look.js';

export type CarouselProps = CarouselRootProps & {
  /** Shows a part of the slides beside the current one. Default: yes. */
  peek?: boolean | undefined;
  labels?: { previous?: string | undefined; next?: string | undefined; slides?: string | undefined } | undefined;
};

/** The slides with their arrows and dots. Children are the slides. Name it with `aria-label`. */
function Root(props: CarouselProps): Renderable {
  const [own, rest] = splitProps(props, ['peek', 'labels', 'class', 'children']);
  return (
    <Primitive.Root {...rest} class={bx(look.root, own.class)}>
      <Primitive.Viewport
        aria-label={own.labels?.slides ?? 'Slides'}
        role="group"
        class={bx(look.viewport, (own.peek ?? true) && look.peek)}
      >
        {own.children}
      </Primitive.Viewport>
      <div class={look.controls}>
        <Primitive.Previous aria-label={own.labels?.previous ?? 'Previous'} class={look.arrow}>
          <ArrowLeftIcon />
        </Primitive.Previous>
        <Primitive.Dots data-part="dots" class={look.dots} />
        <Primitive.Next aria-label={own.labels?.next ?? 'Next'} class={look.arrow}>
          <ArrowRightIcon />
        </Primitive.Next>
      </div>
    </Primitive.Root>
  );
}

function Slide(props: PartProps<'div'>): Renderable {
  return <Primitive.Slide {...props} class={bx(look.slide, props.class)} />;
}

/** Slides to swipe through or step through. It never moves on its own. */
export const Carousel = { Root, Slide };
