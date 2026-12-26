import { bx } from '@brishstack/css/merge';
import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { mergeRefs } from '@brishstack/primitives/internal';
import { NavigationMenu as Primitive } from '@brishstack/primitives/navigation-menu';
import { place } from '../internal/current.js';
import type { Part } from '../internal/part.js';

type RootProps = Parameters<typeof Primitive.Root>[0];

function Root(props: RootProps): Renderable {
  // On a phone the panels are as wide as this; on wider screens they hang from their own button.
  return <Primitive.Root {...props} class={bx('relative w-full min-w-0 text-sm text-ink', props.class)} />;
}

function List(props: PartProps<'ul'>): Renderable {
  return <Primitive.List {...props} class={bx('flex flex-wrap items-center gap-1.5', props.class)} />;
}

function Item(props: Parameters<typeof Primitive.Item>[0]): Renderable {
  return <Primitive.Item {...props} class={bx('sm:relative', props.class)} />;
}

const entry = `${place} inline-flex min-h-9 items-center gap-1.5 px-3 font-[550]`;

function Trigger(props: PartProps<'button'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.Trigger
      {...rest}
      class={bx(entry, 'group cursor-pointer data-[state=open]:rounded-ee-corner data-[state=open]:bg-soft', own.class)}
    >
      {own.children}
      <ChevronDownIcon class="transition-transform duration-150 group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
    </Primitive.Trigger>
  );
}

function Link(props: PartProps<'a'> & { active?: boolean | undefined }): Renderable {
  return <Primitive.Link {...props} class={bx(entry, props.class)} />;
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
      class={bx(
        'absolute start-0 top-full z-50 mt-1.5 grid w-full animate-[ui-fade-in_120ms_ease-out] gap-1 rounded-panel rounded-ss-[min(var(--radius-panel),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] border border-line bg-surface p-2 shadow-xl motion-reduce:animate-none! sm:w-max sm:max-w-[calc(100vw-1rem)]',
        own.class,
      )}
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
    <Primitive.Link {...rest} class={bx(place, 'grid content-start gap-0.5 px-3 py-2.5', own.class)}>
      <span class="font-semibold">{own.title}</span>
      <Show when={own.description}>
        <span class="text-[0.8125rem] text-quiet">{own.description}</span>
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
