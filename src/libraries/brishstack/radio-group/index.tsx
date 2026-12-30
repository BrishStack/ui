import { bx } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { RadioGroup as Primitive, type RadioGroupRootProps } from '@brishstack/primitives/radio-group';
import * as look from '../../../components/radio-group/look.js';

function Root(props: RadioGroupRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

export type RadioGroupItemProps = PartProps<'button'> & {
  value: string;
  /** A quiet line under the choice. */
  description?: Renderable;
  /** Without the border: for a long list of short choices. */
  plain?: boolean | undefined;
};

function Item(props: RadioGroupItemProps): Renderable {
  const [own, rest] = splitProps(props, ['class', 'description', 'plain', 'children']);
  return (
    <Primitive.Item {...rest} class={bx(look.item, own.plain ? look.plain : look.card, own.class)}>
      <span aria-hidden="true" class={look.circle}>
        <Primitive.Indicator class={look.dot} />
      </span>
      <span class={look.words}>
        <span class={own.description === undefined ? undefined : look.title}>{own.children}</span>
        <Show when={own.description}>
          <span class={look.description}>{own.description}</span>
        </Show>
      </span>
    </Primitive.Item>
  );
}

/** One choice of a few, all in view. Name the group with `aria-label`. */
export const RadioGroup = { Root, Item };
export type { RadioGroupRootProps };
