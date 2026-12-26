import { bx } from '@brishstack/css/merge';
import { SearchIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Command as Primitive } from '@brishstack/primitives/command';
import { typed } from '../internal/control.js';
import { row } from '../internal/row.js';

export type CommandRootProps = Parameters<typeof Primitive.Root>[0];

function Root(props: CommandRootProps): Renderable {
  return (
    <Primitive.Root
      {...props}
      class={bx(
        'flex w-full min-w-0 flex-col overflow-hidden rounded-panel border border-line bg-surface text-sm text-ink',
        props.class,
      )}
    />
  );
}

/** Where to type. Children go after it, such as a `Kbd` with the key that closes. */
function Input(props: PartProps<'input'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <div class="flex shrink-0 items-center gap-2.5 border-b border-line px-3.5 has-[input:focus-visible]:border-primary">
      <SearchIcon class="size-4.5 shrink-0 text-quiet" />
      <Primitive.Input {...rest} class={bx(`${typed} h-11 min-w-0 flex-1 bg-transparent outline-none`, own.class)} />
      {own.children}
    </div>
  );
}

function List(props: PartProps<'div'>): Renderable {
  return <Primitive.List {...props} class={bx('max-h-80 min-h-0 overflow-y-auto p-1.5', props.class)} />;
}

function Group(props: Parameters<typeof Primitive.Group>[0]): Renderable {
  return (
    <Primitive.Group
      {...props}
      class={bx(
        'not-first:mt-1.5 [&>[data-command-heading]]:px-2.5 [&>[data-command-heading]]:py-1 [&>[data-command-heading]]:text-xs [&>[data-command-heading]]:font-semibold [&>[data-command-heading]]:text-quiet',
        props.class,
      )}
    />
  );
}

function Item(props: Parameters<typeof Primitive.Item>[0]): Renderable {
  return (
    <Primitive.Item
      {...props}
      class={bx(
        row,
        'scroll-my-1.5 data-highlighted:rounded-ee-[min(var(--radius-row),calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] data-highlighted:bg-soft',
        props.class,
      )}
    />
  );
}

function Empty(props: PartProps<'div'>): Renderable {
  return <Primitive.Empty {...props} class={bx('px-4 text-center text-quiet not-empty:py-6', props.class)} />;
}

/** Everything an application can do, found by typing. To open it over the page, use a CommandDialog. */
export const Command = { Root, Input, List, Group, Item, Empty };
