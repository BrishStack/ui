import { bx } from '@brishstack/css/merge';
import { MinusIcon, PlusIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type NumberInputRootProps, NumberInput as Primitive } from '@brishstack/primitives/number-input';
import { around, box, typed } from '../internal/control.js';

const options = ['value', 'defaultValue', 'onValueChange', 'min', 'max', 'step', 'disabled', 'locale', 'name'] as const;

export type NumberInputProps = Omit<PartProps<'input'>, (typeof options)[number] | 'as' | 'render'> &
  Pick<NumberInputRootProps, (typeof options)[number]> & {
    labels?: { decrease?: string | undefined; increase?: string | undefined } | undefined;
  };

const step =
  'grid w-(--ui-control) shrink-0 cursor-pointer place-items-center outline-none hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-4.5';

/** A number to type or to step through. `class` is for the box; other props go to the input. */
export function NumberInput(props: NumberInputProps): Renderable {
  const [number, own, rest] = splitProps(props, options, ['labels', 'class']);
  return (
    <Primitive.Root {...number} class={bx(box, around, 'flex w-40 max-w-full overflow-hidden text-sm', own.class)}>
      <Primitive.Decrement aria-label={own.labels?.decrease ?? 'Decrease'} class={step}>
        <MinusIcon />
      </Primitive.Decrement>
      <Primitive.Input
        {...rest}
        class={`${typed} min-w-0 flex-1 border-x border-line bg-transparent px-1 text-center tabular-nums outline-none disabled:cursor-not-allowed`}
      />
      <Primitive.Increment aria-label={own.labels?.increase ?? 'Increase'} class={step}>
        <PlusIcon />
      </Primitive.Increment>
    </Primitive.Root>
  );
}
