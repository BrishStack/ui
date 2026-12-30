import { bx } from '@brishstack/css/merge';
import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { mergeRefs } from '@brishstack/primitives/internal';
import { NavigationMenu as Primitive } from '@brishstack/primitives/navigation-menu';
import type { Part } from '../internal/part.js';
import * as look from '../../../components/navigation-menu/look.js';

type RootProps = Parameters<typeof Primitive.Root>[0];

function Root(props: RootProps): Renderable {
  // On a phone the panels are as wide as this; on wider screens they hang from their own button.
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

function List(props: PartProps<'ul'>): Renderable {
  return <Primitive.List {...props} class={bx(look.list, props.class)} />;
}

function Item(props: Parameters<typeof Primitive.Item>[0]): Renderable {
  return <Primitive.Item {...props} class={bx(look.item, props.class)} />;
}

function Trigger(props: PartProps<'button'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.Trigger {...rest} class={bx(look.trigger, own.class)}>
      {own.children}
      <ChevronDownIcon class={look.triggerIcon} />
    </Primitive.Trigger>
  );
}

function Link(props: PartProps<'a'> & { active?: boolean | undefined }): Renderable {
  return <Primitive.Link {...props} class={bx(look.entry, props.class)} />;
}

/**
 * The panel. It is placed by CSS, not `position: fixed`, because site headers are often blurred, and
 * a blurred element moves what is fixed inside it.
 */
function Content(props: PartProps<'div'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'ref']);
  const stayOnScreen = (el: HTMLElement) => {
    // Measured once it is on the page; it closes when the pointer or the focus leaves, so once is enough.
    requestAnimationFrame(() => {
      const { left, right } = el.getBoundingClientRect();
      const over = Math.max(0, right - document.documentElement.clientWidth + 8);
      const under = Math.min(0, left - 8);
      // With the smaller move last: a panel wider than the screen shows its start.
      if (over || under) el.style.translate = `${under ? -under : -Math.min(over, left - 8)}px 0`;
    });
  };
  return (
    <Primitive.Content
      {...rest}
      ref={mergeRefs<HTMLElement>(own.ref as never, stayOnScreen)}
      class={bx(look.content, own.class)}
    />
  );
}

export type NavigationMenuCardProps = Omit<PartProps<'a'>, 'title'> & {
  active?: boolean | undefined;
  title: Renderable;
  description?: Renderable;
};

/** A link in a panel, with a line about where it goes. */
function CardLink(props: NavigationMenuCardProps): Renderable {
  const [own, rest] = splitProps(props, ['title', 'description', 'class']);
  return (
    <Primitive.Link {...rest} class={bx(look.card, own.class)}>
      <span class={look.cardTitle}>{own.title}</span>
      <Show when={own.description}>
        <span class={look.cardText}>{own.description}</span>
      </Show>
    </Primitive.Link>
  );
}

/** The links at the top of a website, some with a panel. Name `Root` with `aria-label`. */
export const NavigationMenu = {
  Root,
  List,
  Item,
  Trigger,
  Content,
  Link: Link as Part<'a', { active?: boolean | undefined }>,
  Card: CardLink as Part<'a', Pick<NavigationMenuCardProps, 'active' | 'title' | 'description'>>,
};
