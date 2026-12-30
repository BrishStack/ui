import { bx } from '@brishstack/css/merge';
import { ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import type { Part } from '../internal/part.js';
import { styled } from '../internal/styled.js';
import * as look from '../../../components/list/look.js';

/** A whole line that is a link, with an arrow at its end. */
function LineLink(props: PartProps<'a'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <li class={look.linkItem}>
      <Polymorphic tag="a" {...rest} class={bx(look.link, own.class)}>
        {own.children}
        <ChevronRightIcon class={look.linkIcon} />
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
    <div {...rest} class={bx(look.content, own.class)}>
      <span class={look.title}>{own.title}</span>
      <Show when={own.description}>
        <span class={look.description}>{own.description}</span>
      </Show>
    </div>
  );
}

/** Lines of the same kind of thing: people, files, messages. */
export const List = {
  Root: /* @__PURE__ */ styled('ul', look.root),
  Item: /* @__PURE__ */ styled('li', look.line),
  Link: LineLink as Part<'a'>,
  Content,
};
