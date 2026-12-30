import { bx } from '@brishstack/css/merge';
import { For, type Renderable, splitProps } from '@brishstack/js';
import { mergeRefs } from '@brishstack/primitives/internal';
import { type PinInputRootProps, PinInput as Primitive } from '@brishstack/primitives/pin-input';
import { createGroupName } from '../internal/group-name.js';
import * as look from '../../../components/pin-input/look.js';

export type PinInputProps = Omit<PinInputRootProps, 'children' | 'length'> & {
  /** How many boxes. Default: 6. */
  length?: number | undefined;
  labels?: { digit?: ((position: number) => string) | undefined } | undefined;
};

/** Boxes for a code that was sent to someone. It takes a pasted code, and the phone's own suggestion. */
export function PinInput(props: PinInputProps): Renderable {
  const name = createGroupName();
  const [own, rest] = splitProps(props, ['length', 'labels', 'class', 'ref']);
  const length = () => own.length ?? 6;
  return (
    <Primitive.Root
      {...rest}
      length={length()}
      ref={mergeRefs<HTMLElement>(own.ref as never, name)}
      // A code runs from left to right in every language.
      dir="ltr"
      class={bx(look.root, own.class)}
    >
      <For each={Array.from({ length: length() }, (_, index) => index)}>
        {(index) => (
          <Primitive.Input
            index={index}
            aria-label={own.labels?.digit?.(index + 1) ?? `Digit ${index + 1}`}
            class={look.input}
          />
        )}
      </For>
    </Primitive.Root>
  );
}
