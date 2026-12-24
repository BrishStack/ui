import { bx } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';

export type TimelineItemProps = Omit<PartProps<'li'>, 'title'> & {
  title: Renderable;
  time?: Renderable;
  /** Where things stand now. */
  current?: boolean | undefined;
};

/** One thing that happened. Children go under its title and time. */
function Item(props: TimelineItemProps): Renderable {
  const [own, rest] = splitProps(props, ['title', 'time', 'current', 'class', 'children']);
  return (
    <li
      aria-current={own.current ? 'true' : undefined}
      {...rest}
      class={bx(
        'relative grid min-w-0 ps-6.5 pb-4 last:pb-0 before:absolute before:start-0.75 before:top-1.25 before:size-2.5 before:rounded-full before:bg-edge not-last:after:absolute not-last:after:start-1.75 not-last:after:top-5 not-last:after:-bottom-px not-last:after:w-0.5 not-last:after:bg-line aria-[current=true]:before:bg-primary aria-[current=true]:before:ring-3 aria-[current=true]:before:ring-soft',
        own.class,
      )}
    >
      <span class="font-semibold">{own.title}</span>
      <Show when={own.time}>
        <span class="text-[0.8125rem] text-quiet">{own.time}</span>
      </Show>
      {own.children}
    </li>
  );
}

/** What happened, in order. */
export const Timeline = {
  Root: /* @__PURE__ */ styled('ol', 'grid w-full min-w-0 grid-cols-1 text-sm text-ink'),
  Item,
};
