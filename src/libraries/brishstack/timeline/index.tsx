import { bx } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { styled } from '../internal/styled.js';
import * as look from '../../../components/timeline/look.js';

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
    <li aria-current={own.current ? 'true' : undefined} {...rest} class={bx(look.item, own.class)}>
      <span class={look.title}>{own.title}</span>
      <Show when={own.time}>
        <span class={look.time}>{own.time}</span>
      </Show>
      {own.children}
    </li>
  );
}

/** What happened, in order. */
export const Timeline = {
  Root: /* @__PURE__ */ styled('ol', look.root),
  Item,
};
