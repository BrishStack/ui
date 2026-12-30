import { bx } from '@brishstack/css/merge';
import { For, type Renderable, splitProps } from '@brishstack/js';
import { Slider as Primitive, type SliderRootProps } from '@brishstack/primitives/slider';
import * as look from '../../../components/slider/look.js';

export type SliderProps = SliderRootProps & {
  /** The name of the handle, or one name for each: `['Lowest price', 'Highest price']`. */
  label: string | string[];
};

/** A number, or a range when `value` or `defaultValue` has two. Values are always a list: `[40]`. */
export function Slider(props: SliderProps): Renderable {
  const [own, rest] = splitProps(props, ['label', 'class']);
  const handles = Array.from({ length: (props.value ?? props.defaultValue ?? [0]).length }, (_, index) => index);
  return (
    <Primitive.Root {...rest} class={bx(look.root, own.class)}>
      <Primitive.Track class={look.track}>
        <Primitive.Range class={look.range} />
        <For each={handles}>
          {(index) => (
            <Primitive.Thumb
              index={index}
              aria-label={typeof own.label === 'string' ? own.label : own.label[index]}
              class={look.thumb}
            />
          )}
        </For>
      </Primitive.Track>
    </Primitive.Root>
  );
}
