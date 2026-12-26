import { bx } from '@brishstack/css/merge';
import { CheckIcon, MinusIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import { type CheckboxRootProps, Checkbox as Primitive } from '@brishstack/primitives/checkbox';
import { choice } from '../internal/control.js';

/**
 * Yes or no, or `checked="indeterminate"` for some of several. Children are its label; without them,
 * name it with `aria-label`. `class` is for the outside.
 */
export function Checkbox(props: CheckboxRootProps): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  const Box = (box: { class?: CheckboxRootProps['class'] }) => (
    <Primitive.Root
      {...rest}
      class={bx(
        'group relative grid size-5 shrink-0 cursor-pointer place-items-center rounded-[min(6px,var(--radius-control))] border border-edge bg-surface p-0 text-on-primary outline-offset-2 after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger data-[state=checked]:rounded-ee-[min(6px,var(--radius-corner))] data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=indeterminate]:rounded-ee-[min(6px,var(--radius-corner))] data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary',
        box.class,
      )}
    >
      {/* Out of the flow: a tick in it would move the baseline, and the box with it. */}
      <Primitive.Indicator class="absolute inset-0 grid place-items-center">
        <CheckIcon class="size-4 stroke-[2.5] group-data-[state=indeterminate]:hidden" />
        <MinusIcon class="hidden size-4 stroke-[2.5] group-data-[state=indeterminate]:block" />
      </Primitive.Indicator>
    </Primitive.Root>
  );
  return (
    <Show when={own.children !== undefined} fallback={<Box class={own.class} />}>
      {/* biome-ignore lint/a11y/noLabelWithoutControl: the box is a button, which a label can name. */}
      <label class={bx(choice, 'relative *:disabled:opacity-100', own.class)}>
        <Box />
        <span class="min-w-0">{own.children}</span>
      </label>
    </Show>
  );
}
export type { CheckboxRootProps as CheckboxProps };
