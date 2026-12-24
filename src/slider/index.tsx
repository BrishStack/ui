import { bx } from '@brishstack/css/merge';
import { For, type Renderable, splitProps } from '@brishstack/js';
import { Slider as Primitive, type SliderRootProps } from '@brishstack/primitives/slider';

export type SliderProps = SliderRootProps & {
  /** The name of the handle, or one name for each: `['Lowest price', 'Highest price']`. */
  label: string | string[];
};

/** A number, or a range when `value` or `defaultValue` has two. Values are always a list: `[40]`. */
export function Slider(props: SliderProps): Renderable {
  const [own, rest] = splitProps(props, ['label', 'class']);
  const handles = Array.from({ length: (props.value ?? props.defaultValue ?? [0]).length }, (_, index) => index);
  return (
    <Primitive.Root
      {...rest}
      class={bx(
        'relative flex w-full touch-none items-center py-2 select-none data-disabled:opacity-50 data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:justify-center data-[orientation=vertical]:px-2 data-[orientation=vertical]:py-0',
        // Room for half a handle at both ends.
        'data-[orientation=horizontal]:px-2.5 data-[orientation=vertical]:py-2.5',
        own.class,
      )}
    >
      <Primitive.Track class="relative h-1.5 w-full rounded-full bg-soft inset-ring inset-ring-line in-data-[orientation=vertical]:h-full in-data-[orientation=vertical]:w-1.5">
        <Primitive.Range class="h-full rounded-full bg-primary in-data-[orientation=vertical]:h-auto in-data-[orientation=vertical]:w-full" />
        <For each={handles}>
          {(index) => (
            <Primitive.Thumb
              index={index}
              aria-label={typeof own.label === 'string' ? own.label : own.label[index]}
              class="top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-surface outline-offset-2 after:absolute after:-inset-3 focus-visible:z-1 focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing rtl:translate-x-1/2 in-data-[orientation=vertical]:top-auto in-data-[orientation=vertical]:left-1/2 in-data-[orientation=vertical]:translate-y-1/2 in-data-[orientation=vertical]:rtl:-translate-x-1/2"
            />
          )}
        </For>
      </Primitive.Track>
    </Primitive.Root>
  );
}
