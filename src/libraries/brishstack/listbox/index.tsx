import { bx } from '@brishstack/css/merge';
import { CheckIcon } from '@brishstack/icons/jsx';
import { createContext, type Renderable, Show, splitProps, useContext } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type ListboxRootProps, Listbox as Primitive } from '@brishstack/primitives/listbox';
import { check, chosen, focused, row } from '../../../internal/row.js';
import * as look from '../../../components/listbox/look.js';

const MultipleContext = /* @__PURE__ */ createContext<() => boolean>(() => false);

function Root(props: ListboxRootProps): Renderable {
  return (
    <MultipleContext.Provider value={() => props.type === 'multiple'}>
      <Primitive.Root {...props} class={bx(look.root, props.class)} />
    </MultipleContext.Provider>
  );
}

function Item(props: PartProps<'div'> & { value: string; disabled?: boolean | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  const multiple = useContext(MultipleContext);
  return (
    <Primitive.Item {...rest} class={bx(row, focused, !multiple() && chosen, look.item, own.class)}>
      <Show when={multiple()}>
        <span data-part="box" class={look.box}>
          <CheckIcon class={look.check} />
        </span>
      </Show>
      {own.children}
      <Show when={!multiple()}>
        <CheckIcon class={check} />
      </Show>
    </Primitive.Item>
  );
}

/** A list that is always open, to choose one or, with `type="multiple"`, several. Name it with `aria-label`. */
export const Listbox = { Root, Item };
export type { ListboxRootProps };
