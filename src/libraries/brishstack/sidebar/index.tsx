import { bx } from '@brishstack/css/merge';
import { createUniqueId, type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import type { Part } from '../internal/part.js';
import { styled } from '../internal/styled.js';
import * as look from '../../../components/sidebar/look.js';

function Group(props: PartProps<'ul'> & { label?: Renderable }): Renderable {
  const id = createUniqueId();
  const [own, rest] = splitProps(props, ['label', 'class']);
  return (
    <div class={look.group}>
      <Show when={own.label}>
        <p id={id} class={look.groupTitle}>
          {own.label}
        </p>
      </Show>
      <ul aria-labelledby={own.label ? id : undefined} {...rest} class={bx(look.groupList, own.class)} />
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
    <li class={look.item}>
      <Polymorphic tag="a" aria-current={own.active ? 'page' : undefined} {...rest} class={bx(look.link, own.class)} />
    </li>
  );
}

/** The links beside an application. Name `Root` with `aria-label`. On a phone, put it in a Sheet. */
export const Sidebar = {
  Root: /* @__PURE__ */ styled('nav', look.root),
  Header: /* @__PURE__ */ styled('div', look.header),
  Group,
  Item: Item as Part<'a', { active?: boolean | undefined }>,
  Badge: /* @__PURE__ */ styled('span', look.badge),
  Footer: /* @__PURE__ */ styled('div', look.footer),
};
