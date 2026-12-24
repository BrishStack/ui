import { bx } from '@brishstack/css/merge';
import { CheckIcon, ChevronsUpDownIcon } from '@brishstack/icons/jsx';
import { mergeProps, type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Select as Primitive, type SelectRootProps } from '@brishstack/primitives/select';
import { panel } from '../internal/pointing.js';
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
        'flex min-h-(--ui-control) w-full items-center gap-2 rounded-control rounded-ee-corner border border-edge bg-surface px-3 py-1 text-start text-sm text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger data-placeholder:text-quiet',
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
        panel,
        'z-50 max-h-80 min-w-[max(8rem,var(--anchor-width,0px))] max-w-[calc(100vw-1rem)] overflow-y-auto p-1.5 data-[state=open]:animate-[ui-fade-in_120ms_ease-out] motion-reduce:animate-none!',
        scope(),
        own.class,
      )}
    />
  );
}

function Item(props: PartProps<'div'> & { value: string; disabled?: boolean | undefined }): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  return (
    <Primitive.Item
      {...rest}
      class={bx(
        'group flex min-h-9 cursor-default items-center gap-2.5 rounded-row px-2.5 py-1 outline-none select-none hover:bg-soft focus:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-disabled:opacity-50 data-[state=checked]:rounded-ee-corner data-[state=checked]:font-semibold',
        own.class,
      )}
    >
      <span class="min-w-0 flex-1">{own.children}</span>
      <CheckIcon class="invisible size-4.5 shrink-0 text-primary-text group-data-[state=checked]:visible" />
    </Primitive.Item>
  );
}

/** A button that opens a list to choose one value from. Name `Trigger` with a label or `aria-label`. */
export const Select = { Root, Trigger, Value: Primitive.Value, Content, Item };
export type { SelectRootProps };
