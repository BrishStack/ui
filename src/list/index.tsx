import { bx } from '@brishstack/css/merge';
import { ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import type { Part } from '../internal/part.js';
import { styled } from '../internal/styled.js';

const line = 'flex min-w-0 items-center gap-3 py-2.5';

/** A whole line that is a link, with an arrow at its end. */
function LineLink(props: PartProps<'a'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <li class="min-w-0">
      <Polymorphic
        tag="a"
        {...rest}
        class={bx(
          line,
          'rounded-corner text-ink no-underline outline-none hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
          own.class,
        )}
      >
        {own.children}
        <ChevronRightIcon class="ms-auto size-4.5 shrink-0 text-quiet rtl:-scale-x-100" />
      </Polymorphic>
    </li>
  );
}

export type ListContentProps = Omit<PartProps<'div'>, 'title' | 'children'> & {
  title: Renderable;
  description?: Renderable;
};

/** The words of a line. They take the room there is. */
function Content(props: ListContentProps): Renderable {
  const [own, rest] = splitProps(props, ['title', 'description', 'class']);
  return (
    <div {...rest} class={bx('grid min-w-0 flex-1', own.class)}>
      <span class="truncate font-semibold">{own.title}</span>
      <Show when={own.description}>
        <span class="truncate text-[0.8125rem] text-quiet">{own.description}</span>
      </Show>
    </div>
  );
}

/** Lines of the same kind of thing: people, files, messages. */
export const List = {
  Root: /* @__PURE__ */ styled('ul', 'grid w-full min-w-0 grid-cols-1 divide-y divide-line text-sm text-ink'),
  Item: /* @__PURE__ */ styled('li', line),
  Link: LineLink as Part<'a'>,
  Content,
};
