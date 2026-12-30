import { bx } from '@brishstack/css/merge';
import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import {
  type AccordionItemProps,
  type AccordionRootProps,
  Accordion as Primitive,
} from '@brishstack/primitives/accordion';
import { unfold } from '../../../internal/unfold.js';
import * as look from '../../../components/accordion/look.js';

function Root(props: AccordionRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

function Item(props: AccordionItemProps): Renderable {
  return <Primitive.Item {...props} class={bx(look.item, props.class)} />;
}

/** The question, in a heading. `level` is its place in the page's outline: 3 unless you set it. */
function Trigger(props: PartProps<'button'> & { level?: 1 | 2 | 3 | 4 | 5 | 6 | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['level', 'class', 'children']);
  return (
    <Primitive.Header as={`h${own.level ?? 3}`}>
      <Primitive.Trigger {...rest} class={bx(look.trigger, own.class)}>
        <span class={look.triggerText}>{own.children}</span>
        <ChevronDownIcon class={look.triggerIcon} />
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

function Content(props: PartProps<'div'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.Content {...rest} class={unfold}>
      <div class={bx(look.content, own.class)}>{own.children}</div>
    </Primitive.Content>
  );
}

/** Questions whose answers show and hide. One is open at a time; `type="multiple"` lets several be. */
export const Accordion = { Root, Item, Trigger, Content };
export type { AccordionItemProps, AccordionRootProps };
