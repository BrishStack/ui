import { bx } from '@brishstack/css/merge';
import { CheckIcon } from '@brishstack/icons/jsx';
import { createContext, type Renderable, Show, splitProps, useContext } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type ListboxRootProps, Listbox as Primitive } from '@brishstack/primitives/listbox';
import { check, chosen, focused, row } from '../internal/row.js';

const MultipleContext = /* @__PURE__ */ createContext<() => boolean>(() => false);

function Root(props: ListboxRootProps): Renderable {
  return (
    <MultipleContext.Provider value={() => props.type === 'multiple'}>
      <Primitive.Root
        {...props}
        class={bx(
          'grid w-full min-w-0 grid-cols-1 content-start overflow-y-auto rounded-panel border border-line bg-surface p-1.5 text-sm text-ink aria-disabled:opacity-50',
          props.class,
        )}
      />
    </MultipleContext.Provider>
  );
}

function Item(props: PartProps<'div'> & { value: string; disabled?: boolean | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  const multiple = useContext(MultipleContext);
  return (
    <Primitive.Item {...rest} class={bx(row, focused, !multiple() && chosen, 'hover:bg-soft', own.class)}>
      <Show when={multiple()}>
        <span
          data-part="box"
          class="grid size-5 shrink-0 place-items-center rounded-[min(6px,var(--radius-control))] border border-edge bg-surface text-on-primary group-data-[state=checked]:rounded-ee-[min(6px,var(--radius-corner))] group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary"
        >
          <CheckIcon class="invisible size-4! stroke-[2.5] group-data-[state=checked]:visible" />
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
