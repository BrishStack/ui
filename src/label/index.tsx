import { bx } from '@brishstack/css/merge';
import { type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { Label as Primitive } from '@brishstack/primitives/label';

export const labelClass = 'text-sm font-[550] text-ink';

export type LabelProps = PartProps<'label'> & {
  /** A quiet word after the name, such as `optional`. */
  hint?: Renderable;
};

/** The name of a control. */
export function Label(props: LabelProps): Renderable {
  const [own, rest] = splitProps(props, ['class', 'hint', 'children']);
  return (
    <Primitive {...rest} class={bx(labelClass, own.class)}>
      {own.children}
      <Show when={own.hint}>
        <span class="font-normal text-quiet"> {own.hint}</span>
      </Show>
    </Primitive>
  );
}
