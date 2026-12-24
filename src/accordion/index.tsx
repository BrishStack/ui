import { bx } from '@brishstack/css/merge';
import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import {
  type AccordionItemProps,
  type AccordionRootProps,
  Accordion as Primitive,
} from '@brishstack/primitives/accordion';
import { unfold } from '../internal/unfold.js';

function Root(props: AccordionRootProps): Renderable {
  return (
    <Primitive.Root
      {...props}
      class={bx('w-full min-w-0 rounded-panel border border-line bg-surface text-sm text-ink', props.class)}
    />
  );
}

function Item(props: AccordionItemProps): Renderable {
  return <Primitive.Item {...props} class={bx('not-first:border-t not-first:border-line', props.class)} />;
}

/** The question, in a heading. `level` is its place in the page's outline: 3 unless you set it. */
function Trigger(props: PartProps<'button'> & { level?: 1 | 2 | 3 | 4 | 5 | 6 | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['level', 'class', 'children']);
  return (
    <Primitive.Header as={`h${own.level ?? 3}`}>
      <Primitive.Trigger
        {...rest}
        class={bx(
          'group flex min-h-11 w-full cursor-pointer items-center justify-between gap-2.5 rounded-panel px-3.5 py-2 text-start font-[550] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50',
          own.class,
        )}
      >
        <span class="min-w-0">{own.children}</span>
        <ChevronDownIcon class="size-4.5 shrink-0 text-quiet transition-transform duration-150 group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

function Content(props: PartProps<'div'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.Content {...rest} class={unfold}>
      <div class={bx('px-3.5 pt-0.5 pb-3.5 text-quiet', own.class)}>{own.children}</div>
    </Primitive.Content>
  );
}

/** Questions whose answers show and hide. One is open at a time; `type="multiple"` lets several be. */
export const Accordion = { Root, Item, Trigger, Content };
export type { AccordionItemProps, AccordionRootProps };
