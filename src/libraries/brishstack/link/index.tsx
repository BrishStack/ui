import { bx } from '@brishstack/css/merge';
import { ExternalLinkIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Polymorphic } from '@brishstack/primitives/internal';
import { VisuallyHidden } from '@brishstack/primitives/visually-hidden';
import * as look from '../../../components/link/look.js';

export type LinkProps = PartProps<'a'> & {
  /** Opens a new tab, and says so. */
  external?: boolean | undefined;
  /** What screen readers hear after an external link. Default `'(opens in a new tab)'`. */
  externalLabel?: string | undefined;
};

/** Goes somewhere. For something that happens on this page, use a Button. */
export function Link(props: LinkProps): Renderable {
  const [own, rest] = splitProps(props, ['external', 'externalLabel', 'class', 'children']);
  return (
    <Polymorphic
      tag="a"
      target={own.external ? '_blank' : undefined}
      rel={own.external ? 'noopener noreferrer' : undefined}
      {...rest}
      class={bx(look.root, own.class)}
    >
      {own.children}
      <Show when={own.external}>
        <ExternalLinkIcon class={look.icon} />
        <VisuallyHidden> {own.externalLabel ?? '(opens in a new tab)'}</VisuallyHidden>
      </Show>
    </Polymorphic>
  );
}
