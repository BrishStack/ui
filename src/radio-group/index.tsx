import { bx } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { RadioGroup as Primitive, type RadioGroupRootProps } from '@brishstack/primitives/radio-group';

function Root(props: RadioGroupRootProps): Renderable {
  return (
    <Primitive.Root
      {...props}
      class={bx('grid w-full gap-2.5 data-[orientation=horizontal]:grid-flow-col', props.class)}
    />
  );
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
    <Primitive.Item
      {...rest}
      class={bx(
        'group relative flex min-w-0 cursor-pointer items-start gap-3 rounded-control bg-surface text-start text-sm text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50',
        own.plain
          ? 'bg-transparent py-0.5'
          : 'border border-edge px-3 py-2.5 hover:bg-soft data-[state=checked]:rounded-ee-corner data-[state=checked]:border-primary data-[state=checked]:inset-ring data-[state=checked]:inset-ring-primary',
        own.class,
      )}
    >
      <span
        aria-hidden="true"
        class="grid size-5 shrink-0 place-items-center rounded-[0.625rem] border border-edge bg-surface group-data-[state=checked]:rounded-ee-[min(0.625rem,calc(var(--radius-corner)_+_max(0px,var(--radius-corner)_-_var(--radius-control)_+_0.01px)*9999))] group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary"
      >
        <Primitive.Indicator class="size-2 rounded-full bg-on-primary forced-colors:border-4" />
      </span>
      <span class="grid min-w-0">
        <span class={own.description === undefined ? undefined : 'font-semibold'}>{own.children}</span>
        <Show when={own.description}>
          <span class="text-[0.8125rem] text-quiet">{own.description}</span>
        </Show>
      </span>
    </Primitive.Item>
  );
}

/** One choice of a few, all in view. Name the group with `aria-label`. */
export const RadioGroup = { Root, Item };
export type { RadioGroupRootProps };
