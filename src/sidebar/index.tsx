import { bx } from '@brishstack/css/merge';
import { createUniqueId, type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import { place } from '../internal/current.js';
import type { Part } from '../internal/part.js';
import { styled } from '../internal/styled.js';

function Group(props: PartProps<'ul'> & { label?: Renderable }): Renderable {
  const id = createUniqueId();
  const [own, rest] = splitProps(props, ['label', 'class']);
  return (
    <div class="grid grid-cols-1 gap-0.75">
      <Show when={own.label}>
        <p id={id} class="px-2.5 py-1 text-xs font-semibold text-quiet">
          {own.label}
        </p>
      </Show>
      <ul aria-labelledby={own.label ? id : undefined} {...rest} class={bx('grid grid-cols-1 gap-0.75', own.class)} />
    </div>
  );
}

export type SidebarItemProps = PartProps<'a'> & {
  /** This is the page you are on. */
  active?: boolean | undefined;
};

function Item(props: SidebarItemProps): Renderable {
  const [own, rest] = splitProps(props, ['active', 'class']);
  return (
    <li class="min-w-0">
      <Polymorphic
        tag="a"
        aria-current={own.active ? 'page' : undefined}
        {...rest}
        class={bx(
          place,
          'flex min-h-8.5 min-w-0 items-center gap-2.5 px-2.5 py-1 aria-[current=page]:font-semibold',
          own.class,
        )}
      />
    </li>
  );
}

/** The links beside an application. Name `Root` with `aria-label`. On a phone, put it in a Sheet. */
export const Sidebar = {
  Root: /* @__PURE__ */ styled(
    'nav',
    'flex w-60 max-w-full min-w-0 flex-col gap-3 overflow-y-auto rounded-panel border border-line bg-surface p-3 text-sm text-ink',
  ),
  Header: /* @__PURE__ */ styled('div', 'flex items-center gap-2.5 px-2.5 py-0.5 text-base font-semibold'),
  Group,
  Item: Item as Part<'a', { active?: boolean | undefined }>,
  Badge: /* @__PURE__ */ styled('span', 'ms-auto text-[0.8125rem] font-normal tabular-nums'),
  Footer: /* @__PURE__ */ styled('div', 'mt-auto flex items-center gap-2.5 px-2.5 pt-2'),
};
