import { bx } from '@brishstack/css/merge';
import { MinusIcon, PlusIcon } from '@brishstack/icons/jsx';
import { type Renderable, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { type NumberInputRootProps, NumberInput as Primitive } from '@brishstack/primitives/number-input';
import * as look from '../../../components/number-input/look.js';

const options = ['value', 'defaultValue', 'onValueChange', 'min', 'max', 'step', 'disabled', 'locale', 'name'] as const;

export type NumberInputProps = Omit<PartProps<'input'>, (typeof options)[number] | 'as' | 'render'> &
  Pick<NumberInputRootProps, (typeof options)[number]> & {
    labels?: { decrease?: string | undefined; increase?: string | undefined } | undefined;
  };

/** A number to type or to step through. `class` is for the box; other props go to the input. */
export function NumberInput(props: NumberInputProps): Renderable {
  const [number, own, rest] = splitProps(props, options, ['labels', 'class']);
  return (
    <Primitive.Root {...number} class={bx(look.root, own.class)}>
      <Primitive.Decrement aria-label={own.labels?.decrease ?? 'Decrease'} class={look.step}>
        <MinusIcon />
      </Primitive.Decrement>
      <Primitive.Input {...rest} class={look.input} />
      <Primitive.Increment aria-label={own.labels?.increase ?? 'Increase'} class={look.step}>
        <PlusIcon />
      </Primitive.Increment>
    </Primitive.Root>
  );
}
