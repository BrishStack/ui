import { bx } from '@brishstack/css/merge';
import { CheckIcon, ChevronsUpDownIcon } from '@brishstack/icons/jsx';
import { mergeProps, type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Select as Primitive, type SelectRootProps } from '@brishstack/primitives/select';
import { box, off } from '../internal/control.js';
import { list } from '../internal/pointing.js';
import { check, chosen, focused, row } from '../internal/row.js';
import { useThemeScope } from '../theme-scope/index.js';

function Root(props: SelectRootProps): Renderable {
  return <Primitive.Root {...mergeProps({ offset: 6 }, props)} />;
}

/** The button. Without children it shows the chosen option's text, or `placeholder`. */
function Trigger(props: PartProps<'button'> & { placeholder?: string | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['class', 'placeholder', 'children']);
  return (
    <Primitive.Trigger
      {...rest}
      class={bx(
        `${box} ${off} flex items-center gap-2 px-3 py-1 text-start text-sm data-placeholder:text-quiet`,
        own.class,
      )}
    >
      {own.children ?? <Primitive.Value class="min-w-0 flex-1 truncate" placeholder={own.placeholder} />}
      <ChevronsUpDownIcon class="size-4.5 shrink-0 text-quiet" />
    </Primitive.Trigger>
  );
}

function Content(props: PartProps<'div'>): Renderable {
  const scope = useThemeScope();
  const [own, rest] = splitProps(props, ['class']);
  return (
    <Primitive.Content
      {...rest}
      class={bx(
        list,
        'max-h-80 data-[state=open]:animate-[ui-fade-in_120ms_ease-out] motion-reduce:animate-none!',
        scope(),
        own.class,
      )}
    />
  );
}

function Item(props: PartProps<'div'> & { value: string; disabled?: boolean | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.Item {...rest} class={bx(row, focused, chosen, 'hover:bg-soft', own.class)}>
      <span class="min-w-0 flex-1">{own.children}</span>
      <CheckIcon class={check} />
    </Primitive.Item>
  );
}

/** A button that opens a list to choose one value from. Name `Trigger` with a label or `aria-label`. */
export const Select = { Root, Trigger, Value: Primitive.Value, Content, Item };
export type { SelectRootProps };
