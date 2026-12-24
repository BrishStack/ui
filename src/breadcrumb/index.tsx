import { bx } from '@brishstack/css/merge';
import { ChevronRightIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import type { Part } from '../internal/part.js';

function Root(props: PartProps<'nav'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <nav aria-label="Breadcrumb" {...rest} class={bx('min-w-0 text-sm', own.class)}>
      <ol class="flex flex-wrap items-center gap-1.75">{own.children}</ol>
    </nav>
  );
}

/** Any other step on the way, such as a menu with the ones left out. An arrow follows it. */
function Item(props: PartProps<'li'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <li {...rest} class={bx('flex min-w-0 items-center gap-1.75', own.class)}>
      {own.children}
      <ChevronRightIcon class="size-3.75 shrink-0 text-quiet rtl:-scale-x-100" />
    </li>
  );
}

function StepLink(props: PartProps<'a'>): Renderable {
  const [own, rest] = splitProps(props, ['class']);
  return (
    <Item>
      <Polymorphic
        tag="a"
        {...rest}
        class={bx(
          'min-w-0 rounded-corner text-quiet no-underline outline-offset-2 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-ring',
          own.class,
        )}
      />
    </Item>
  );
}

/** The page you are on, last. */
function Page(props: PartProps<'span'>): Renderable {
  const [own, rest] = splitProps(props, ['class']);
  return (
    <li class="min-w-0">
      <span aria-current="page" {...rest} class={bx('font-semibold', own.class)} />
    </li>
  );
}

/** Where this page is in the site, and the way back up. */
export const Breadcrumb = { Root, Item, Link: StepLink as Part<'a'>, Page };
