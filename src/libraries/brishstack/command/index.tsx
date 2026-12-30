import { bx } from '@brishstack/css/merge';
import { SearchIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Command as Primitive } from '@brishstack/primitives/command';
import * as look from '../../../components/command/look.js';

export type CommandRootProps = Parameters<typeof Primitive.Root>[0];

function Root(props: CommandRootProps): Renderable {
  return <Primitive.Root {...props} class={bx(look.root, props.class)} />;
}

/** Where to type. Children go after it, such as a `Kbd` with the key that closes. */
function Input(props: PartProps<'input'>): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <div class={look.field}>
      <SearchIcon class={look.fieldIcon} />
      <Primitive.Input {...rest} class={bx(look.input, own.class)} />
      {own.children}
    </div>
  );
}

function List(props: PartProps<'div'>): Renderable {
  return <Primitive.List {...props} class={bx(look.list, props.class)} />;
}

function Group(props: Parameters<typeof Primitive.Group>[0]): Renderable {
  return <Primitive.Group {...props} class={bx(look.group, props.class)} />;
}

function Item(props: Parameters<typeof Primitive.Item>[0]): Renderable {
  return <Primitive.Item {...props} class={bx(look.item, props.class)} />;
}

function Empty(props: PartProps<'div'>): Renderable {
  return <Primitive.Empty {...props} class={bx(look.empty, props.class)} />;
}

/** Everything an application can do, found by typing. To open it over the page, use a CommandDialog. */
export const Command = { Root, Input, List, Group, Item, Empty };
