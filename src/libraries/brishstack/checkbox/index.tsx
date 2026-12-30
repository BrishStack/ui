import { bx } from '@brishstack/css/merge';
import { CheckIcon, MinusIcon } from '@brishstack/icons/jsx';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import { type CheckboxRootProps, Checkbox as Primitive } from '@brishstack/primitives/checkbox';
import * as look from '../../../components/checkbox/look.js';

/**
 * Yes or no, or `checked="indeterminate"` for some of several. Children are its label; without them,
 * name it with `aria-label`. `class` is for the outside.
 */
export function Checkbox(props: CheckboxRootProps): Renderable {
  const [own, rest] = splitProps(props, ['class', 'children']);
  const Box = (box: { class?: CheckboxRootProps['class'] }) => (
    <Primitive.Root {...rest} class={bx(look.root, box.class)}>
      {/* Out of the flow: a tick in it would move the baseline, and the box with it. */}
      <Primitive.Indicator class={look.indicator}>
        <CheckIcon class={look.checked} />
        <MinusIcon class={look.mixed} />
      </Primitive.Indicator>
    </Primitive.Root>
  );
  return (
    <Show when={own.children !== undefined} fallback={<Box class={own.class} />}>
      {/* biome-ignore lint/a11y/noLabelWithoutControl: the box is a button, which a label can name. */}
      <label class={bx(look.withText, own.class)}>
        <Box />
        <span class={look.text}>{own.children}</span>
      </label>
    </Show>
  );
}
export type { CheckboxRootProps as CheckboxProps };
