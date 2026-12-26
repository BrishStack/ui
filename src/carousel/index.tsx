import { bx } from '@brishstack/css/merge';
import { ArrowLeftIcon, ArrowRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type CarouselRootProps, Carousel as Primitive } from '@brishstack/primitives/carousel';
import { buttonClass } from '../button/index.js';

export type CarouselProps = CarouselRootProps & {
  /** Shows a part of the slides beside the current one. Default: yes. */
  peek?: boolean | undefined;
  labels?: { previous?: string | undefined; next?: string | undefined; slides?: string | undefined } | undefined;
};

const arrow = buttonClass({ size: 'sm', class: 'size-8.5 min-h-0 p-0 rtl:[&>svg]:-scale-x-100' });

/** The slides with their arrows and dots. Children are the slides. Name it with `aria-label`. */
function Root(props: CarouselProps): Renderable {
  const [own, rest] = splitProps(props, ['peek', 'labels', 'class', 'children']);
  return (
    <Primitive.Root {...rest} class={bx('grid w-full min-w-0 grid-cols-1 gap-3 text-sm text-ink', own.class)}>
      <Primitive.Viewport
        aria-label={own.labels?.slides ?? 'Slides'}
        role="group"
        class={bx(
          'gap-2.5 rounded-panel [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden',
          (own.peek ?? true) && 'scroll-px-[14%] px-[14%]',
        )}
      >
        {own.children}
      </Primitive.Viewport>
      <div class="flex items-center justify-between gap-3">
        <Primitive.Previous aria-label={own.labels?.previous ?? 'Previous'} class={arrow}>
          <ArrowLeftIcon />
        </Primitive.Previous>
        <Primitive.Dots
          data-part="dots"
          class="flex min-w-0 flex-wrap justify-center gap-1.75 [&>span]:size-2 [&>span]:rounded-[0.25rem] [&>span]:bg-edge [&>span]:transition-[width] [&>span]:duration-150 motion-reduce:[&>span]:transition-none [&>[data-state=active]]:w-5.5 [&>[data-state=active]]:rounded-ee-[min(0.25rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] [&>[data-state=active]]:bg-primary"
        />
        <Primitive.Next aria-label={own.labels?.next ?? 'Next'} class={arrow}>
          <ArrowRightIcon />
        </Primitive.Next>
      </div>
    </Primitive.Root>
  );
}

function Slide(props: PartProps<'div'>): Renderable {
  return (
    <Primitive.Slide
      {...props}
      class={bx(
        'grid min-h-32 min-w-0 place-items-center overflow-hidden rounded-panel bg-soft [&>:is(img,video)]:size-full [&>:is(img,video)]:object-cover',
        props.class,
      )}
    />
  );
}

/** Slides to swipe through or step through. It never moves on its own. */
export const Carousel = { Root, Slide };
