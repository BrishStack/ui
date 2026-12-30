import { bx } from '@brishstack/css/merge';
import { ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import type { Part } from '../internal/part.js';
import * as look from '../../../components/breadcrumb/look.js';

function Root(props: PartProps<'nav'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <nav aria-label="Breadcrumb" {...rest} class={bx(look.root, own.class)}>
      <ol class={look.list}>{own.children}</ol>
    </nav>
  );
}

/** Any other step on the way, such as a menu with the ones left out. An arrow follows it. */
function Item(props: PartProps<'li'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <li {...rest} class={bx(look.item, own.class)}>
      {own.children}
      <ChevronRightIcon class={look.icon} />
    </li>
  );
}

function StepLink(props: PartProps<'a'>): Renderable {
  const [own, rest] = splitProps(props, ['class']);
  return (
    <Item>
      <Polymorphic tag="a" {...rest} class={bx(look.link, own.class)} />
    </Item>
  );
}

/** The page you are on, last. */
function Page(props: PartProps<'span'>): Renderable {
  const [own, rest] = splitProps(props, ['class']);
  return (
    <li class={look.page}>
      <span aria-current="page" {...rest} class={bx(look.current, own.class)} />
    </li>
  );
}

/** Where this page is in the site, and the way back up. */
export const Breadcrumb = { Root, Item, Link: StepLink as Part<'a'>, Page };
